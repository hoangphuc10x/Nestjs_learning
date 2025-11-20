import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { DepartmentService } from './department.service';
import { DepartmentEntity } from './entities/department.entity';
import { CreateDepartmentInput } from './dto/create-department.input';
import { AddUserToDepartmentInput } from './dto/add-user-to-department.input';
import { UserDepartmentEntity } from './entities/user-department.entity';
import { GqlJwtAuthGuard } from '@/common/guards/gql-jwt-auth.guard';
import { UseGuards } from '@nestjs/common';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { UserEntity } from '../users/entities/users.entity';
import { RoleGuard } from '@/common/guards/roles.guard';
import { Roles } from '@/common/decorators/roles.decorator';
import { Role } from '@/common/enums/role.enum';

@Resolver(() => DepartmentEntity)
export class DepartmentResolver {
  constructor(private readonly departmentService: DepartmentService) {}

  @UseGuards(GqlJwtAuthGuard, RoleGuard)
  @Roles(Role.Admin)
  @Query(() => [DepartmentEntity], { name: 'departments' })
  findAll(@CurrentUser() user: UserEntity) {
    console.log('USER:', user); // user decode từ accessToken
    return this.departmentService.findAll();
  }

  @UseGuards(GqlJwtAuthGuard)
  @Query(() => DepartmentEntity, { name: 'department' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.departmentService.findOne(id);
  }

  @Mutation(() => DepartmentEntity)
  createDepartment(@Args('input') input: CreateDepartmentInput) {
    return this.departmentService.create(input);
  }

  @Mutation(() => UserDepartmentEntity)
  addUserToDepartment(@Args('input') input: AddUserToDepartmentInput) {
    return this.departmentService.addUserToDepartment(input.userId, input.departmentId);
  }
}
