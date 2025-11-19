import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { UserDepartmentEntity } from './user-department.entity';

@ObjectType()
@Entity({ name: 'departments' })
export class DepartmentEntity {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ unique: true })
  departmentName: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  status?: string;

  @Field(() => [UserDepartmentEntity], { nullable: true })
  @OneToMany(() => UserDepartmentEntity, (ud) => ud.department)
  userDepartments: UserDepartmentEntity[];
}
