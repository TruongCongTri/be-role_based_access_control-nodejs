// utils/cache/auth.cache.ts
import "dotenv/config";
import { PermissionRepositoryType } from "../../app/repositories/permission.repository";
import { RoleRepositoryType } from "../../app/repositories/role.repository";
import { generateRoleNamesConstant } from "../helpers/role-name-generator.helper";

const CACHE_TTL = Number(process.env.CACHE_TIME) || 5 * 60 * 1000; // 5 minutes

export class AuthCache {
  private static ROLES: Record<string, string> = {};
  private static ROLE_NAMES: Record<string, string> = {};
  private static PERMISSIONS: Record<string, string> = {};
  private static PERMISSION_NAMES: Record<string, string> = {};
  private static ROLE_PERMISSIONS: Record<string, string[]> = {};

  private static lastUpdated = 0;

  static async load(
    roleRepo: RoleRepositoryType,
    permissionRepo: PermissionRepositoryType
  ) {
    const roles = await roleRepo.find({
      relations: ["permissions"], // ✅ Ensure we fetch role → permissions
    });
    const permissions = await permissionRepo.find();

    // Map role name -> id
    const rolesMap: Record<string, string> = {};
    roles.forEach((role) => {
      rolesMap[role.name] = role.id;
    });

    // Create ROLE_NAMES constant (readable display names for code)
    const roleNamesMap = generateRoleNamesConstant(rolesMap);

    // Map permission name -> id
    const permissionsMap: Record<string, string> = {};
    permissions.forEach((perm) => {
      permissionsMap[perm.name] = perm.id;
    });
    // Create PERMISSION_NAMES constant (readable display names for code)
    const permissionNamesMap = generateRoleNamesConstant(permissionsMap);

    // Map role' permission name -> id
    const rolePermsMap: Record<string, string[]> = {};
    roles.forEach((role) => {
      rolePermsMap[role.name] = role.permissions?.map((p) => p.name) || [];
    });

    this.ROLES = rolesMap;
    this.ROLE_NAMES = roleNamesMap;
    this.PERMISSIONS = permissionsMap;
    this.PERMISSION_NAMES = permissionNamesMap;
    this.ROLE_PERMISSIONS = rolePermsMap;
    this.lastUpdated = Date.now();

    console.log("[AuthCache] Roles & Permissions loaded into memory");
  }

  static getRoles() {
    return this.ROLES;
  }

  static getRoleNames() {
    return this.ROLE_NAMES;
  }

  static getPermissions() {
    return this.PERMISSIONS;
  }

  static getPermissionNames() {
    return this.PERMISSION_NAMES;
  }

  static getRolePermissionsMap() {
    return this.ROLE_PERMISSIONS;
  }
  /** Check if cache data is still valid */
  static isCacheValid() {
    return (
      Date.now() - this.lastUpdated < CACHE_TTL &&
      Object.keys(this.ROLES).length > 0 &&
      Object.keys(this.PERMISSIONS).length > 0
    );
  }

  /** Public access: returns cached data, loads from DB if expired */
  static async getOrLoad(
    roleRepo: RoleRepositoryType,
    permissionRepo: PermissionRepositoryType
  ) {
    if (!this.isCacheValid()) {
      await this.load(roleRepo, permissionRepo);
    }
    return {
      ROLES: this.ROLES,
      ROLE_NAMES: this.ROLE_NAMES,
      PERMISSIONS: this.PERMISSIONS,
      PERMISSION_NAMES: this.PERMISSION_NAMES,
      ROLE_PERMISSIONS: this.ROLE_PERMISSIONS,
    };
  }

  /** Manual reset (e.g., after admin updates roles/permissions) */
  static clear() {
    this.ROLES = {};
    this.ROLE_NAMES = {};
    this.PERMISSIONS = {};
    this.PERMISSION_NAMES = {};
    this.ROLE_PERMISSIONS = {};
    this.lastUpdated = 0;
  }
}
