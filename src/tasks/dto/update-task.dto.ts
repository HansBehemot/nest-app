import { IsBoolean } from 'class-validator';

export class UpdateTaskDto {
  @IsBoolean({ message: 'done musi być wartością true lub false' })
  done: boolean;
}
