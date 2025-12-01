import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';

export class LoginAuthDto {
  @IsEmail()
  @MaxLength(255)
  email: string;

  @IsString()
  @MinLength(8)
  @MaxLength(100)
  password: string;
}
