import { Expose, Type } from "class-transformer";
import { BaseDto } from "./base.dto";
import { Role } from "../entities/Role";
import { PermissionDto } from "./permission.dto";
import { UserDto } from "./user.dto";

export class RoleDto extends BaseDto<RoleDto> {
  @Expose()
  id!: string;

  @Expose()
  name!: string;

  @Expose()
  description?: string;

  @Expose()
  @Type(() => PermissionDto)
  permissions!: PermissionDto[];
  
  @Expose()
  @Type(() => UserDto)
  users!: UserDto[];

  @Expose()
  @Type(() => RoleDto)
  inheritedRoles!: RoleDto[];

  @Expose()
  createdAt!: string;
  @Expose()
  updatedAt!: string;

  // ✅ Centralized transformation logic
  static from(role: Role): RoleDto {
    return RoleDto.fromEntity(role, (r) => ({
      id: r.id,
      name: r.name,
      description: r.description ?? "",
      permissions: r.permissions ? PermissionDto.fromMany(r.permissions) : undefined,
      users: r.users ? UserDto.fromMany(r.users) : undefined,
      inheritedRoles: r.inheritedRoles ? RoleDto.fromMany(r.inheritedRoles) : undefined,
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
    }));
  }

  static fromMany(roles: Role[]): RoleDto[] {
    return RoleDto.fromEntities(roles, (r: Role) => ({
      id: r.id,
      name: r.name,
      description: r.description ?? "",
      permissions: r.permissions ? PermissionDto.fromMany(r.permissions) : undefined,
      users: r.users ? UserDto.fromMany(r.users) : undefined,
      inheritedRoles: r.inheritedRoles ? RoleDto.fromMany(r.inheritedRoles) : undefined,
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
    }));
  }
}
