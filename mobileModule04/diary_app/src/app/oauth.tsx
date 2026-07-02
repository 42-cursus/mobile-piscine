import { useEffect } from "react";
import { router } from "expo-router";

// ponytail: stub — openAuthSessionAsync intercepts the redirect before deep-link
// routing fires, so this route rarely renders. If the OS delivers the deep link
// anyway, redirect to login. Auth tokens are handled in oauth-button.tsx.
export default function OAuthCallback() {
  useEffect(() => {
    router.replace("/login");
  }, []);
  return null;
}
