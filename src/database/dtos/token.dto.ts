import { Expose, Type } from "class-transformer";
import { BaseDto } from "./base.dto";

export class TokenDto extends BaseDto<TokenDto> {
  @Expose()
  token!: string;

  // ✅ Centralized transformation logic
  static from(token: string): TokenDto {
    return TokenDto.fromEntity(token, (t) => ({
      token: t,
    }));
  }
}
