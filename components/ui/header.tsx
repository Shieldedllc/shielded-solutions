import { HeaderClient } from "./header-client";

// The marketing header is intentionally auth-agnostic so public pages can be
// statically rendered (better TTFB/CWV). Signed-in users reach their area via
// the Sign In link; the admin and portal sections have their own auth-aware
// layouts.
export function Header() {
  return <HeaderClient isSignedIn={false} isAdmin={false} />;
}
