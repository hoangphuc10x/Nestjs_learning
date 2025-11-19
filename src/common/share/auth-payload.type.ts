import { ObjectType, Field, Int } from '@nestjs/graphql';
import { UserEntity } from 'src/domain/users/entities/users.entity';

@ObjectType()
export class AuthPayload {
  @Field(() => UserEntity)
  user: UserEntity;

  @Field()
  accessToken: string;

  @Field()
  refreshToken: string;

  @Field(() => Int)
  expiresIn: number; // seconds
}
