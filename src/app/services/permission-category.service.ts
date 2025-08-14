// /src/app/services/permission-category.service.ts
import { CreatePermissionCategoryDto } from "../../database/dtos/create/create-permission-category.dto";
import { PermissionCategoryDto } from "../../database/dtos/permission-category.dto";
import { UpdatePermissionCategoryDto } from "../../database/dtos/update/update-permission-category.dto";
import { AppError } from "../../utils/app-error";
import { PermissionCategoryRepositoryType } from "../repositories/permission-category.repository";

export class PermissionCategoryService {
  constructor(private readonly cateRepo: PermissionCategoryRepositoryType) {}

  findAll = async (): Promise<PermissionCategoryDto[]> => {
    const list = await this.cateRepo.find({ order: { order: "ASC", name: "ASC" } });
    return PermissionCategoryDto.fromMany(list);
  };

  findById = async (id: string): Promise<PermissionCategoryDto> => {
    const found = await this.cateRepo.findOneBy({ id });
    if (!found) throw new AppError("Permission category not found"), 404;
    return PermissionCategoryDto.from(found);
  };

  create = async (dto: CreatePermissionCategoryDto): Promise<PermissionCategoryDto> => {
    const existing = await this.cateRepo.findOneBy({ name: dto.name });
    if (existing) throw new AppError("Permission category already exists", 409);

    const entityToCreate = this.cateRepo.create(dto);

    const createdEntity = await this.cateRepo.save(entityToCreate);
    
    return PermissionCategoryDto.from(createdEntity);
  };

  update = async (id: string, dto: UpdatePermissionCategoryDto): Promise<PermissionCategoryDto> => {
    const entityToUpdate = await this.cateRepo.findOneBy({ id });
    if (!entityToUpdate) throw new AppError("Permission category not found", 404);

    const mergeEntity = this.cateRepo.merge(entityToUpdate, dto);
    
    const updatedEntity = await this.cateRepo.save(mergeEntity);

    return PermissionCategoryDto.from(updatedEntity);
  };

  delete = async (id: string): Promise<void> => {
    const entityToDelete = await this.cateRepo.findOne({ where: {id}, relations: {permissions: true} });
    if (!entityToDelete) throw new AppError("Permission category not found", 404);
    
    if (entityToDelete.permissions && entityToDelete.permissions.length > 0) {
      throw new AppError("Cannot delete Permission category with existing permissions.", 409); // Or 409 Conflict
    }
    
    await this.cateRepo.remove(entityToDelete);
  };
}
