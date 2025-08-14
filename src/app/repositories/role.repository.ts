import { AppDataSource } from "../../data-source";
import { Repository } from "typeorm";
import { Role } from "../../database/entities/Role";

//1. tạo lớp interface, kế thừa repository mặc định của tyopeorm
export const roleRepository: Repository<Role> =
  AppDataSource.getRepository(Role);
export type RoleRepositoryType = Repository<Role>;
