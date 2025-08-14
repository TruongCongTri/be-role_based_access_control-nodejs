import { IsString, IsOptional, IsUUID } from "class-validator";

export class CreatePermissionDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  description?: string;
  
  @IsUUID()
  categoryId!: string;
}
