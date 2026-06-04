import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateTaskDto {
  /** タスク概要 */
  @IsString()
  @IsNotEmpty({ message: 'タスク概要は必須です' })
  title!: string;

  /** 担当者 */
  @IsString()
  @IsNotEmpty({ message: '担当者は必須です' })
  assignee!: string;

  /** 開始日 (ISO 8601) */
  @IsDateString({}, { message: '開始日が不正です' })
  startDate!: string;

  /** 終了日 / 締切 (ISO 8601) */
  @IsDateString({}, { message: '終了日が不正です' })
  endDate!: string;

  /** 進捗率 (0-100) */
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  progress?: number;
}
