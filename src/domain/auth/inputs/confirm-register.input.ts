import { Role } from '@/common/enums/role.enum';
import { InputType, Field } from '@nestjs/graphql';
import { IsString, IsEmail, IsOptional } from 'class-validator';

@InputType()
export class ConfirmRegisterInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsString()
  phone: string;

  @Field()
  @IsString()
  username: string;

  @Field()
  @IsString()
  password: string;

  @Field()
  @IsString()
  code: string;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  role?: Role;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  avatarUrl?: string;
}
