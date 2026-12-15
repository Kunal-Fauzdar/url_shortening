import { Module } from '@nestjs/common';
import { UrlsController } from './urls.controller.js';
import { UrlsService } from './urls.service.js';
import { RedirectController } from './redirect.controller.js';
import { PrismaUrlsRepository } from './repositories/prisma-urls.repository.js';
import { UrlsRepository } from './repositories/urls.repository.js';

@Module({
  controllers: [UrlsController, RedirectController],
  providers: [
    UrlsService,
    {provide: UrlsRepository, useClass: PrismaUrlsRepository},
  ],
})
export class UrlsModule {}
