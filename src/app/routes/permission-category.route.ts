import { Router } from "express";
import { PermissionCategoryService } from "../services/permission-category.service";
import { PermissionCategoryController } from "../controllers/permission-category.controller";
import { permissionCategoryRepository } from "../repositories/permission-category.repository";
import { asyncHandler } from "../middlewares/async-handler.middleware";
import { validateRequest } from "../middlewares/validate-request.middleware";
import { ValidateIdDto } from "../../database/dtos/validate-id.dto";
import { CreatePermissionCategoryDto } from "../../database/dtos/create/create-permission-category.dto";
import { UpdatePermissionCategoryDto } from "../../database/dtos/update/update-permission-category.dto";

const router = Router();

// Dependency injection
const permissionCategoryService = new PermissionCategoryService(
  permissionCategoryRepository
);
const permissionCategoryController = new PermissionCategoryController(
  permissionCategoryService
);

router.get("/", 
  asyncHandler(permissionCategoryController.findAll)
);
router.get("/:id",
  validateRequest(ValidateIdDto, "params"),
  asyncHandler(permissionCategoryController.findById)
);
router.post("/create",
  validateRequest(CreatePermissionCategoryDto, "body"),
  asyncHandler(permissionCategoryController.create.bind(permissionCategoryController))
);
router.put("/:id", 
  validateRequest(ValidateIdDto, "params"),
  validateRequest(UpdatePermissionCategoryDto, "body"),
  asyncHandler(permissionCategoryController.update.bind(permissionCategoryController))
);
router.delete("/:id", 
  validateRequest(ValidateIdDto, "params"),
  asyncHandler(permissionCategoryController.delete)
);

export default router;
