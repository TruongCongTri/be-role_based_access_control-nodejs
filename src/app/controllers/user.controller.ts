// /src/app/controllers/user.controller.ts
import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { successResponse } from "../../utils/responses/success-response";

export class UserController {
  constructor(private readonly service: UserService) {}

  findAll = async (req: Request, res: Response) => {
    const users = await this.service.findAll();

    return successResponse({
      res,
      message: "Fetched list of users successfully",
      data: { users },
    });
  };

  findById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = await this.service.findById(id);

    return successResponse({
      res,
      message: "Fetched user successfully",
      data: { user },
    });
  };

  create = async (req: Request, res: Response) => {
    const createdUser = await this.service.create(req.body);

    return successResponse({
      res,
      statusCode: 201,
      message: "User created successfully",
      data: { user: createdUser },
    });
  };

  update = async (req: Request, res: Response) => {
    const { id } = req.params;
    const updatedUser = await this.service.update(id, req.body);

    return successResponse({
      res,
      message: "User updated successfully",
      data: { user: updatedUser },
    });
  };

  delete = async (req: Request, res: Response) => {
    const { id } = req.params;
    await this.service.delete(id);

    return successResponse({
      res,
      message: "User deleted successfully",
      data: {},
    });
  };

  assignRoles = async (req: Request, res: Response) => {
    const { id } = req.params;
    const updatedUser = await this.service.assignRoles(id, req.body);

    return successResponse({
      res,
      message: "User roles updated successfully",
      data: { user: updatedUser },
    });
  };

  assignPermissions = async (req: Request, res: Response) => {
    const { id } = req.params;
    const updatedUser = await this.service.assignPermissions(id, req.body);

    return successResponse({
      res,
      message: "User permissions updated successfully",
      data: { user: updatedUser },
    });
  };
}
