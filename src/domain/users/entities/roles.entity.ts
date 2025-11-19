import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { UserEntity } from './users.entity';

@ObjectType()
@Entity({ name: 'roles' })
export class RoleEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column({ unique: true })
  roleName: string;

  @Field(() => [UserEntity], { nullable: true })
  @OneToMany(() => UserEntity, (user) => user.role)
  users?: UserEntity[];
}
