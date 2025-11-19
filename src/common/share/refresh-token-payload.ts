import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class RefreshTokenPayload {
  @Field({ nullable: true })
  accessToken?: string;

  @Field({ nullable: true })
  refreshToken?: string;

  @Field({ nullable: true })
  expiresIn?: number;
}
