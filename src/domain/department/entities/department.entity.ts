import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { UserDepartment } from './user-department.entity';

@ObjectType()
@Entity({ name: 'departments' })
export class Department {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column({ unique: true })
  departmentName: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  status?: string;

  @Field(() => [UserDepartment], { nullable: true })
  @OneToMany(() => UserDepartment, (ud) => ud.department)
  userDepartments: UserDepartment[];
}
