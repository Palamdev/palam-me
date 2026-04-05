import { cookies } from "next/headers";

const ADMIN_COOKIE = "admin_session";
const TOKEN_VALUE = "palam_admin_authenticated";

export function checkAuth(): boolean {
  const cookieStore = cookies();
  const session = cookieStore.get(ADMIN_COOKIE);
  return session?.value === TOKEN_VALUE;
}

export function getTokenValue() {
  return TOKEN_VALUE;
}
