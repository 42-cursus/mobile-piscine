import "react-native-url-polyfill/auto";
import { createClient } from "@supabase/supabase-js";
import * as SecureStore from "expo-secure-store";
import * as aesjs from "aes-js";
import "react-native-get-random-values";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

// ponytail: encrypted session adapter — key in SecureStore, payload in AsyncStorage.
// Upgrade path: if SecureStore key migration becomes an issue, add a versioned key namespace.
class ExpoSecureStoreAdapter {
  private encryptionKey = "supabase-auth-encryption-key";

  private async getEncryptionKey(): Promise<string> {
    let key = await SecureStore.getItemAsync(this.encryptionKey);
    if (!key) {
      // Generate a 256-bit key (32 bytes), base64 it for storage.
      const raw = new Uint8Array(32);
      crypto.getRandomValues(raw);
      key = btoa(String.fromCharCode(...raw));
      await SecureStore.setItemAsync(this.encryptionKey, key, {
        keychainAccessible: SecureStore.WHEN_UNLOCKED,
      });
    }
    return key;
  }

  private keyBytes(b64: string): Uint8Array {
    return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  }

  async getItem(key: string): Promise<string | null> {
    const encKey = this.keyBytes(await this.getEncryptionKey());
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return null;
    const encrypted = Uint8Array.from(JSON.parse(raw) as number[]);
    const cipher = new aesjs.ModeOfOperation.ctr(encKey);
    const decrypted = cipher.decrypt(encrypted);
    return new TextDecoder().decode(decrypted);
  }

  async setItem(key: string, value: string): Promise<void> {
    const encKey = this.keyBytes(await this.getEncryptionKey());
    const cipher = new aesjs.ModeOfOperation.ctr(encKey);
    const encrypted = cipher.encrypt(new TextEncoder().encode(value));
    await AsyncStorage.setItem(key, JSON.stringify(Array.from(encrypted)));
  }

  async removeItem(key: string): Promise<void> {
    await AsyncStorage.removeItem(key);
  }
}

const storage =
  Platform.OS === "web" ? undefined : new ExpoSecureStoreAdapter();

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: storage as any,
    autoRefreshToken: true,
    persistSession: true,
    // Web: supabase-js auto-detects the code in the URL after OAuth redirect back.
    // Native: harmless (no browser URL to detect).
    detectSessionInUrl: Platform.OS === "web",
  },
});
