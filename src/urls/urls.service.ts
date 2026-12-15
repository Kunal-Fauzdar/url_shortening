import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { ShortUrl } from './entities/short-url.entity.js';
import { randomBytes } from 'crypto';
import { CreateUrlDto } from './dto/create-url.dto.js';
import {
  ShortCodeTakenError,
  ShortUrlNotFoundException,
  UrlsRepository,
} from './repositories/urls.repository.js';

export interface UrlStats {
  shortCode: string;
  url: string;
  accessCount: number;
  createdAt: Date;
}

@Injectable()
export class UrlsService {

  constructor(private readonly urlsRepository: UrlsRepository) {}
  private static readonly MAX_CODE_ATTEMPTS = 5;

  async create(url: string): Promise<ShortUrl> {
    for (let i = 0; i < UrlsService.MAX_CODE_ATTEMPTS; i++) {
      const shortCode = this.generateCode();
      try {
        return await this.urlsRepository.create({
          url,
          shortCode,
        });
      } catch (error) {
        if (error instanceof ShortCodeTakenError) {
          continue; // collision: try again with a new code
        }
        throw error; // anything else (e.g. DB down) is not retried
      }
    }
    throw new ServiceUnavailableException(
      'Failed to generate a unique short code',
    );
  }

  async findOne(code: string): Promise<ShortUrl> {
    const url = await this.urlsRepository.findByCode(code);
    if (!url) {
      throw new ShortUrlNotFoundException(code);
    }
    return url;
  }

  // Resolves a short code to its target URL and counts the visit.
  async visit(code: string): Promise<string> {
    const record = await this.urlsRepository.incrementAccessCount(code);
    if (!record) {
      throw new ShortUrlNotFoundException(code);
    }
    return record.url;
  }

  async getStats(code: string): Promise<UrlStats> {
    const { shortCode, url, accessCount, createdAt } = await this.findOne(code);
    return { shortCode, url, accessCount, createdAt };
  }

  async updateOne(code: string, updateUrlDto: CreateUrlDto): Promise<ShortUrl> {
    const updatedRecord = await this.urlsRepository.updateUrl(code, updateUrlDto.url);
    if (!updatedRecord) {
      throw new ShortUrlNotFoundException(code);
    }
    return updatedRecord;
  }

  async deleteOne(code: string): Promise<void> {
    const isDeleted = await this.urlsRepository.delete(code);
    if (!isDeleted) {
      throw new ShortUrlNotFoundException(code);
    }
  }


  // 6 random bytes = 8 URL-safe chars. Uniqueness is enforced by the
  // database's UNIQUE index, not checked here.
  private generateCode(): string {
    return randomBytes(6).toString('base64url');
  }
}
