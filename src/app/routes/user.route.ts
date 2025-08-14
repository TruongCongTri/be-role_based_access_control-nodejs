// /src/app/routes/user.route.ts
import { Router } from "express";
import { UserService } from "../services/user.service";
import { UserController } from "../controllers/user.controller";
import { asyncHandler } from "../middlewares/async-handler.middleware";
import { validateRequest } from "../middlewares/validate-request.middleware";
import { ValidateIdDto } from "../../database/dtos/validate-id.dto";
import { CreateUserDto } from "../../database/dtos/create/create-user.dto";
import { UpdateUserDto } from "../../database/dtos/update/update-user.dto";
import { userRepository } from "../repositories/user.repository";
import { AssignRoleDto } from "../../database/dtos/assign-role.dto";
import { AssignPermissionDto } from "../../database/dtos/assign-permission.dto";

const router = Router();

const userService = new UserService(userRepository);
const userController = new UserController(userService);

router.get("/", 
  asyncHandler(userController.findAll)
);
router.get("/:id",
  validateRequest(ValidateIdDto, "params"),
  asyncHandler(userController.findById)
);

router.post("/create",
  validateRequest(CreateUserDto, "body"),
  asyncHandler(userController.create)
);
router.put("/:id",
  validateRequest(ValidateIdDto, "params"),
  validateRequest(UpdateUserDto, "body"),
  asyncHandler(userController.update)
);
router.delete("/:id",
  validateRequest(ValidateIdDto, "params"),
  asyncHandler(userController.delete)
);

// PATCH for assigning roles
router.patch("/:id/roles",
  validateRequest(ValidateIdDto, "params"),
  validateRequest(AssignRoleDto, "body"),
  asyncHandler(userController.assignRoles)
);
// PATCH for assigning permissions
router.patch("/:id/permissions",
  validateRequest(ValidateIdDto, "params"),
  validateRequest(AssignPermissionDto, "body"),
  asyncHandler(userController.assignPermissions)
);

export default router;
