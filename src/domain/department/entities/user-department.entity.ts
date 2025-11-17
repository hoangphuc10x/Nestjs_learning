import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from 'typeorm';
import { Department } from './department.entity';
import { UserEntity } from 'src/domain/users/entities/users.entity';

@ObjectType()
@Entity({ name: 'user_department' })
export class UserDepartment {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity, (user) => user.userDepartments, { onDelete: 'CASCADE' })
  @Field(() => UserEntity)
  user: UserEntity;

  @ManyToOne(() => Department, (dept) => dept.userDepartments, { onDelete: 'CASCADE' })
  @Field(() => Department)
  department: Department;

  @Field({ nullable: true })
  @Column({ default: 'active' })
  status: string;

  @Field()
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  assignedAt: Date;
}
