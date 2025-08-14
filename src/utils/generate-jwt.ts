import jwt, { SignOptions } from "jsonwebtoken";
import { getJwtSecret } from "./get-jwt-secret";
import { getJwtExpiresIn } from "./get-jwt-expires-in";

/**
 * Generates a signed JWT token.
 * @param payload The data to sign (should be an object).
 * @param options (Optional) Additional jwt sign options (overrides default expiresIn).
 * @returns Signed JWT string.
 */
export function generateJwtToken(
  payload: string | object | Buffer,
  options: SignOptions = {}
): string {
  // Set expiresIn if not already provided in options
  if (!options.expiresIn) {
    options.expiresIn = getJwtExpiresIn() as SignOptions["expiresIn"];
  }
  
  const token = jwt.sign(payload, getJwtSecret(), options);
  
  return token;
}
