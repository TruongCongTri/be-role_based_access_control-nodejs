import { Response, NextFunction } from "express";
import { AuthenticatedRequest } from "./authenticate.middleware";
import { AppError } from "../../utils/app-error";
import { AuthCache } from "../../utils/caches/auth.cache";
import { roleRepository } from "../repositories/role.repository";
import { permissionRepository } from "../repositories/permission.repository";

/**
 * Middleware to authorize users based on allowed roles
 * @param allowedRoles - list of roles allowed to access the route
 */
export const authorizeRolesMiddleware = (
  // allowedRolesInput: string[] | (() => string[])
  allowedRolesInput: (roleNames: Record<string, string>) => string[] | string[]
) => {
  return async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ) => {
    try {
      // const { ROLE_NAMES } = await getCachedRolesAndPermissions();
      const { ROLE_NAMES } = await AuthCache.getOrLoad(
        roleRepository,
        permissionRepository
      );

      // Pass cached ROLE_NAMES to the callback if it's a function
      const allowedRoles =
        typeof allowedRolesInput === "function"
          ? allowedRolesInput(ROLE_NAMES)
          : allowedRolesInput;

      const userRoles = req.user?.roles ?? [];

      // console.log("ROLE_NAMES (fresh from cache) =>", ROLE_NAMES);
      // console.log("User roles =>", userRoles);
      // console.log("Allowed roles =>", allowedRoles);

      const hasRole = userRoles.some((role) => allowedRoles.includes(role));

      if (!hasRole) {
        throw new AppError(
          "Forbidden: You do not have the required role to access this resource.",
          403
        );
      }

      next();
    } catch (err) {
      next(err);
    }
  };
};
