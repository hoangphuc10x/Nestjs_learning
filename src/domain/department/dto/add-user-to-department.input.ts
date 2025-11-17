import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class AddUserToDepartmentInput {
  @Field()
  userId: string;

  @Field(() => Int)
  departmentId: number;
}
