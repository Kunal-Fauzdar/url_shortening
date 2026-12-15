import { NotFoundException } from '@nestjs/common';
import type { ShortUrl } from '../entities/short-url.entity.js';

export class ShortCodeTakenError extends Error {
  constructor(shortCode: string) {
    super(`Short code '${shortCode}' is already in use`);
    this.name = 'ShortCodeTakenError';
  }
}

export class ShortUrlNotFoundException extends NotFoundException {
  constructor(shortCode: string) {
    super(`Short code '${shortCode}' is not found`);
    this.name = 'ShortUrlNotFoundException';
  }
}

export abstract class UrlsRepository {
  abstract create(data: { url: string; shortCode: string }): Promise<ShortUrl>;
  abstract findByCode(shortCode: string): Promise<ShortUrl | null>;
  abstract updateUrl(shortCode: string, url: string): Promise<ShortUrl | null>;
  abstract incrementAccessCount(shortCode: string): Promise<ShortUrl | null>;
  abstract delete(shortCode: string): Promise<boolean>;
}
