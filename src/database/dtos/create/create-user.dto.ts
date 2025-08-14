import { IsString, MinLength, MaxLength, IsEmail } from "class-validator";

export class CreateUserDto {
  @IsEmail()
  @MaxLength(64)
  email!: string;
  
  @IsString()
  @MinLength(6)
  @MaxLength(64)
  password!: string;
}
