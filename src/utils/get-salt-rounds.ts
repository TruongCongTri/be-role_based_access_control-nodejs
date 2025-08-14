import "dotenv/config";
const DEFAULT_SALT_ROUNDS = 10;

export function getSaltRounds(): number {
  let saltRounds: number;
  try {
    const envSalt = process.env.BYCRYPT_SALT;
    saltRounds = envSalt ? parseInt(envSalt, 10) : DEFAULT_SALT_ROUNDS;
    if (isNaN(saltRounds) || saltRounds < 1) {
      console.warn(
        `Invalid BYCRYPT_SALT environment variable. Using default ${DEFAULT_SALT_ROUNDS} rounds.`
      );
      saltRounds = DEFAULT_SALT_ROUNDS;
    }
  } catch (e) {
    console.error("Error parsing BYCRYPT_SALT, using default:", e);
    saltRounds = DEFAULT_SALT_ROUNDS;
  }
  return saltRounds;
}
