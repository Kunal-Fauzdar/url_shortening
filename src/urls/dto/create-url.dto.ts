import { IsNotEmpty, IsString, IsUrl, MaxLength } from 'class-validator';

export class CreateUrlDto {
  @IsString()
  @IsNotEmpty({ message: 'URL is required' })
  @IsUrl(
    { require_protocol: true, protocols: ['http', 'https'] },
    { message: 'Invalid URL format' },
  )
  @MaxLength(2048, { message: 'URL is too long' })
  url: string;
}
