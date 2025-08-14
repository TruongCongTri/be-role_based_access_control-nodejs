// src/utils/response/success-response.ts
import { Response } from "express";
import { instanceToPlain } from "class-transformer";
import { PaginationMetaDto } from "../../database/dtos/pagination-meta.dto";

interface SuccessResponseMeta {
  success: true;
  message: string;
  pagination?: PaginationMetaDto;
}

interface SuccessResponseBody<T> {
  data?: T;
  meta: SuccessResponseMeta;
}

interface SuccessResponseOptions<T> {
  res: Response;
  statusCode?: number;
  message: string;
  data?: T;
  pagination?: PaginationMetaDto;
}

export const successResponse = <T>({
  res,
  statusCode = 200,
  message,
  data,
  pagination,
}: SuccessResponseOptions<T>): Response<SuccessResponseBody<T>> => {
  // const meta: SuccessResponseMeta = {
  //   success: true,
  //   message,
  //   ...(pagination ? { pagination: instanceToPlain(pagination) as PaginationMetaDto } : {}),
  // };

  // const responseBody: SuccessResponseBody<T> = {
  //   ...(data ? { data: instanceToPlain(data) as T } : {}),
  //   meta,
  // };

  // return res.status(statusCode).json(responseBody);

  const meta: SuccessResponseMeta = {
    success: true,
    message,
  };

  if (pagination) {
    meta.pagination = instanceToPlain(pagination) as PaginationMetaDto;
  }

  const body: SuccessResponseBody<T> = {
    meta,
  };

  if (data !== undefined) {
    body.data = instanceToPlain(data) as T;
  }

  return res.status(statusCode).json(body);
};
