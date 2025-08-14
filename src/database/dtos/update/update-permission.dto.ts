import { PartialType } from '../../../utils/partial-type';
import { CreatePermissionDto } from '../create/create-permission.dto';

export class UpdatePermissionDto extends PartialType(CreatePermissionDto) {}
