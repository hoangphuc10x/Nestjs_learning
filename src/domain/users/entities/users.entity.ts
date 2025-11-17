import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Role } from 'src/common/enums/role.enum';
import { UserDepartment } from 'src/domain/department/entities/user-department.entity';

@ObjectType() // ✅ Bắt buộc để Nest GraphQL hiểu đây là kiểu đầu ra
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

  @Field()
  @Column()
  password: string;

  @Field(() => String, { nullable: true })
  @Column({
    type: 'enum',
    enum: Role,
    default: Role.User,
    nullable: true,
  })
  role: Role;

  @Field({ nullable: true })
  @Column({ nullable: true })
  avatarUrl?: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  refreshToken?: string;

  @Field(() => [UserDepartment], { nullable: true })
  @OneToMany(() => UserDepartment, (ud) => ud.user)
  userDepartments?: UserDepartment[];
}
