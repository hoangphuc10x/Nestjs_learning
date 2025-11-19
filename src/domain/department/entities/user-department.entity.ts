import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, JoinColumn } from 'typeorm';
import { UserEntity } from 'src/domain/users/entities/users.entity';
import { DepartmentEntity } from './department.entity';

@ObjectType()
@Entity({ name: 'user_department' })
export class UserDepartmentEntity {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field(() => UserEntity)
  @ManyToOne(() => UserEntity, (user) => user.userDepartments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' }) // 👈 rõ ràng
  user: UserEntity;

  @Field(() => DepartmentEntity)
  @ManyToOne(() => DepartmentEntity, (dept) => dept.userDepartments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'department_id' }) // 👈 rõ ràng
  department: DepartmentEntity;

  @Field({ nullable: true })
  @Column({ default: 'active' })
  status: string;

  @Field()
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  assignedAt: Date;
}
