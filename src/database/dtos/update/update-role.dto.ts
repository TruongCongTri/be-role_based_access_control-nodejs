import { PartialType } from '../../../utils/partial-type';
import { CreateRoleDto } from '../create/create-role.dto';

export class UpdateRoleDto extends PartialType(CreateRoleDto) {}
