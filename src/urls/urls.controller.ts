import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { UrlsService } from './urls.service.js';
import {type RequestInput } from './interfaces/shortUrl.js';

@Controller('shorten')
export class UrlsController {
    constructor(private readonly urlsService: UrlsService) {}

    @Post()
    async create(@Body() createUrlDto: RequestInput) {
        return this.urlsService.create(createUrlDto.url);
    }

    @Get(':shortCode')
    async findOne(@Param('shortCode') shortCode: string) {
        return this.urlsService.findOne(shortCode);
    }

    @Put(':shortCode')
    async updateOne(@Param('shortCode') shortCode: string , @Body() upadteUrlDto: RequestInput){
        return this.urlsService.updateOne(shortCode,upadteUrlDto);
    }

    @Delete(':shortCode')
    async deleteOne(@Param('shortCode') shortCode: string) {
        return this.urlsService.deleteOne(shortCode);
    }
}
