// /src/app/controllers/permission.controller.ts
import { Request, Response } from "express";
import { PermissionService } from "../services/permission.service";
import { successResponse } from "../../utils/responses/success-response";

export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  findAll = async (req: Request, res: Response) => {
    const permissions = await this.permissionService.findAll();

    return successResponse({
      res,
      message: "Fetched list of permissions successfully",
      data: { permissions },
    });
  };

  findById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const permission  = await this.permissionService.findById(id);

    return successResponse({
      res,
      message: "Fetched permission successfully",
      data: { permission },
    });
  };

  create = async (req: Request, res: Response) => {
    const createdPermission  = await this.permissionService.create(req.body);

    return successResponse({
      res,
      statusCode: 201,
      message: "Permission created successfully",
      data: { permission: createdPermission },
    });
  };

  update = async (req: Request, res: Response) => {
    const { id } = req.params;
    const updatedPermission = await this.permissionService.update(id, req.body);
    
    return successResponse({
      res,
      message: "Permission updated successfully",
      data: { permission: updatedPermission },
    });
  };

  delete = async (req: Request, res: Response) => {
    const { id } = req.params;
    await this.permissionService.delete(id);

    return successResponse({
      res,
      statusCode: 204,
      message: "Permission deleted successfully",
    });
  };
}
