import { AppDataSource } from "../../data-source";
import { Repository } from "typeorm";
import { Permission } from "../../database/entities/Permission";

//1. tạo lớp interface, kế thừa repository mặc định của tyopeorm
export const permissionRepository: Repository<Permission> =
  AppDataSource.getRepository(Permission);
export type PermissionRepositoryType = Repository<Permission>;
