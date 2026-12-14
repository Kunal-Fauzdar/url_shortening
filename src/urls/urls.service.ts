import { Injectable, NotFoundException } from '@nestjs/common';
import { RequestInput, ShortUrl } from './interfaces/shortUrl.js';
import { randomBytes } from 'crypto';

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
        const record = this.urls.find((u) => u.shortCode === code);
        if (!record) {
            throw new NotFoundException(`Short URL '${code}' not found`);
        }
        return record;
    }

    updateOne(code: string, updateUrlDto: RequestInput): ShortUrl {
        const index = this.urls.findIndex((url) => url.shortCode === code);
        if (index === -1) {
            throw new NotFoundException(`Short URL '${code}' not found`);
        }

        const updatedRecord: ShortUrl = {
            ...this.urls[index],
            ...updateUrlDto,
            updatedAt: new Date(),
        };
        this.urls[index] = updatedRecord;
        return updatedRecord;
    }

    
    deleteOne(code: string): void {
        const index = this.urls.findIndex((u) => u.shortCode === code);
        if (index === -1) {
            throw new NotFoundException(`Short URL '${code}' not found`);
        }
        this.urls.splice(index, 1);
    }

    private generateCode(): string {
        let code: string;
        do {
            code = randomBytes(6).toString('base64url'); // 8 random URL-safe chars
        } while (this.urls.some((u) => u.shortCode === code));
        return code;
    }
}
