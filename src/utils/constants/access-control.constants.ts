// DEPRECATE: use along side with AuthCate from auth-cate.service.ts in index.ts 
// to mainly use cached data from ROLE_NAMES for selecting roles name using in authorization middleware

import { AuthCache } from "../caches/auth-cache.service";
import { generateRoleNamesConstant } from "../helpers/role-name-generator.helper";

export let ROLES: Record<string, string> = {};
export let PERMISSIONS: Record<string, string> = {};
export let ROLE_NAMES: Record<string, string> = {};

// export function loadAccessControlConstants() {
//   ROLES = AuthCache.getRoles();
//   PERMISSIONS = AuthCache.getPermissions();
  
//   // Convert ROLES (display name -> uuid) into ROLE_NAMES (UPPER_CASE -> display name)
//   ROLE_NAMES = generateRoleNamesConstant(ROLES);
// }
export function loadAccessControlConstants() {
  const roles = AuthCache.getRoles();
  const permissions = AuthCache.getPermissions();

  if (!roles || !permissions) {
    throw new Error("Access control constants could not be loaded from AuthCache");
  }

  ROLES = roles;
  PERMISSIONS = permissions;
  ROLE_NAMES = generateRoleNamesConstant(roles);
  console.log(ROLE_NAMES);
  
}