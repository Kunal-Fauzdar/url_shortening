import { Matches } from 'class-validator';
import { SHORT_CODE_PATTERN } from '../utils/helper.js';

// Codes are 6 random bytes in base64url: always 8 characters of A-Z a-z 0-9 _ -

export class ShortCodeParams {
  @Matches(SHORT_CODE_PATTERN, { message: 'Invalid short code format' })
  shortCode: string;
}
