import { PartialType } from '@nestjs/mapped-types';
import { IsArray, IsOptional } from 'class-validator';
import { CreateTaskDto } from './create-task.dto';
import { Subtask, TaskComment } from '../entities/task.entity';

export class UpdateTaskDto extends PartialType(CreateTaskDto) {
  // Whole-array replacement, kept intentionally simple (see entity note on
  // why these are JSON blobs rather than normalized child tables).
  @IsArray()
  @IsOptional()
  subtasks?: Subtask[];

  @IsArray()
  @IsOptional()
  comments?: TaskComment[];
}
