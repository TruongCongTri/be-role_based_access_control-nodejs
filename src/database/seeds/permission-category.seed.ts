import { AppDataSource } from "../../data-source";
import { PermissionCategory } from "../entities/PermissionCategory";
import { categories } from "../../../data/permission";

async function seedPermissionCategories() {
  try {
    console.log("🔗 Connecting to DB...");
    await AppDataSource.initialize();
    console.log("✅ Connected!");

    const categoryRepo = AppDataSource.getRepository(PermissionCategory);

    let insertedCount = 0;

    for (const category of categories) {
      const existing = await categoryRepo.findOneBy({ name: category.name });
      if (!existing) {
        const newCategory = categoryRepo.create(category);
        await categoryRepo.save(newCategory);
        insertedCount++;
        console.log(`✅ Inserted: ${category.name}`);
      } else {
        console.log(`⚠️ Already exists: ${category.name}`);
      }
    }

    console.log(
      `🎉 Seeding complete. ${insertedCount} new categories inserted.`
    );
  } catch (err) {
    console.error("❌ Error seeding permission categories:", err);
  } finally {
    await AppDataSource.destroy();
    console.log("🔌 Connection closed.");
  }
}

seedPermissionCategories();
