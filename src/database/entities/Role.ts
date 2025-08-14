import { Entity, Column, ManyToMany, JoinTable, OneToMany } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Permission } from "./Permission";
import { User } from "./User";

@Entity("roles")
export class Role extends BaseEntity {
  @Column({ unique: true })
  name!: string;

  @Column({ nullable: true })
  description?: string;

  @ManyToMany(() => Permission, (permission) => permission.roles, {
    cascade: true,
  })
  @JoinTable({
    name: "role_permissions",
    joinColumn: { name: "role_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "permission_id", referencedColumnName: "id" },
  })
  permissions!: Permission[];

  @ManyToMany(() => User, (user) => user.roles)
  users!: User[];

  // Role inheritance: roles this role inherits from
  @ManyToMany(() => Role, { cascade: true })
  @JoinTable({
    name: "role_inheritance",
    joinColumn: { name: "role_id", referencedColumnName: "id" },
    inverseJoinColumn: {
      name: "inherited_role_id",
      referencedColumnName: "id",
    },
  })
  inheritedRoles!: Role[];
}
