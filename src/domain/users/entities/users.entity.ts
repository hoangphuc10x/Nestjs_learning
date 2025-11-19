import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { RoleEntity } from './roles.entity';
import { UserDepartmentEntity } from 'src/domain/department/entities/user-department.entity';

@ObjectType()
@Entity({ name: 'users' })
export class UserEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  userid: string;

  @Field()
  @Column()
  username: string;

  @Field()
  @Column()
  phone: string;

  @Field()
  @Column()
  email: string;

  @Column()
  password: string;

  @Field(() => RoleEntity, { nullable: true })
  @ManyToOne(() => RoleEntity, (role) => role.users, { eager: true })
  @JoinColumn({ name: 'role_id' })
  role: RoleEntity;

  @Field({ nullable: true })
  @Column({ nullable: true })
  avatarUrl?: string;

  @Column({ nullable: true })
  refreshToken?: string;

  @Field(() => [UserDepartmentEntity], { nullable: true })
  @OneToMany(() => UserDepartmentEntity, (ud) => ud.user)
  userDepartments?: UserDepartmentEntity[];
}
