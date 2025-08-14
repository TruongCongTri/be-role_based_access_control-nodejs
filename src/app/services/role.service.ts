// /src/app/services/role.service.ts
import { RoleRepositoryType } from "../repositories/role.repository";
import { CreateRoleDto } from "../../database/dtos/create/create-role.dto";
import { UpdateRoleDto } from "../../database/dtos/update/update-role.dto";
import { AppError } from "../../utils/app-error";
import { RoleDto } from "../../database/dtos/role.dto";
import { Permission } from "../../database/entities/Permission";
import { Role } from "../../database/entities/Role";
import { permissionRepository } from "../repositories/permission.repository";
import { In } from "typeorm";
import { AssignPermissionDto } from "../../database/dtos/assign-permission.dto";

export class RoleService {
  constructor(private readonly roleRepo: RoleRepositoryType) {}

  private validateAllPermissionsExist = async (
    permissionIds: string[]
  ): Promise<Permission[]> => {
    if (!Array.isArray(permissionIds) || permissionIds.length === 0) return [];

    const foundPermissions = await permissionRepository.find({
      where: { id: In(permissionIds) },
    });
    if (foundPermissions.length !== permissionIds.length) {
      // Find missing ids
      const foundIds = new Set(foundPermissions.map((role) => role.id));
      const missingIds = permissionIds.filter((id) => !foundIds.has(id));
      throw new AppError(
        `The following permission IDs are invalid: ${missingIds.join(", ")}`,
        400
      );
      // throw new AppError("One or more provided permission IDs are invalid.", 400);
    }
    return foundPermissions;
  };

  findAll = async (): Promise<RoleDto[]> => {
    // Use QueryBuilder for ordering by name and loading relations
    const list = await this.roleRepo
      .createQueryBuilder("role")
      .leftJoinAndSelect("role.permissions", "permission")
      .leftJoinAndSelect("role.users", "user")
      .leftJoinAndSelect("role.inheritedRoles", "inheritedRole")
      .orderBy("role.name", "ASC")
      .addOrderBy("permission.name", "ASC")
      .getMany();

    return RoleDto.fromMany(list);
  };

  findById = async (id: string): Promise<RoleDto> => {
    const found = await this.roleRepo.findOne({
      where: { id },
      relations: { permissions: true, users: true, inheritedRoles: true },
    });

    if (!found) throw new AppError("Role not found", 404);

    return RoleDto.from(found);
  };

  create = async (dto: CreateRoleDto): Promise<RoleDto> => {
    // Check for duplicates
    const existing = await this.roleRepo.findOneBy({ name: dto.name });
    if (existing) throw new AppError("Role already exists", 409);

    // Find permissions by ID if provided
    let permissions: Permission[] = [];
    if (dto.permissionIds?.length) {
      permissions = await permissionRepository.find({
        where: { id: In(dto.permissionIds) },
      });
    }
    // Find inheritedRoles by ID if provided
    let inheritedRoles: Role[] = [];
    if (dto.inheritedRoleIds?.length) {
      inheritedRoles = await this.roleRepo.find({
        where: { id: In(dto.inheritedRoleIds) },
      });
    }

    const entityToCreate = this.roleRepo.create({
      ...dto,
      permissions,
      inheritedRoles,
    });

    const createdEntity = await this.roleRepo.save(entityToCreate);

    return RoleDto.from(createdEntity);
  };

  update = async (id: string, dto: UpdateRoleDto): Promise<RoleDto> => {
    const entityToUpdate = await this.roleRepo.findOne({
      where: { id },
      relations: { permissions: true, inheritedRoles: true },
    });
    if (!entityToUpdate) throw new AppError("Role not found", 404);

    // Update permissions if provided
    let permissions = entityToUpdate.permissions;
    if (dto.permissionIds?.length) {
      permissions = await permissionRepository.find({
        where: { id: In(dto.permissionIds) },
      });
    }
    // Update inheritedRoles if provided
    let inheritedRoles = entityToUpdate.inheritedRoles;
    if (dto.inheritedRoleIds?.length) {
      inheritedRoles = await this.roleRepo.find({
        where: { id: In(dto.inheritedRoleIds) },
      });
    }

    const mergedEntity = this.roleRepo.merge(entityToUpdate, {
      ...dto,
      permissions,
      inheritedRoles,
    });

    const updatedEntity = await this.roleRepo.save(mergedEntity);

    return RoleDto.from(updatedEntity);
  };

  delete = async (id: string): Promise<void> => {
    const entityToDelete = await this.roleRepo.findOne({
      where: { id },
      relations: { users: true },
    });
    if (!entityToDelete) throw new AppError("Role not found", 404);

    if (entityToDelete.users && entityToDelete.users.length > 0) {
      throw new AppError("Cannot delete role assigned to users", 409);
    }

    await this.roleRepo.remove(entityToDelete);
  };

  assignPermissions = async (
    id: string,
    dto: AssignPermissionDto
  ): Promise<RoleDto> => {
    const entityToAssign = await this.roleRepo.findOne({
      where: { id },
      relations: { permissions: true },
    });
    if (!entityToAssign) throw new AppError("Role not found", 404);

    if (Array.isArray(dto.permissionIds)) {
      // const permissions = dto.permissionIds?.length
      //   ? await permissionRepository.find({
      //       where: { id: In(dto.permissionIds) },
      //     })
      //   : [];
      const permissions = await this.validateAllPermissionsExist(dto.permissionIds);
      entityToAssign.permissions = permissions;
    }

    const updatedEntity = await this.roleRepo.save(entityToAssign);

    return RoleDto.from(updatedEntity);
  };
}
