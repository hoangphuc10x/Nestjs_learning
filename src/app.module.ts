import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CacheModule } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-redis-store';
import { typeOrmConfig } from './config/database.config';
import redisConfig from './config/redis.config';
import { UserModule } from './domain/users/users.module';
import { AuthModule } from './domain/auth/auth.module';
import { TaskModule } from './domain/task/task.module';
import { ScheduleModule } from '@nestjs/schedule';
import { IpMiddleware } from './common/middleware/ip.middleware';
import { AuditLogModule } from './domain/auditLog/audit-log.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { DepartmentModule } from './domain/department/department.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [redisConfig],
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: () => ({
        ...typeOrmConfig(),
      }),
    }),

    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        store: await redisStore({
          host: config.get<string>('redis.host'),
          port: config.get<number>('redis.port'),
        }),
        ttl: config.get('redis.ttl'),
      }),
    }),

    ScheduleModule.forRoot(),
    UserModule,
    AuthModule,
    TaskModule,
    AuditLogModule,

    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      playground: true,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      context: ({ req, res }) => ({ req, res }),
      //custom error filter
      formatError: (error) => {
        return {
          message: error.message,
          path: error.path,
          locations: error.locations,
          extensions: {
            code: error.extensions?.code ?? 'INTERNAL_SERVER_ERROR',
            statusCode: error.extensions?.statusCode ?? 500,
          },
        };
      },
    }),

    DepartmentModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(IpMiddleware).forRoutes('*');
  }
}
