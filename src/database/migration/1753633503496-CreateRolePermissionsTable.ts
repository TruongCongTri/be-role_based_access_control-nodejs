import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateRolePermissionsTable1753633503496
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "role_permissions",
        columns: [
          { name: "role_id", type: "uuid", isPrimary: true },
          { name: "permission_id", type: "uuid", isPrimary: true },
        ],
        foreignKeys: [
          {
            columnNames: ["role_id"],
            referencedTableName: "roles",
            referencedColumnNames: ["id"],
            onDelete: "CASCADE",
          },
          {
            columnNames: ["permission_id"],
            referencedTableName: "permissions",
            referencedColumnNames: ["id"],
            onDelete: "CASCADE",
          },
        ],
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("role_permissions");
  }
}
