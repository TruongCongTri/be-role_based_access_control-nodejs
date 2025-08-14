import { permissionRepository } from "../../app/repositories/permission.repository";
import { roleRepository } from "../../app/repositories/role.repository";

export class AuthorizationHelper {
  private roleRepo = roleRepository;
  private permissionRepo = permissionRepository;

  // Get all role names
  async getAllRoleNames(): Promise<string[]> {
    const roles = await this.roleRepo.find({ 
      select: ["name"] 
    });
    return roles.map((role) => role.name);
  }

  // Get all permission names
  async getAllPermissionNames(): Promise<string[]> {
    const permissions = await this.permissionRepo.find({ 
      select: ["name"] 
    });
    return permissions.map((permission) => permission.name);
  }

  // Check if a given role exists
  async roleExists(roleName: string): Promise<boolean> {
    const count = await this.roleRepo.count({ 
      where: { name: roleName } 
    });
    return count > 0;
  }

  // Check if a given permission exists
  async permissionExists(permissionName: string): Promise<boolean> {
    const count = await this.permissionRepo.count({
      where: { name: permissionName },
    });
    return count > 0;
  }
}
