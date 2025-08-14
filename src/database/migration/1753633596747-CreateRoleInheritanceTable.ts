import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateRoleInheritanceTable1753633596747
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "role_inheritance",
        columns: [
          { name: "role_id", type: "uuid", isPrimary: true },
          { name: "inherited_role_id", type: "uuid", isPrimary: true },
        ],
        foreignKeys: [
          {
            columnNames: ["role_id"],
            referencedTableName: "roles",
            referencedColumnNames: ["id"],
            onDelete: "CASCADE",
          },
          {
            columnNames: ["inherited_role_id"],
            referencedTableName: "roles",
            referencedColumnNames: ["id"],
            onDelete: "CASCADE",
          },
        ],
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("role_inheritance");
  }
}
