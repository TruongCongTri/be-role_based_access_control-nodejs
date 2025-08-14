// utils/transform-and-validate.ts
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

export async function transformAndValidate<T>(cls: new () => T, plain: object): Promise<T> {
  const instance = plainToInstance(cls, plain);
  const errors = await validate(instance, { whitelist: true, forbidNonWhitelisted: true });

  if (errors.length > 0) {
    throw new Error(
      JSON.stringify(errors.map(err => ({
        property: err.property,
        constraints: err.constraints
      })))
    );
  }

  return instance;
}
