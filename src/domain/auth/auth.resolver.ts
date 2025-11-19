import { Resolver, Mutation, Args, Query, Context } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { EmailVerificationService } from './email-verification.service';
import { RegisterInput } from './inputs/register.input';
import { LoginInput } from './inputs/login.input';
import { UseGuards, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { GqlJwtAuthGuard } from 'src/common/guards/gql-jwt-auth.guard';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { UserEntity } from 'src/domain/users/entities/users.entity';
import { ConfirmRegisterInput } from './inputs/confirm-register.input';
import { AuthPayload } from '@/common/share/auth-payload.type';
import { RefreshTokenPayload } from '@/common/share/refresh-token-payload';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RoleEntity } from 'src/domain/users/entities/roles.entity';

@Resolver()
export class AuthResolver {
  constructor(
    private readonly authService: AuthService,
    private readonly emailVerificationService: EmailVerificationService,

    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,

    @InjectRepository(RoleEntity)
    private readonly roleRepository: Repository<RoleEntity>,
  ) {}

  @Mutation(() => Boolean)
  async registerRequest(@Args('input') input: RegisterInput): Promise<boolean> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
      const code = await this.emailVerificationService.generateCode(input.email, input.phone);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
      await this.emailVerificationService.sendCode(input.email, code);
      console.log('code', code);
      return true;
    } catch (err) {
      console.error('❌ registerRequest error:', err);
      throw new BadRequestException(err instanceof Error ? err.message : 'Register request failed');
    }
  }

  @Mutation(() => UserEntity)
  async confirmRegister(@Args('input') input: ConfirmRegisterInput): Promise<UserEntity> {
    try {
      // 1. Check OTP
      const isValid = this.emailVerificationService.validateCode(input.email, input.code);
      if (!isValid) {
        throw new BadRequestException('Invalid verification code');
      }

      // 2. Lấy role mặc định
      const roleId = input.role;
      const role = await this.roleRepository.findOne({
        where: { id: roleId },
      });

      if (!role) {
        throw new BadRequestException(`Role ${roleId} does not exist`);
      }

      // 3. Create user
      const newUser = await this.authService.register({
        username: input.username,
        email: input.email,
        phone: input.phone,
        password: input.password,
        roleId: input.role,
        avatarUrl: input.avatarUrl,
      });

      // 4. Xóa OTP
      this.emailVerificationService.removeCode(input.email);

      // 5. Lấy lại user từ DB để GraphQL render đúng quan hệ ManyToOne
      const userEntity = await this.userRepository.findOne({
        where: { userid: newUser.userid },
        relations: ['role'],
      });

      if (!userEntity) {
        throw new BadRequestException('User not found after registration');
      }

      return userEntity;
    } catch (error) {
      console.error('❌ Confirm Register Error:', error);
      throw new BadRequestException(error);
    }
  }

  @Mutation(() => AuthPayload)
  async login(@Args('input') input: LoginInput, @Context() ctx: any): Promise<AuthPayload> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const { req, res } = ctx;
    const result = await this.authService.login(req, input, res);
    console.log('result user', result);
    // Lấy user đầy đủ (kèm role)
    const user = await this.userRepository.findOne({
      where: { userid: result.user_info.userid },
      relations: ['role'],
    });

    if (!user) {
      throw new BadRequestException('User not found');
    }

    return {
      user,
      accessToken: result.access_token,
      refreshToken: result.refresh_token,
      expiresIn: result.expires_in,
    };
  }

  @Mutation(() => RefreshTokenPayload)
  async refreshToken(@Context() context: any): Promise<RefreshTokenPayload> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    const refreshToken = context.req.cookies?.refresh_token as string; // ← Đọc từ cookie

    if (!refreshToken) {
      throw new UnauthorizedException('No refresh token provided');
    }

    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
      const tokens = await this.authService.refreshToken(refreshToken, context.res);

      return {
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        expiresIn: tokens.expires_in,
      };
    } catch (error) {
      console.log('error: ', error);
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }

  @UseGuards(GqlJwtAuthGuard)
  @Mutation(() => Boolean)
  async logout(@CurrentUser() user: UserEntity): Promise<boolean> {
    await this.authService.logout(user.userid);
    return true;
  }

  @UseGuards(GqlJwtAuthGuard)
  @Query(() => UserEntity)
  async me(@CurrentUser() user: UserEntity): Promise<UserEntity> {
    const found = await this.userRepository.findOne({
      where: { userid: user.userid },
      relations: ['role'],
    });

    if (!found) {
      throw new BadRequestException('User not found');
    }

    return found;
  }
}
