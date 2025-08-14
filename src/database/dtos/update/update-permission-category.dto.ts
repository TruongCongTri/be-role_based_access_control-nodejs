import { PartialType } from '../../../utils/partial-type';
import { CreatePermissionCategoryDto } from '../create/create-permission-category.dto';

export class UpdatePermissionCategoryDto extends PartialType(CreatePermissionCategoryDto) {}
