import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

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
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
