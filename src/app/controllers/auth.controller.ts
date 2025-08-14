import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { CreateUserDto } from "../../database/dtos/create/create-user.dto";
import { successResponse } from "../../utils/responses/success-response";
import { AuthenticatedRequest } from "../middlewares/authenticate.middleware";
import { ChangePasswordDto } from "../../database/dtos/update/change-password.dto";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  login = async (req: Request<{}, {}, CreateUserDto>, res: Response) => {
    // Delegate to AuthService to handle login logic (authentication, token generation)
    const result = await this.authService.login(req.body);

    return successResponse({
      res,
      message: "Login successful",
      data: { login: result },
    });
  };

  register = async (
    req: Request<{}, {}, CreateUserDto>,
    res: Response
  ) => {
    // Delegate to AuthService, passing the registration data and the specific role
    const registeredAccount = await this.authService.register(
      req.body,
    );

    return successResponse({
      res,
      message: "Account registered",
      data: { register: registeredAccount },
    });
  };

  changePassword = async (
    req: AuthenticatedRequest<{}, {}, ChangePasswordDto>,
    res: Response
  ) => {
    // Extract the ID of the authenticated user
    const userId = req.user!.id;

    // Delegate to AuthService to handle password change logic
    await this.authService.changePassword(userId, req.body);
    return successResponse({
      res,
      message: "Password changed successfully",
      // statusCode: 204,
    });
  };
}