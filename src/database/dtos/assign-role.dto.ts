import { ArrayNotEmpty, ArrayUnique, IsArray, IsUUID } from "class-validator";

export class AssignRoleDto {
  // @IsArray()
  // @IsUUID("all", { each: true })
  // roleIds!: string[];
  @IsArray({ message: "Role ids must be an array." })
  @ArrayNotEmpty({ message: "At least one role is required." })
  @ArrayUnique({ message: "Duplicate role IDs are not allowed." })
  @IsUUID("4", { each: true, message: "Each role ID must be a valid UUID." })
  roleIds!: string[];
}
