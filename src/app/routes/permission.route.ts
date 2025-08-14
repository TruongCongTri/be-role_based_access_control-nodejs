// /src/app/routes/permission.route.ts
import { Router } from "express";

import { asyncHandler } from "../middlewares/async-handler.middleware";
import { validateRequest } from "../middlewares/validate-request.middleware";
import { ValidateIdDto } from "../../database/dtos/validate-id.dto";

import { permissionRepository } from "../repositories/permission.repository";
import { PermissionService } from "../services/permission.service";
import { PermissionController } from "../controllers/permission.controller";

import { CreatePermissionDto } from "../../database/dtos/create/create-permission.dto";
import { UpdatePermissionDto } from "../../database/dtos/update/update-permission.dto";
import { authenticateMiddleware } from "../middlewares/authenticate.middleware";
import { authorizeRolesMiddleware } from "../middlewares/authorize-roles.middleware";
import { authorizePermissionsMiddleware } from "../middlewares/authorize-permissions.middleware";

const router = Router();

// Dependency injection
const permissionService = new PermissionService(
  permissionRepository
);
const permissionController = new PermissionController(
  permissionService
);

router.get("/", 
  authenticateMiddleware,
  authorizeRolesMiddleware((ROLE_NAMES) => [ROLE_NAMES.ADMIN]),
  authorizePermissionsMiddleware((PERMISSIONS) => [PERMISSIONS.QUYEN_XEM_HOA_DON]),
  asyncHandler(permissionController.findAll)
);
router.get("/:id",
  validateRequest(ValidateIdDto, "params"),
  asyncHandler(permissionController.findById)
);
router.post("/create",
  validateRequest(CreatePermissionDto, "body"),
  asyncHandler(permissionController.create.bind(permissionController))
);
router.put("/:id", 
  validateRequest(ValidateIdDto, "params"),
  validateRequest(UpdatePermissionDto, "body"),
  asyncHandler(permissionController.update.bind(permissionController))
);
router.delete("/:id", 
  validateRequest(ValidateIdDto, "params"),
  asyncHandler(permissionController.delete)
);

export default router;
