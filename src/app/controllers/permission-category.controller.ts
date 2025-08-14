import { Request, Response } from "express";
import { PermissionCategoryService } from "../services/permission-category.service";
import { successResponse } from "../../utils/responses/success-response";

export class PermissionCategoryController {
  constructor(private readonly service: PermissionCategoryService) {}

  findAll = async (req: Request, res: Response) => {
    const categories = await this.service.findAll();

    return successResponse({
      res,
      message: "Fetched list of permission categories successfully",
      data: { categories },
    });
  };

  findById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const category = await this.service.findById(id);

    return successResponse({
      res,
      message: "Fetched permission category successfully",
      data: { category },
    });
  };

  create = async (req: Request, res: Response) => {
    const createdCategory = await this.service.create(req.body);

    return successResponse({
      res,
      statusCode: 201,
      message: "Permission category created successfully",
      data: { category: createdCategory },
    });
  };

  update = async (req: Request, res: Response) => {
    const { id } = req.params;
    const updatedCategory = await this.service.update(id, req.body);
    
    return successResponse({
      res,
      message: "Permission category updated successfully",
      data: { category: updatedCategory },
    });
  };

  delete = async (req: Request, res: Response) => {
    const { id } = req.params;
    await this.service.delete(id);

    return successResponse({
      res,
      statusCode: 204,
      message: "Permission category deleted successfully",
    });
  };
}
