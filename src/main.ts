import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import type { Env } from './config/env.schema.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // strip properties that have no decorator in the DTO
      forbidNonWhitelisted: true, // ...and return 400 instead of silently stripping them
      transform: true, // turn the plain JSON body into a real CreateUrlDto instance
    }),
  );
  // Listen for shutdown signals (Ctrl+C, SIGTERM on deploy) so onModuleDestroy runs
  // and the database connections are closed cleanly.
  app.enableShutdownHooks();

  // <Env, true>: Env gives the types from the zod schema, and true says the values
  // were validated, so get() never returns undefined. PORT is a number here.
  const config = app.get<ConfigService<Env, true>>(ConfigService);
  await app.listen(config.get('PORT', { infer: true }));
}
await bootstrap();
