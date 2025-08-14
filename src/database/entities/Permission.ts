import { Entity, Column, ManyToMany, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Role } from "./Role";
import { PermissionCategory } from "./PermissionCategory";
import { User } from "./User";

@Entity("permissions")
export class Permission extends BaseEntity {
  @Column({ unique: true })
  name!: string;

  @Column({ nullable: true })
  description?: string;

  @ManyToOne(() => PermissionCategory, (category) => category.permissions, {
    eager: true,
  })
  @JoinColumn({ name: "category_id" })
  category!: PermissionCategory;

  @ManyToMany(() => Role, (role) => role.permissions)
  roles!: Role[];

  @ManyToMany(() => User, (user) => user.permissions)
  users!: User[];
}
