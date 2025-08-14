import { IsArray, IsUUID } from "class-validator";

export class AssignPermissionDto {
  @IsArray()
  @IsUUID("all", { each: true })
  permissionIds!: string[];
}
