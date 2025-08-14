// /src/app/services/permission.service.ts
import { CreatePermissionDto } from "../../database/dtos/create/create-permission.dto";
import { PermissionDto } from "../../database/dtos/permission.dto";
import { UpdatePermissionDto } from "../../database/dtos/update/update-permission.dto";
import { AppError } from "../../utils/app-error";
import { PermissionRepositoryType } from "../repositories/permission.repository";

export class PermissionService {
  constructor(private readonly permissionRepo: PermissionRepositoryType) {}

  findAll = async (): Promise<PermissionDto[]> => {
    // const list = await this.permissionRepo.find({
    //   relations: { category: true },
    //   order: { name: "ASC" },
    // });

    const list = await this.permissionRepo
    .createQueryBuilder("permission")
    .leftJoinAndSelect("permission.category", "category")
    .orderBy("category.order", "ASC")
    .addOrderBy("permission.name", "ASC")
    .getMany();

    return PermissionDto.fromMany(list);
  };

  findById = async (id: string): Promise<PermissionDto> => {
    const found = await this.permissionRepo.findOne({
      where: { id },
      relations: { category: true },
    });

    if (!found) throw new AppError("Permission not found", 404);

    return PermissionDto.from(found);
  };

  create = async (dto: CreatePermissionDto): Promise<PermissionDto> => {
    // Check for duplicates
    const existing = await this.permissionRepo.findOneBy({ name: dto.name });
    if (existing) throw new AppError("Permission already exists", 409);

    const entityToCreate = this.permissionRepo.create(dto);

    const createdEntity = await this.permissionRepo.save(entityToCreate);

    return PermissionDto.from(createdEntity);
  };

  update = async (
    id: string,
    dto: UpdatePermissionDto
  ): Promise<PermissionDto> => {
    const entityToUpdate = await this.permissionRepo.findOne({
      where: { id },
      relations: { category: true },
    });
    if (!entityToUpdate) throw new AppError("Permission not found", 404);

    const mergeEntity = this.permissionRepo.merge(entityToUpdate, dto);

    const updatedEntity = await this.permissionRepo.save(mergeEntity);

    return PermissionDto.from(updatedEntity);
  };

  delete = async (id: string): Promise<void> => {
    const entityToDelete = await this.permissionRepo.findOneBy({ id });
    if (!entityToDelete) throw new AppError("Permission not found", 404);
    
    await this.permissionRepo.remove(entityToDelete);
  };
}
