type DtoClass<E, D> = {
  new (partial: Partial<D>): D;
  fromEntity(entity: E, map?: (entity: E) => Partial<D>): D;
};

export abstract class BaseDto<T> {
  constructor(partial: Partial<T>) {
    Object.assign(this, partial);
  }

  static fromEntity<E, D>(
    this: new (partial: Partial<D>) => D,
    entity: E,
    map?: (entity: E) => Partial<D>
  ): D {
    return new this(map ? map(entity) : (entity as any));
  }

  static fromEntities<E, D>(
    this: DtoClass<E, D>,
    entities: E[],
    map?: (entity: E) => Partial<D>
  ): D[] {
    return entities.map((entity) => this.fromEntity(entity, map));
  }
}
