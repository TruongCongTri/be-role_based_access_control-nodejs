// utils/cache/role-permission.cache.ts
import { permissionRepository } from "../../app/repositories/permission.repository";
import { roleRepository } from "../../app/repositories/role.repository";
import { generateRoleNamesConstant } from "../helpers/role-name-generator.helper";

let cache: {
  ROLES: Record<string, string>;
  ROLE_NAMES: Record<string, string>;
  PERMISSIONS: Record<string, string>;
  lastUpdated: number;
} = {
  ROLES: {},
  ROLE_NAMES: {},
  PERMISSIONS: {},
  lastUpdated: 0,
};

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export async function getCachedRolesAndPermissions() {
  const now = Date.now();

  // If cache is valid, return it
  if (now - cache.lastUpdated < CACHE_TTL && Object.keys(cache.ROLES).length) {
    return cache;
  }

  // Fetch from DB
  const rolesFromDb = await roleRepository.find();
  const permissionsFromDb = await permissionRepository.find();

  // Convert to map { displayName: uuid }
  const ROLES: Record<string, string> = {};
  rolesFromDb.forEach((r) => {
    ROLES[r.name] = r.id;
  });

  const ROLE_NAMES = generateRoleNamesConstant(ROLES);

  const PERMISSIONS: Record<string, string> = {};
  permissionsFromDb.forEach((p) => {
    PERMISSIONS[p.name] = p.id;
  });

  // Store in cache
  cache = {
    ROLES,
    ROLE_NAMES,
    PERMISSIONS,
    lastUpdated: now,
  };

  return cache;
}
