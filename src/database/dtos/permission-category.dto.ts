import { Expose, Type } from "class-transformer";
import { BaseDto } from "./base.dto";
import { PermissionCategory } from "../entities/PermissionCategory";
import { PermissionDto } from "./permission.dto";

export class PermissionCategoryDto extends BaseDto<PermissionCategoryDto> {
  @Expose()
  id!: string;

  @Expose()
  name!: string;

  @Expose()
  description?: string;

  @Expose()
  order?: number;

  @Expose()
  @Type(() => PermissionDto)
  permissions!: PermissionDto[];

  @Expose()
  createdAt!: string;

  @Expose()
  updatedAt!: string;

  static from(category: PermissionCategory): PermissionCategoryDto {
    return PermissionCategoryDto.fromEntity(category, (c) => ({
      id: c.id,
      name: c.name,
      description: c.description ?? "",
      order: c.order,
      permissions: c.permissions ? PermissionDto.fromMany(c.permissions) : undefined,
      createdAt: c.createdAt.toISOString(),
      updatedAt: c.updatedAt.toISOString(),
    }));
  }

  static fromMany(categories: PermissionCategory[]): PermissionCategoryDto[] {
    return PermissionCategoryDto.fromEntities(categories, (c: PermissionCategory) => ({
      id: c.id,
      name: c.name,
      description: c.description ?? "",
      order: c.order,
      permissions: c.permissions ? PermissionDto.fromMany(c.permissions) : undefined,
      createdAt: c.createdAt.toISOString(),
      updatedAt: c.updatedAt.toISOString(),
    }));
  }
}
