import { IsNotEmpty, IsString, IsUrl } from "class-validator";

export class CreateUrlDto {
    @IsString()
    @IsNotEmpty({ message: 'URL is required' })
    @IsUrl(
        {require_protocol : true , protocols: ['http', 'https']}, 
        { message: 'Invalid URL format' }
    )
    url: string;
}