import { AppDataSource } from "../../data-source";
import { User } from "../entities/User";
import { Role } from "../entities/Role";
import { userSeeds } from "../../../data/user";
import bcrypt from "bcryptjs";

async function seedUsers() {
  try {
    console.log("🔗 Connecting to DB...");
    await AppDataSource.initialize();
    console.log("✅ Connected!");

    const userRepo = AppDataSource.getRepository(User);
    const roleRepo = AppDataSource.getRepository(Role);

    let insertedCount = 0;

    for (const userSeed of userSeeds) {
      const existing = await userRepo.findOneBy({ email: userSeed.email });
      if (!existing) {
        const userRoles = [];
        for (const roleName of userSeed.roles) {
          const role = await roleRepo.findOneByOrFail({ name: roleName });
          userRoles.push(role);
        }
        const passwordHash = await bcrypt.hash(userSeed.password, 12);
        const newUser = userRepo.create({
          email: userSeed.email,
          password: passwordHash,
          roles: userRoles,
        });
        await userRepo.save(newUser);
        insertedCount++;
        console.log(
          `✅ Inserted user: ${
            userSeed.email
          } with roles: ${userSeed.roles.join(", ")}`
        );
      } else {
        console.log(`⚠️ User already exists: ${userSeed.email}`);
      }
    }

    console.log(
      `🎉 User seeding complete. ${insertedCount} new users inserted.`
    );
  } catch (err) {
    console.error("❌ Error seeding users:", err);
  } finally {
    await AppDataSource.destroy();
    console.log("🔌 Connection closed.");
  }
}

seedUsers();
