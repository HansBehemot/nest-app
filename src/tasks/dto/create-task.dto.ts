import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty({ message: 'Tekst zadania nie może być pusty' })
  @MinLength(3, { message: 'Zadanie musi mieć minimum 3 znaki' })
  text: string;
}
