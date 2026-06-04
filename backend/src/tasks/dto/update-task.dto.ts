import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskDto } from './create-task.dto';

/** 全フィールドを任意にした更新用 DTO */
export class UpdateTaskDto extends PartialType(CreateTaskDto) {}
