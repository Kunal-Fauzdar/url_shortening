import { Controller, Get, Param, Redirect } from '@nestjs/common';
import { UrlsService } from './urls.service.js';

@Controller()
export class RedirectController {
    constructor(private readonly urlsService: UrlsService) {}

    // 302 (temporary), so browsers don't cache it: every visit is counted
    // and the target can still be changed with PUT /shorten/:shortCode.
    @Get(':shortCode')
    @Redirect()
    async redirect(@Param('shortCode') shortCode: string) {
        return { url: await this.urlsService.visit(shortCode) };
    }
}
