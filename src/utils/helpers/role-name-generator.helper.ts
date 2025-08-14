// role-name-generator.ts
import { remove as removeDiacritics } from "diacritics"; // npm install diacritics

type RoleMap = Record<string, string>; // display name -> uuid

export function generateRoleNamesConstant(roles: RoleMap): Record<string, string> {
  const result: Record<string, string> = {};

  Object.keys(roles).forEach(displayName => {
    const key = removeDiacritics(displayName) // Remove accents
      .toUpperCase()
      .replace(/\s+/g, "_") // Spaces to underscores
      .replace(/[^A-Z0-9_]/g, ""); // Remove special chars

    result[key] = displayName; // Keep original display name for UI
  });

  return result;
}
