import { PartialType } from '../../../utils/partial-type';
import { CreateUserDto } from '../create/create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {}
