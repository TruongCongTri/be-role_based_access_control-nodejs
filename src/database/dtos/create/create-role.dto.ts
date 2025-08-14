import { IsString, IsOptional, IsArray, IsUUID } from "class-validator";

export class CreateRoleDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsArray()
  @IsUUID("all", { each: true })
  permissionIds?: string[];

  @IsOptional()
  @IsArray()
  @IsUUID("all", { each: true })
  inheritedRoleIds?: string[];
}
