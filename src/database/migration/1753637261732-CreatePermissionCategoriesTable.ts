import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreatePermissionCategoriesTable1753637261732
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "permission_categories",
        columns: [
          {
            name: "id",
            type: "uuid",
            isPrimary: true,
            isGenerated: true,
            default: "uuid_generate_v4()",
          },
          { name: "name", type: "varchar", isUnique: true },
          { name: "description", type: "varchar", isNullable: true },
          { name: "order", type: "integer", isNullable: true },
          { name: "created_at", type: "timestamp", default: "now()" },
          {
            name: "updated_at",
            type: "timestamp",
            default: "now()",
            onUpdate: "now()",
          },
        ],
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("permission_categories");
  }
}
