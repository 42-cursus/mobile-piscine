import { useState } from "react";
import { Alert, Platform } from "react-native";
import * as WebBrowser from "expo-web-browser";
import * as AuthSession from "expo-auth-session";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/button";
import { Colors } from "@/constants/theme";
import { type SymbolViewProps } from "expo-symbols";
import type { ImageSource } from "expo-image";

type Provider = "google" | "github";

type Props = {
  provider: Provider;
  symbol?: SymbolViewProps["name"];
  iconSource?: ImageSource | number | string;
};

const REDIRECT_URI = AuthSession.makeRedirectUri({
  scheme: "diaryapp",
  path: "oauth",
});

const LABELS: Record<Provider, string> = {
  google: "Continue with Google",
  github: "Continue with GitHub",
};

const DEFAULT_ICONS: Record<Provider, number> = {
  google: require("@/assets/google.svg"),
  github: require("@/assets/GitHub_dark.svg"),
};

const COLORS: Record<Provider, { bg: string; fg?: string; border: string }> = {
  google: {
    bg: Colors.light.backgroundLight,
    border: Colors.light.backgroundDark,
  },
  github: {
    bg: Colors.light.textSecondary,
    fg: Colors.light.background,
    border: Colors.light.textSecondary,
  },
};

export function OAuthButton({ provider, symbol, iconSource }: Props) {
  const [busy, setBusy] = useState(false);
  const c = COLORS[provider];

  async function onPress() {
    setBusy(true);
    try {
      if (Platform.OS === "web") {
        const { error } = await supabase.auth.signInWithOAuth({
          provider,
          options: { redirectTo: window.location.origin },
        });
        if (error) throw error;
        return;
      }

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: REDIRECT_URI, skipBrowserRedirect: true },
      });
      if (error || !data?.url) throw error ?? new Error("No auth URL returned");

      const res = await WebBrowser.openAuthSessionAsync(data.url, REDIRECT_URI);

      if (res.type !== "success" || !res.url) {
        setBusy(false);
        return;
      }

      const code = extractParam(res.url, "code");
      if (code) {
        const { error: exErr } =
          await supabase.auth.exchangeCodeForSession(code);
        if (exErr) throw exErr;
        return;
      }

      const access_token = extractParam(res.url, "access_token");
      const refresh_token = extractParam(res.url, "refresh_token");
      if (access_token && refresh_token) {
        const { error: setErr } = await supabase.auth.setSession({
          access_token,
          refresh_token,
        });
        if (setErr) throw setErr;
      } else {
        throw new Error("No auth code or tokens in redirect URL");
      }
    } catch (err: any) {
      Alert.alert("Sign-in failed", err?.message ?? "Unknown error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Button
      label={LABELS[provider]}
      onPress={onPress}
      busy={busy}
      colors={c}
      symbol={symbol}
      iconSource={symbol ? undefined : (iconSource ?? DEFAULT_ICONS[provider])}
    />
  );
}

function extractParam(url: string, key: string): string | null {
  const regex = new RegExp(`[?&#]${key}=([^&#]*)`);
  const match = url.match(regex);
  return match ? decodeURIComponent(match[1]) : null;
}
