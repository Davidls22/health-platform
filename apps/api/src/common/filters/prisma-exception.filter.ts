import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { Prisma } from '../../generated/prisma/client';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaClientExceptionFilter implements ExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let error = 'PrismaError';
    let details: Record<string, unknown> = {};

    switch (exception.code) {
      case 'P2002': {
        status = HttpStatus.CONFLICT;
        error = 'Conflict';
        const target = (exception.meta?.target ?? []) as string[];
        message = `Unique constraint failed on: ${target.join(', ') || 'unknown'}`;
        details = { target };
        break;
      }

      case 'P2025': {
        status = HttpStatus.NOT_FOUND;
        error = 'Not Found';
        message = (exception.meta?.cause as string) || 'Record not found';
        break;
      }

      default: {
        details = {
          code: exception.code,
          meta: exception.meta,
        };
        break;
      }
    }

    res.status(status).json({
      statusCode: status,
      error,
      message,
      details,
      timestamp: new Date().toISOString(),
    });
  }
}
