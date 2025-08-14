import { AppDataSource } from "../../data-source";
import { Permission } from "../entities/Permission";
import { PermissionCategory } from "../entities/PermissionCategory";
import { permissions } from "../../../data/permission";

async function seedPermissions() {
  try {
    console.log("🔗 Connecting to DB...");
    await AppDataSource.initialize();
    console.log("✅ Connected!");

    const permissionRepo = AppDataSource.getRepository(Permission);
    const categoryRepo = AppDataSource.getRepository(PermissionCategory);

    let insertedCount = 0;

    for (const perm of permissions) {
      const existing = await permissionRepo.findOneBy({ name: perm.name });
      if (!existing) {
        const category = await categoryRepo.findOneByOrFail({
          name: perm.category,
        });
        const newPerm = permissionRepo.create({ ...perm, category });
        await permissionRepo.save(newPerm);
        insertedCount++;
        console.log(`✅ Inserted: ${perm.name}`);
      } else {
        console.log(`⚠️ Already exists: ${perm.name}`);
      }
    }

    console.log(
      `🎉 Seeding complete. ${insertedCount} new permissions inserted.`
    );
  } catch (err) {
    console.error("❌ Error seeding permissions:", err);
  } finally {
    await AppDataSource.destroy();
    console.log("🔌 Connection closed.");
  }
}

seedPermissions();
