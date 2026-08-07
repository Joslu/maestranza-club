import type { User } from "@supabase/supabase-js";

export function getUserDisplayName(user: User) {
  return user.user_metadata.username ?? user.user_metadata.name ?? user.email ?? "Integrante";
}

export function hasCompletedAccessSetup(user: User) {
  return Boolean(user.user_metadata.username);
}
