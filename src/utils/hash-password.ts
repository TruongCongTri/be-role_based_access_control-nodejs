// /src/utils/hash-password.ts
import bcrypt from "bcryptjs";
import { getSaltRounds } from "./get-salt-rounds";

/**
 * Hashes the password if it is not already hashed.
 * Detects bcrypt hashes by the $2[aby]$ prefix.
 */
export async function hashPasswordIfNeeded(password: string): Promise<string> {
  if (
    !password ||
    typeof password !== "string" ||
    password.startsWith("$2a$") ||
    password.startsWith("$2b$") ||
    password.startsWith("$2y$")
  ) {
    // Already hashed, or invalid input
    return password;
  }
  const saltRounds = getSaltRounds();
  return await bcrypt.hash(password, saltRounds);
}
