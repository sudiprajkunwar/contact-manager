import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';
import { MongoServerError } from 'mongodb';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const body = exception.getResponse();
      const detail =
        typeof body === 'string'
          ? body
          : ((body as { message?: string | string[] }).message ?? 'Error');

      response.status(status).json({ detail });
      return;
    }

    if (this.isMongoDuplicateKeyError(exception)) {
      response
        .status(HttpStatus.CONFLICT)
        .json({ detail: 'A record with the same unique field already exists' });
      return;
    }

    this.logger.error(exception instanceof Error ? exception.stack : exception);
    response
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json({ detail: 'Internal server error' });
  }

  private isMongoDuplicateKeyError(
    exception: unknown,
  ): exception is MongoServerError {
    return (
      exception instanceof Error &&
      (exception as MongoServerError).code === 11000
    );
  }
}
