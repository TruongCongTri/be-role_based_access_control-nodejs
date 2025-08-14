import bcrypt from "bcryptjs";

/**
 * Compares a plaintext password with a bcrypt hash.
 */
export async function comparePassword(
  plainPassword: string,
  hash: string
): Promise<boolean> {
  if (!plainPassword || !hash) return false;
  return await bcrypt.compare(plainPassword, hash);
}
