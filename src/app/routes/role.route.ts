// /src/app/routes/role.route.ts
import { Router } from "express";
import { RoleService } from "../services/role.service";
import { RoleController } from "../controllers/role.controller";
import { asyncHandler } from "../middlewares/async-handler.middleware";
import { validateRequest } from "../middlewares/validate-request.middleware";
import { ValidateIdDto } from "../../database/dtos/validate-id.dto";
import { CreateRoleDto } from "../../database/dtos/create/create-role.dto";
import { UpdateRoleDto } from "../../database/dtos/update/update-role.dto";
import { roleRepository } from "../repositories/role.repository";
import { AssignPermissionDto } from "../../database/dtos/assign-permission.dto";

const router = Router();

const roleService = new RoleService(roleRepository);
const roleController = new RoleController(roleService);

router.get("/",
  asyncHandler(roleController.findAll)
);
router.get("/:id",
  validateRequest(ValidateIdDto, "params"),
  asyncHandler(roleController.findById)
);
router.post("/create",
  validateRequest(CreateRoleDto, "body"),
  asyncHandler(roleController.create)
);
router.put("/:id",
  validateRequest(ValidateIdDto, "params"),
  validateRequest(UpdateRoleDto, "body"),
  asyncHandler(roleController.update)
);
router.delete("/:id",
  validateRequest(ValidateIdDto, "params"),
  asyncHandler(roleController.delete)
);

// PATCH for assigning permissions
router.patch("/:id/permissions",
  validateRequest(ValidateIdDto, "params"),
  validateRequest(AssignPermissionDto, "body"),
  asyncHandler(roleController.assignPermissions)
);

export default router;
