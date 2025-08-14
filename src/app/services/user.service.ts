// /src/app/services/user.service.ts
import { UserRepositoryType } from "../repositories/user.repository";
import { CreateUserDto } from "../../database/dtos/create/create-user.dto";
import { UpdateUserDto } from "../../database/dtos/update/update-user.dto";
import { AssignRoleDto } from "../../database/dtos/assign-role.dto";
import { AppError } from "../../utils/app-error";
import { UserDto } from "../../database/dtos/user.dto";
import { roleRepository } from "../repositories/role.repository";
import { In } from "typeorm";
import { hashPasswordIfNeeded } from "../../utils/hash-password"; // Assume you have this helper
import { Role } from "../../database/entities/Role";
import { Permission } from "../../database/entities/Permission";
import { permissionRepository } from "../repositories/permission.repository";
import { AssignPermissionDto } from "../../database/dtos/assign-permission.dto";

export class UserService {
  constructor(private readonly userRepo: UserRepositoryType) {}

  private validateAllRolesExist = async (
    roleIds: string[]
  ): Promise<Role[]> => {
    if (!Array.isArray(roleIds) || roleIds.length === 0) return [];

    const foundRoles = await roleRepository.find({
      where: { id: In(roleIds) },
    });
    if (foundRoles.length !== roleIds.length) {
      // Find missing ids
      const foundIds = new Set(foundRoles.map((role) => role.id));
      const missingIds = roleIds.filter((id) => !foundIds.has(id));
      throw new AppError(
        `The following role IDs are invalid: ${missingIds.join(", ")}`,
        400
      );
      // throw new AppError("One or more provided role IDs are invalid.", 400);
    }
    return foundRoles;
  };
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

  findAll = async (): Promise<UserDto[]> => {
    const lists = await this.userRepo.find({
      relations: { roles: true },
      order: { email: "ASC" },
    });

    return UserDto.fromMany(lists);
  };

  findById = async (id: string): Promise<UserDto> => {
    const found = await this.userRepo.findOne({
      where: { id },
      relations: { roles: true },
    });

    if (!found) throw new AppError("User not found", 404);

    return UserDto.from(found);
  };

  create = async (dto: CreateUserDto): Promise<UserDto> => {
    const existing = await this.userRepo.findOneBy({ email: dto.email });
    if (existing) throw new AppError("Email already exists", 409);

    // Hash password
    const entityToCreate = this.userRepo.create({
      ...dto,
      password: await hashPasswordIfNeeded(dto.password),
    });

    const createdEntity = await this.userRepo.save(entityToCreate);

    return UserDto.from(createdEntity);
  };

  update = async (id: string, dto: UpdateUserDto): Promise<UserDto> => {
    const entityToUpdate = await this.userRepo.findOneBy({ id });
    if (!entityToUpdate) throw new AppError("User not found", 404);

    const mergedEntity = this.userRepo.merge(entityToUpdate, {
      ...dto,
      password: dto.password
        ? await hashPasswordIfNeeded(dto.password)
        : entityToUpdate.password,
    });

    const updatedEntity = await this.userRepo.save(mergedEntity);

    return UserDto.from(updatedEntity);
  };

  delete = async (id: string): Promise<void> => {
    const entityToDelete = await this.userRepo.findOneBy({ id });

    if (!entityToDelete) throw new AppError("User not found", 404);

    await this.userRepo.remove(entityToDelete);
  };

  assignRoles = async (id: string, dto: AssignRoleDto): Promise<UserDto> => {
    const entityToAssign = await this.userRepo.findOne({
      where: { id },
      relations: { roles: true },
    });
    if (!entityToAssign) throw new AppError("User not found", 404);

    if (Array.isArray(dto.roleIds)) {
      const roles = await this.validateAllRolesExist(dto.roleIds);
      entityToAssign.roles = roles;
    }

    const updatedEntity = await this.userRepo.save(entityToAssign);

    return UserDto.from(updatedEntity);
  };

  assignPermissions = async (
    id: string,
    dto: AssignPermissionDto
  ): Promise<UserDto> => {
    const entityToAssign = await this.userRepo.findOne({
      where: { id },
      relations: { permissions: true },
    });
    if (!entityToAssign) throw new AppError("User not found", 404);

    if (Array.isArray(dto.permissionIds)) {
      const permissions = await this.validateAllPermissionsExist(
        dto.permissionIds
      );
      entityToAssign.permissions = permissions;
    }

    const updatedEntity = await this.userRepo.save(entityToAssign);

    return UserDto.from(updatedEntity);
  };
}
