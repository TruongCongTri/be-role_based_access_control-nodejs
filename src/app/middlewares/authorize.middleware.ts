import { Response, NextFunction } from "express";
import { AuthenticatedRequest } from "./authenticate.middleware";
import { AppError } from "../../utils/app-error";
import { AuthorizationHelper } from "../../utils/helpers/authorization.helper";

/**
 * Middleware to authorize users based on allowed roles
 * @param allowedRoles - list of roles allowed to access the route
 */
export const authorizeMiddleware = (allowedRoles: string[]) => {
  return async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ) => {
    const authHelper = new AuthorizationHelper();
    const validRoles = await authHelper.getAllRoleNames();

    // Ensure roles exist in DB
    for (const role of allowedRoles) {
      if (!validRoles.includes(role)) {
        throw new AppError(`Role "${role}" does not exist in DB.`, 400);
      }
    }
    
    const userRoles = req.user?.roles ?? [];

    const isAllowed = userRoles.some((role) => allowedRoles.includes(role));

    if (!isAllowed) {
      throw new AppError(
        "Forbidden: You do not have permission to access this resource.",
        403
      );
    }
    next();
  };
};
