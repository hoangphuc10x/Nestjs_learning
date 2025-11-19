import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UserEntity } from './entities/users.entity';
import { UserService } from './users.service';
import { UpdateUserDto } from './dto/user-update.dtos';

@Resolver(() => UserEntity)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => [UserEntity])
  user() {
    return this.userService.findAll();
  }

  @Query(() => UserEntity)
  use(@Args('id') id: string) {
    return this.userService.findById(id);
  }

  @Query(() => [UserEntity])
  activeUsersInDepartment(@Args('departmentId', { type: () => Int }) departmentId: number) {
    return this.userService.getActiveUsers(departmentId).then((records) => records.map((r) => r));
  }

  @Mutation(() => UserEntity)
  updateUser(@Args('id') id: string, @Args('input') input: UpdateUserDto) {
    return this.userService.update(id, input);
  }

  @Mutation(() => Boolean)
  deleteUser(@Args('id') id: string) {
    return this.userService.remove(id);
  }
}
