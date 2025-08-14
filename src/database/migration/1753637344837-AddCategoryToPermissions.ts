import {
  MigrationInterface,
  QueryRunner,
  TableColumn,
  TableForeignKey,
} from "typeorm";

export class AddCategoryToPermissions1753637344837
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumn(
      "permissions",
      new TableColumn({
        name: "category_id",
        type: "uuid",
        isNullable: false,
      })
    );
    await queryRunner.createForeignKey(
      "permissions",
      new TableForeignKey({
        columnNames: ["category_id"],
        referencedTableName: "permission_categories",
        referencedColumnNames: ["id"],
        onDelete: "CASCADE",
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable("permissions");
    if (table) {
      const foreignKey = table.foreignKeys.find(
        (fk) => fk.columnNames.indexOf("category_id") !== -1
      );
      if (foreignKey)
        await queryRunner.dropForeignKey("permissions", foreignKey);
      await queryRunner.dropColumn("permissions", "category_id");
    }
  }
}
