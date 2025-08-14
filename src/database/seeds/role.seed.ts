import { AppDataSource } from "../../data-source";
import { Role } from "../entities/Role";
import { Permission } from "../entities/Permission";
import { roles } from "../../../data/role";

async function seedRoles() {
  try {
    console.log("🔗 Connecting to DB...");
    await AppDataSource.initialize();
    console.log("✅ Connected!");

    const roleRepo = AppDataSource.getRepository(Role);
    const permissionRepo = AppDataSource.getRepository(Permission);

    let insertedCount = 0;

    // 1. Seed all roles without inheritedRoles
    const savedRoles: { [name: string]: Role } = {};
    for (const roleSeed of roles) {
      const existing = await roleRepo.findOneBy({ name: roleSeed.name });
      if (!existing) {
        const permissions = await permissionRepo.findBy(
          roleSeed.permissionNames.map((name) => ({ name }))
        );
        const newRole = roleRepo.create({
          name: roleSeed.name,
          description: roleSeed.description,
          permissions,
        //   inheritedRoles: []
        });
        await roleRepo.save(newRole);
        savedRoles[roleSeed.name] = newRole;
        insertedCount++;
        console.log(`✅ Inserted: ${roleSeed.name}`);
      } else {
        console.log(`⚠️ Already exists: ${roleSeed.name}`);
      }
    }

    // 2. Set inheritedRoles (must be after all roles exist)
    for (const roleSeed of roles) {
      if (roleSeed.inheritedRoleNames && roleSeed.inheritedRoleNames.length) {
        const roleEntity = savedRoles[roleSeed.name];
        // Map inheritedRoleNames to entities
        roleEntity.inheritedRoles = roleSeed.inheritedRoleNames.map(
          (name) => savedRoles[name]
        );
        await roleRepo.save(roleEntity);
        console.log(`🔗 Set inheritance for: ${roleSeed.name}`);
      }
    }

    console.log(`🎉 Seeding complete. ${insertedCount} new roles inserted.`);
  } catch (err) {
    console.error("❌ Error seeding roles:", err);
  } finally {
    await AppDataSource.destroy();
    console.log("🔌 Connection closed.");
  }
}

seedRoles();
