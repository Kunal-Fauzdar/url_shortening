import { Injectable } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import type { ShortUrl } from '../entities/short-url.entity.js';
import { ShortCodeTakenError, UrlsRepository } from './urls.repository.js';

@Injectable()
export class PrismaUrlsRepository extends UrlsRepository {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async create(data: { url: string; shortCode: string }): Promise<ShortUrl> {
    try {
      return await this.prisma.shortUrl.create({ data });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ShortCodeTakenError(data.shortCode);
      }
      throw error;
    }
  }

  findByCode(shortCode: string): Promise<ShortUrl | null> {
    return this.prisma.shortUrl.findUnique({ where: { shortCode } });
  }

  async updateUrl(shortCode: string, url: string): Promise<ShortUrl | null> {
    try {
      return await this.prisma.shortUrl.update({
        where: { shortCode },
        data: { url },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        return null; // Short code not found
      }
      throw error;
    }
  }

  async delete(shortCode: string): Promise<boolean> {
    try {
      await this.prisma.shortUrl.delete({ where: { shortCode } });
      return true;
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        return false; // Short code not found
      }
      throw error;
    }
  }

  async incrementAccessCount(shortCode: string): Promise<ShortUrl | null> {
    try {
      return await this.prisma.shortUrl.update({
        where: { shortCode },
        data: { accessCount: { increment: 1 } },
      });

    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        return null; // Short code not found
      }
      throw error;
    }
  }
}

