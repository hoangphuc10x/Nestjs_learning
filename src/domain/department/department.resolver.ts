import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { DepartmentService } from './department.service';
import { DepartmentEntity } from './entities/department.entity';
import { CreateDepartmentInput } from './dto/create-department.input';
import { AddUserToDepartmentInput } from './dto/add-user-to-department.input';
import { UserDepartmentEntity } from './entities/user-department.entity';

@Resolver(() => DepartmentEntity)
export class DepartmentResolver {
  constructor(private readonly departmentService: DepartmentService) {}

  @Query(() => [DepartmentEntity], { name: 'departments' })
  findAll() {
    return this.departmentService.findAll();
  }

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
