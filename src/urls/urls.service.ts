import { Injectable, NotFoundException } from '@nestjs/common';
import { ShortUrl } from './entities/short-url.entity.js';
import { randomBytes } from 'crypto';
import { CreateUrlDto } from './dto/create-url.dto.js';

export interface UrlStats {
  shortCode: string;
  url: string;
  accessCount: number;
  createdAt: Date;
}

@Injectable()
export class UrlsService {
  private urls: ShortUrl[] = [];
  private idCounter = 1;

  create(url: string): ShortUrl {
    const now = new Date();
    const newUrl: ShortUrl = {
      id: String(this.idCounter++),
      url: url,
      shortCode: this.generateCode(),
      createdAt: now,
      updatedAt: now,
      accessCount: 0,
    };
    this.urls.push(newUrl);
    return newUrl;
  }

  findOne(code: string): ShortUrl {
    return this.urls[this.findIndexOrThrow(code)];
  }

  // Resolves a short code to its target URL and counts the visit.
  visit(code: string): string {
    const record = this.findOne(code);
    record.accessCount++;
    return record.url;
  }

  getStats(code: string): UrlStats {
    const { shortCode, url, accessCount, createdAt } = this.findOne(code);
    return { shortCode, url, accessCount, createdAt };
  }

  updateOne(code: string, updateUrlDto: CreateUrlDto): ShortUrl {
    const index = this.findIndexOrThrow(code);
    const updatedRecord: ShortUrl = {
      ...this.urls[index],
      url: updateUrlDto.url, // only the fields a client may change
      updatedAt: new Date(),
    };
    this.urls[index] = updatedRecord;
    return updatedRecord;
  }

  deleteOne(code: string): void {
    this.urls.splice(this.findIndexOrThrow(code), 1);
  }

  // The single place that decides what "not found" means.
  private findIndexOrThrow(code: string): number {
    const index = this.urls.findIndex((u) => u.shortCode === code);
    if (index === -1) {
      throw new NotFoundException(`Short URL '${code}' not found`);
    }
    return index;
  }

  private generateCode(): string {
    let code: string;
    do {
      code = randomBytes(6).toString('base64url'); // 8 random URL-safe chars
    } while (this.urls.some((u) => u.shortCode === code));
    return code;
  }
}
