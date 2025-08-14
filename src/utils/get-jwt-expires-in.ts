import "dotenv/config";

const DEFAULT_JWT_EXPIRES_IN = "2h"; // Or "1d" for one day

export function getJwtExpiresIn(): string {
  const expires = process.env.JWT_EXPIRES_IN || DEFAULT_JWT_EXPIRES_IN;
  // You may add further validation if needed
  return expires;
}
