import { InputType, Field } from '@nestjs/graphql';
import { IsString } from 'class-validator';

@InputType()
export class RefreshTokenInput {
  @Field()
  @IsString()
  userid: string;

  @Field()
  @IsString()
  username: string;

  @Field()
  @IsString()
  role: string;
}
