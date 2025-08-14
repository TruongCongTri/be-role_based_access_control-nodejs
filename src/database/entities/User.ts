import { Entity, Column, ManyToMany, JoinTable, ManyToOne } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Role } from "./Role";
import { Exclude } from "class-transformer";
import { Permission } from "./Permission";

@Entity("users")
export class User extends BaseEntity {
  @Column({ unique: true })
  email!: string;

  @Column()
  @Exclude()
  password!: string;

  @ManyToMany(() => Role, (role) => role.users)
  @JoinTable({
    name: "user_roles",
    joinColumn: { name: "user_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "role_id", referencedColumnName: "id" },
  })
  roles!: Role[];

  @ManyToMany(() => Permission, (permission) => permission.users, { cascade: true })
  @JoinTable({
    name: "user_permissions",
    joinColumn: { name: "user_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "permission_id", referencedColumnName: "id" }
  })
  permissions!: Permission[];
}
