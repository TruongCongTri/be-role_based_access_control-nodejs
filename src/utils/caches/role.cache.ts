// roleCache.ts

import { permissionRepository } from "../../app/repositories/permission.repository";
import { roleRepository } from "../../app/repositories/role.repository";

let cache: {
  roles: any[] | null;
  permissions: any[] | null;
  lastUpdated: number;
} = {
  roles: null,
  permissions: null,
  lastUpdated: 0,
};

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export const getRolesAndPermissions = async () => {
  const now = Date.now();

  // If cache is valid, return it
  if (cache.roles && cache.permissions && now - cache.lastUpdated < CACHE_TTL) {
    return { roles: cache.roles, permissions: cache.permissions };
  }

  // Otherwise fetch from DB
  // const roleRepo = AppDataSource.getRepository(Role);
  // const permissionRepo = AppDataSource.getRepository(Permission);

  const roles = await roleRepository.find({ relations: ["permissions"] });
  const permissions = await permissionRepository.find();

  // Update cache
  cache = { roles, permissions, lastUpdated: now };

  return { roles, permissions };
};
