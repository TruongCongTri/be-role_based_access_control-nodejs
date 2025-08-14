/**
 * Applies multiple decorators to a target property.
 */
export function applyDecorators(
  target: any,
  propertyKey: string | symbol,
  decorators: Array<PropertyDecorator>,
): void {
  decorators.forEach((decorator) => {
    decorator(target, propertyKey);
  });
}
