import { Expose, Type } from "class-transformer";
import { BaseDto } from "./base.dto";
import { User } from "../entities/User";
import { RoleDto } from "./role.dto";
import { PermissionDto } from "./permission.dto";

export class UserDto extends BaseDto<UserDto> {
  @Expose()
  id!: string;

  @Expose()
  email!: string;

  @Expose()
  @Type(() => RoleDto)
  roles!: RoleDto[];

  @Expose()
  @Type(() => PermissionDto)
  permissions!: PermissionDto[];

  @Expose()
  createdAt!: string;
  @Expose()
  updatedAt!: string;

  // ✅ Centralized transformation logic
  static from(user: User): UserDto {
    return UserDto.fromEntity(user, (u) => ({
      id: u.id,
      email: u.email,
      roles: u.roles ? RoleDto.fromMany(u.roles) : [],
      permissions: u.permissions ? PermissionDto.fromMany(u.permissions) : [],
      createdAt: u.createdAt.toISOString(),
      updatedAt: u.updatedAt.toISOString(),
    }));
  }

  static fromMany(users: User[]): UserDto[] {
    return UserDto.fromEntities(users, (u: User) => ({
      id: u.id,
      email: u.email,
      roles: u.roles ? RoleDto.fromMany(u.roles) : [],
      permissions: u.permissions ? PermissionDto.fromMany(u.permissions) : [],
      createdAt: u.createdAt.toISOString(),
      updatedAt: u.updatedAt.toISOString(),
    }));
  }
}
