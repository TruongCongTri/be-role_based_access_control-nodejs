import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { AppError } from "../../utils/app-error";
// import { UserRole } from "../../../constants/enum";
import { getJwtSecret } from "../../utils/get-jwt-secret";

const jwtSecret = getJwtSecret();

export interface AuthenticatedUser {
  id: string;
  email?: string;
  roles: string[]; // Multiple roles!
  permissions: string[]; // Multiple permissions!
}

export interface AuthenticatedRequest<
  Params = {},
  ResBody = any,
  ReqBody = any,
  ReqQuery = {}
> extends Request<Params, ResBody, ReqBody, ReqQuery> {
  user?: AuthenticatedUser;
}

export const authenticateMiddleware = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError("Authentication failed: Token missing", 401);
  }

  const token = authHeader.split(" ")[1];

  try {
    // Expecting JWT payload to include both roles[] and permissions[]
    const decoded = jwt.verify(token, jwtSecret) as {
      id: string;
      email?: string;
      roles: string[]; // Accept array!
      permissions?: string[]; // Accept array!
    };

    // if roles is missing, throw err
    if (
      !decoded.roles ||
      !Array.isArray(decoded.roles) ||
      decoded.roles.length === 0
    ) {
      throw new AppError(
        "Authentication failed: Invalid role in token payload.",
        401
      );
    }

    // If permissions is missing, default to empty array
    const permissions = Array.isArray(decoded.permissions)
      ? decoded.permissions
      : [];

    req.user = {
      id: decoded.id,
      email: decoded.email,
      roles: decoded.roles,
      permissions,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      throw new AppError("Authentication failed: Invalid token.", 401);
    } else if (error instanceof jwt.TokenExpiredError) {
      throw new AppError("Authentication failed: Token expired.", 401);
    }
    throw new AppError(
      "Authentication failed: An unexpected error occurred.",
      401
    );
  }
};
