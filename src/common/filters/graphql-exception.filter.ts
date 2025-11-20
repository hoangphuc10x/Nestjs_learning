// import { Catch, HttpException } from '@nestjs/common';
// import { GqlExceptionFilter } from '@nestjs/graphql';
// import { ApolloError } from 'apollo-server-errors';

// @Catch()
// export class GraphQLExceptionFilter implements GqlExceptionFilter {
//   catch(exception: any) {
//     // Nếu là HttpException (Nest)
//     if (exception instanceof HttpException) {
//       const response = exception.getResponse();
//       // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
//       const message = (response as any)?.message || exception.message || 'Unexpected error';

//       const status = exception.getStatus();

//       // eslint-disable-next-line @typescript-eslint/no-unsafe-return
//       return new ApolloError(message, String(status), {
//         statusCode: status,
//       });
//     }

//     // Các lỗi khác (TypeORM, unknown...)
//     // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access
//     return new ApolloError(exception.message || 'Internal Server Error', '500', {
//       // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
//       originalError: exception,
//     });
//   }
// }

import { Catch, HttpException, HttpStatus } from '@nestjs/common';
import { GqlExceptionFilter } from '@nestjs/graphql';
import { GraphQLError } from 'graphql';
import { ErrorCode } from '../enums/error-code.enum';

@Catch()
export class GraphQLExceptionFilter implements GqlExceptionFilter {
  catch(exception: any) {
    // HttpException
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const response = exception.getResponse() as any;

      const message = response?.message || exception.message || 'Unexpected error';

      return new GraphQLError(message, {
        extensions: {
          statusCode: status,
          code: this.mapStatusToErrorCode(status),
        },
      });
    }

    // Unknown error (database, logic errors…)
    return new GraphQLError(exception?.message || 'Internal server error', {
      extensions: {
        statusCode: 500,
        code: ErrorCode.INTERNAL_SERVER_ERROR,
      },
    });
  }

  private mapStatusToErrorCode(status: number) {
    switch (status) {
      case HttpStatus.BAD_REQUEST:
        return ErrorCode.BAD_REQUEST;
      case HttpStatus.UNAUTHORIZED:
        return ErrorCode.UNAUTHORIZED;
      case HttpStatus.FORBIDDEN:
        return ErrorCode.FORBIDDEN;
      case HttpStatus.NOT_FOUND:
        return ErrorCode.NOT_FOUND;
      default:
        return ErrorCode.INTERNAL_SERVER_ERROR;
    }
  }
}
