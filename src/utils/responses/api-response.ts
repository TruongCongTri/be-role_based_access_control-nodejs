import { Response } from 'express';
import { instanceToPlain } from 'class-transformer';
import { PaginationMetaDto } from '../../database/dtos/pagination-meta.dto';

interface SuccessResponseMeta {
  success: true;
  message: string;
  pagination?: PaginationMetaDto;
}

interface SuccessResponseBody<T> {
  data?: T;
  meta: SuccessResponseMeta;
}

interface ErrorResponseMeta {
  success: false;
  message: string;
  error_code?: string | number;
  errors?: any;
}

interface ErrorResponseBody {
  meta: ErrorResponseMeta;
}

export class ApiResponse {
  static success<T>(
    res: Response,
    message: string,
    data?: T,
    pagination?: PaginationMetaDto,
    statusCode: number = 200
  ): Response<SuccessResponseBody<T>> {
    const meta: SuccessResponseMeta = {
      success: true,
      message,
      ...(pagination ? { pagination: instanceToPlain(pagination) as PaginationMetaDto } : {}),
    };

    const responseBody: SuccessResponseBody<T> = {
      ...(data ? { data: instanceToPlain(data) as T } : {}),
      meta,
    };

    return res.status(statusCode).json(responseBody);
  }

  static error(
    res: Response,
    message: string,
    statusCode: number = 400,
    error_code?: string | number,
    errors?: any
  ): Response<ErrorResponseBody> {
    const meta: ErrorResponseMeta = {
      success: false,
      message,
      ...(error_code !== undefined ? { error_code } : {}),
      ...(errors !== undefined ? { errors } : {}),
    };

    return res.status(statusCode).json({ meta });
  }
}
