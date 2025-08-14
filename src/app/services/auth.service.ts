// /src/app/services/user.service.ts
import "dotenv/config";
import { UserRepositoryType } from "../repositories/user.repository";
import { CreateUserDto } from "../../database/dtos/create/create-user.dto";
import { AppError } from "../../utils/app-error";
import { UserDto } from "../../database/dtos/user.dto";
import { User } from "../../database/entities/User";
import { TokenDto } from "../../database/dtos/token.dto";
import { comparePassword } from "../../utils/compare-password";
import { generateJwtToken } from "../../utils/generate-jwt";
import { ChangePasswordDto } from "../../database/dtos/update/change-password.dto";
import { hashPasswordIfNeeded } from "../../utils/hash-password";
import { AuthCache } from "../../utils/caches/auth-redis.cache";
import { permissionRepository } from "../repositories/permission.repository";

export class AuthService {
  constructor(private readonly authRepo: UserRepositoryType) {}

  /**
   * Private helper to find a user by email, optionally selecting password.
   * Returns the User entity or null.
   */
  private getUserByEmailEntity = async (
    email: string,
    selectPassword: boolean = false
  ): Promise<User> => {
    const selectOptions: Array<keyof User> = ["id", "email"];
    if (selectPassword) {
      selectOptions.push("password");
    }
    const user = await this.authRepo.findOne({
      where: { email },
      select: selectOptions,
      relations: { roles: true },
    });

    if (!user) {
      throw new AppError("User not found", 404);
    }

    return user;
  };

  /**
   * Private helper to find a user by ID, optionally selecting password.
   * Returns the User entity or null.
   */
  private getUserByIdEntity = async (
    userId: string,
    selectPassword: boolean = false
  ): Promise<User> => {
    const selectOptions: Array<keyof User> = ["id", "email"];
    if (selectPassword) {
      selectOptions.push("password");
    }

    const user = await this.authRepo.findOne({
      where: { id: userId },
      select: selectOptions,
    });

    if (!user) {
      throw new AppError("User not found", 404);
    }

    return user;
  };

  /**
   * Logs in a user and returns a JWT token.
   * @param payload The login credentials.
   * @returns An object containing the JWT token.
   */
  login = async (payload: CreateUserDto): Promise<TokenDto> => {
    // 1. Find user by email
    const user = await this.getUserByEmailEntity(payload.email, true); // true to select password

    // 2. Compare provided password with hashed password from database
    const isMatch = await comparePassword(payload.password, user.password);
    if (!isMatch) throw new AppError("email or password is incorrect", 401);

    // 3. Generate JWT token
    const token = generateJwtToken({
      id: user.id,
      email: user.email,
      roles: user.roles?.map((r) => r.name),
      permissions: user.permissions?.map((r) => r.name),
    });
    const loginData = TokenDto.from(token);

    // 4. Return the token
    return loginData;
  };

  register = async (payload: CreateUserDto): Promise<UserDto> => {
    // 1. Check if email already exists
    const existing = await this.authRepo.findOne({
      where: { email: payload.email },
    });
    if (existing) throw new AppError("Email already exists", 409);

    // 2. Hash the password
    const hashedPassword = await hashPasswordIfNeeded(payload.password);

    // 3. Create a new User entity instance
    const newUser = this.authRepo.create({
      ...payload, // Spreads fullName, email, phoneNumber
      password: hashedPassword, // Assign the hashed password
    });

    // --- BLOCK 4: Save the new user to the database ---
    const createdAccount = await this.authRepo.save(newUser);

    // --- BLOCK 5: Map Entities to DTOs ---
    const accountDto = UserDto.from(createdAccount);

    // --- BLOCK 6: Return Data ---
    return accountDto;
  };

  changePassword = async (
    userId: string,
    payload: ChangePasswordDto
  ): Promise<void> => {
    // 1. Find the user by ID, explicitly selecting password for comparison.
    const user = await this.getUserByIdEntity(userId, true); // true to select password

    // 2. Verify the current password.
    const isMatch = await comparePassword(
      payload.currentPassword,
      user.password
    );
    if (!isMatch) throw new AppError("Current password is incorrect", 401);

    // 3. Hash the new password.
    const hashedNewPassword = await hashPasswordIfNeeded(payload.newPassword);

    // 4. Update the user's password and save.
    user.password = hashedNewPassword;

    await this.authRepo.save(user);
  };

}
