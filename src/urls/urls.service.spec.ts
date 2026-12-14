import { NotFoundException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { UrlsService } from './urls.service.js';

describe('UrlsService', () => {
  it('finds a URL by the short code returned from create', () => {
    const service = new UrlsService();
    const created = service.create('https://example.com');
    expect(service.findOne(created.shortCode)).toEqual(created);
  });

  it('throws NotFoundException for an unknown code', () => {
    expect(() => new UrlsService().findOne('nope')).toThrow(NotFoundException);
  });

  it('updates a URL by its short code', () => {
    const service = new UrlsService();
    const created = service.create('https://example.com');

    const updated = service.updateOne(created.shortCode, {
      url: 'https://updated.example.com',
    });

    expect(updated).toMatchObject({
      ...created,
      url: 'https://updated.example.com',
    });
    expect(updated.updatedAt.getTime()).toBeGreaterThanOrEqual(
      created.updatedAt.getTime(),
    );
    expect(service.findOne(created.shortCode)).toEqual(updated);
  });

  it('throws NotFoundException when updating an unknown code', () => {
    expect(() =>
      new UrlsService().updateOne('nope', { url: 'https://example.com' }),
    ).toThrow(NotFoundException);
  });
});
