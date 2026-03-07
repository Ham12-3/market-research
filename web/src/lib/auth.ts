import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import type { Role } from "@prisma/client";

/**
 * Get the current session on the server (e.g. in Server Components or API routes).
 */
export async function getSession() {
  return getServerSession(authOptions);
}

/**
 * Require a minimum role (admin > analyst > reviewer > client).
 * Use in server actions or API routes after getSession().
 */
export function hasMinimumRole(userRole: Role, required: Role): boolean {
  const order: Role[] = ["client", "reviewer", "analyst", "admin"];
  return order.indexOf(userRole) >= order.indexOf(required);
}
