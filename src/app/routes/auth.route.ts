// /src/app/routes/user.route.ts
import { Router } from "express";
import { asyncHandler } from "../middlewares/async-handler.middleware";
import { validateRequest } from "../middlewares/validate-request.middleware";
import { CreateUserDto } from "../../database/dtos/create/create-user.dto";
import { userRepository } from "../repositories/user.repository";
import { AuthService } from "../services/auth.service";
import { AuthController } from "../controllers/auth.controller";
import { authenticateMiddleware } from "../middlewares/authenticate.middleware";
import { ChangePasswordDto } from "../../database/dtos/update/change-password.dto";

const router = Router();

const authService = new AuthService(userRepository);
const authController = new AuthController(authService);

router.post("/login",
  validateRequest(CreateUserDto, "body"),
  asyncHandler(authController.login)
);

router.post("/register",
  validateRequest(CreateUserDto, "body"),
  asyncHandler(authController.register.bind(authController))
);

router.post("/change-password",
  authenticateMiddleware,
  validateRequest(ChangePasswordDto, "body"),
  asyncHandler(authController.changePassword.bind(authController))
);

export default router;
