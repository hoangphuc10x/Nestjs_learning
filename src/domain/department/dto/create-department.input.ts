import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateDepartmentInput {
  @Field()
  departmentName: string;

  @Field({ nullable: true })
  status?: string;
}
