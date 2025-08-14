import {
  Entity,
  Column,
  OneToMany,
} from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Permission } from "./Permission";

@Entity("permission_categories")
export class PermissionCategory extends BaseEntity {
  @Column({ unique: true })
  name!: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ nullable: true })
  order?: number;

  @OneToMany(() => Permission, (permission) => permission.category)
  permissions!: Permission[];
}
