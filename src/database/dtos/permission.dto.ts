import { Expose, Type } from "class-transformer";
import { BaseDto } from "./base.dto";
import { Permission } from "../entities/Permission";
// import { RoleDto } from "./role.dto";
import { PermissionCategoryDto } from "./permission-category.dto";
import { UserDto } from "./user.dto";

export class PermissionDto extends BaseDto<PermissionDto> {
  @Expose()
  id!: string;

  @Expose()
  name!: string;

  @Expose()
  description?: string;

  // @Expose()
  // @Type(() => RoleDto)
  // roles!: RoleDto[];

  @Expose()
  @Type(() => PermissionCategoryDto)
  category!: PermissionCategoryDto;

  @Expose()
  @Type(() => UserDto)
  users!: UserDto[];

  @Expose()
  createdAt!: string;
  @Expose()
  updatedAt!: string;

  // ✅ Centralized transformation logic
  static from(permission: Permission): PermissionDto {
    return PermissionDto.fromEntity(permission, (p) => ({
      id: p.id,
      name: p.name,
      description: p.description ?? "",
      category: p.category ? PermissionCategoryDto.from(p.category) : undefined,
      users: p.users ? UserDto.fromMany(p.users) : [],
      createdAt: p.createdAt.toISOString(),
      updatedAt: p.updatedAt.toISOString(),
    }));
  }

  static fromMany(permissions: Permission[]): PermissionDto[] {
    return PermissionDto.fromEntities(permissions, (p: Permission) => ({
      id: p.id,
      name: p.name,
      description: p.description ?? "",
      category: p.category ? PermissionCategoryDto.from(p.category) : undefined,
      users: p.users ? UserDto.fromMany(p.users) : [],
      createdAt: p.createdAt.toISOString(),
      updatedAt: p.updatedAt.toISOString(),
    }));
  }
}
