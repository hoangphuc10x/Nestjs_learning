import { IsString, IsEmail, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../../../common/enums/role.enum';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UpdateUserDto {
  @Field({ nullable: true })
  @ApiProperty({ description: 'Username of the user', required: false })
  @IsString()
  @IsOptional()
  username?: string;

  @Field({ nullable: true })
  @ApiProperty({ description: 'Phone number of the user', required: false })
  @IsString()
  @IsOptional()
  phone?: string;

  @Field({ nullable: true })
  @ApiProperty({ description: 'Email address of the user', required: false })
  @IsEmail()
  @IsOptional()
  email?: string;

  @Field({ nullable: true })
  @ApiProperty({ description: 'Password for the user account', required: false })
  @IsString()
  @IsOptional()
  password?: string;

  @Field({ nullable: true })
  @ApiProperty({ description: 'Role of the user', enum: Role, required: false })
  @IsEnum(Role)
  @IsOptional()
  role?: Role;

  @Field({ nullable: true })
  @ApiProperty({ description: 'Avatar URL of the user', required: false })
  @IsString()
  @IsOptional()
  avatarUrl?: string;
}
