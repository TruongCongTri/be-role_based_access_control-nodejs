import { AppDataSource } from "../../data-source";
import { Repository } from "typeorm";
import { PermissionCategory } from "../../database/entities/PermissionCategory";

//1. tạo lớp interface, kế thừa repository mặc định của tyopeorm
export const permissionCategoryRepository: Repository<PermissionCategory> =
  AppDataSource.getRepository(PermissionCategory);
export type PermissionCategoryRepositoryType = Repository<PermissionCategory>;
