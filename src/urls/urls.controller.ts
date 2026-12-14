import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { UrlsService } from './urls.service.js';
import { CreateUrlDto } from './dto/create-url.dto.js';
import { ShortCodeParams } from './dto/short-code-params.dto.js';

@Controller('shorten')
export class UrlsController {
  constructor(private readonly urlsService: UrlsService) {}

  @Post()
  create(@Body() createUrlDto: CreateUrlDto) {
    return this.urlsService.create(createUrlDto.url);
  }

  @Get(':shortCode')
  findOne(@Param() { shortCode }: ShortCodeParams) {
    return this.urlsService.findOne(shortCode);
  }

  @Get(':shortCode/stats')
  getStats(@Param() { shortCode }: ShortCodeParams) {
    return this.urlsService.getStats(shortCode);
  }

  @Put(':shortCode')
  updateOne(
    @Param() { shortCode }: ShortCodeParams,
    @Body() updateUrlDto: CreateUrlDto,
  ) {
    return this.urlsService.updateOne(shortCode, updateUrlDto);
  }

  @HttpCode(204)
  @Delete(':shortCode')
  deleteOne(@Param() { shortCode }: ShortCodeParams) {
    return this.urlsService.deleteOne(shortCode);
  }
}
