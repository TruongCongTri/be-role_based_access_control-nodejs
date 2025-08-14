// DEPRECATE: use along side with access-control.constants.ts 
// to preload roles and permissions from db

import { RoleRepositoryType } from "../../app/repositories/role.repository";
import { PermissionRepositoryType } from "../../app/repositories/permission.repository";

export class AuthCache {
  private static roles: Record<string, string> = {};
  private static permissions: Record<string, string> = {};

  static async load(roleRepo: RoleRepositoryType, permissionRepo: PermissionRepositoryType) {
    const roles = await roleRepo.find();
    const permissions = await permissionRepo.find();

    for (const role of roles) {
      this.roles[role.name] = role.id; // name -> id
    }

    for (const perm of permissions) {
      this.permissions[perm.name] = perm.id; // name -> id
    }
  }

  static getRoles() {
    return this.roles;
  }

  static getPermissions() {
    return this.permissions;
  }
}

