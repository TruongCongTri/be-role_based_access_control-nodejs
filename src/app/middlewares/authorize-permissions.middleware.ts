import { Response, NextFunction } from "express";
import { AuthenticatedRequest } from "./authenticate.middleware";
import { AppError } from "../../utils/app-error";
import { AuthCache } from "../../utils/caches/auth.cache";
import { roleRepository } from "../repositories/role.repository";
import { permissionRepository } from "../repositories/permission.repository";

/**
 * Middleware to authorize users based on allowed permissions.
 * @param allowedPermissions - list of permissions allowed to access the route
 */
export const authorizePermissionsMiddleware = (
  allowedPermissionsInput: (permissions: Record<string, string>) => string[] | string[]
) => {
  return async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { PERMISSION_NAMES, ROLE_PERMISSIONS } = await AuthCache.getOrLoad(
        roleRepository,
        permissionRepository
      );

      // Pass cached PERMISSIONS to the callback if it's a function
      const allowedPermissions =
        typeof allowedPermissionsInput === "function"
          ? allowedPermissionsInput(PERMISSION_NAMES)
          : allowedPermissionsInput;

      // Get direct permissions from user
      const directPermissions  = req.user?.permissions ?? [];
      // Get permissions from roles
      const rolePermissions = (req.user?.roles ?? [])
        .flatMap(role => ROLE_PERMISSIONS[role] || []);

      // Combine & deduplicate
      const allUserPermissions = Array.from(
        new Set([...directPermissions, ...rolePermissions])
      );

      // console.log("PERMISSIONS (fresh from cache) =>", PERMISSION_NAMES);
      // console.log("User permissions =>", directPermissions);
      // console.log("All permissions =>", allUserPermissions);
      // console.log("Allowed permissions =>", allowedPermissions);

      const hasPermission = allUserPermissions.some((permission) =>
        allowedPermissions.includes(permission)
      );

      if (!hasPermission) {
        throw new AppError(
          "Forbidden: You do not have permission to access this resource.",
          403
        );
      }

      next();
    } catch (err) {
      next(err);
    }
  };
};
