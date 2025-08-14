// /src/utils/get-jwt-secret.ts
import "dotenv/config";
const DEFAULT_JWT_SECRET = "jwt_secret_key"; // You may want to throw if not set in prod

export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET || DEFAULT_JWT_SECRET;

  if (!process.env.JWT_SECRET) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "JWT_SECRET environment variable is required in production!"
      );
    } else {
      console.warn(
        "[WARN] Using default JWT_SECRET in non-production environment. Set JWT_SECRET in .env for better security."
      );
    }
  }

  return secret;
}
