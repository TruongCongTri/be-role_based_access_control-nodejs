// /src/app/controllers/role.controller.ts
import { Request, Response } from "express";
import { RoleService } from "../services/role.service";
import { successResponse } from "../../utils/responses/success-response";

export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  findAll = async (req: Request, res: Response) => {
    const roles = await this.roleService.findAll();

    return successResponse({
      res,
      message: "Fetched list of roles successfully",
      data: { roles },
    });
  };

  findById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const role = await this.roleService.findById(id);

    return successResponse({
      res,
      message: "Fetched role successfully",
      data: { role },
    });
  };

  create = async (req: Request, res: Response) => {
    const createdRole = await this.roleService.create(req.body);

    return successResponse({
      res,
      statusCode: 201,
      message: "Role created successfully",
      data: { role: createdRole },
    });
  };

  update = async (req: Request, res: Response) => {
    const { id } = req.params;
    const updatedRole = await this.roleService.update(id, req.body);

    return successResponse({
      res,
      message: "Role updated successfully",
      data: { role: updatedRole },
    });
  };

  delete = async (req: Request, res: Response) => {
    const { id } = req.params;
    await this.roleService.delete(id);

    return successResponse({
      res,
      message: "Role deleted successfully",
      data: {},
    });
  };

  assignPermissions = async (req: Request, res: Response) => {
    const { id } = req.params;
    const updatedRole = await this.roleService.assignPermissions(id, req.body);
    
    return successResponse({
      res,
      message: "Role permissions updated successfully",
      data: { role: updatedRole },
    });
  };
}
