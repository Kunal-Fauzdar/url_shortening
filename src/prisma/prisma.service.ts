import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import type { Env } from '../config/env.schema.js';

// The app's single PrismaClient, and so its single connection pool.
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(config: ConfigService<Env, true>) {
    // Prisma 7 talks to Postgres through a driver adapter (here: the `pg` driver).
    // DATABASE_URL is the POOLED Neon connection; migrations use DIRECT_URL instead.
    const adapter = new PrismaPg({
      connectionString: config.get('DATABASE_URL', { infer: true }),
    });
    super({ adapter });
  }

  // Runs at startup. With a driver adapter, $connect() alone doesn't open a connection
  // (the first query does), so run a trivial query: a wrong password or unreachable
  // host then fails the boot instead of the first user request.
  async onModuleInit() {
    await this.$connect();
    await this.$queryRaw`SELECT 1`;
  }

  // Runs at shutdown (needs app.enableShutdownHooks() in main.ts): closes the pool cleanly.
  async onModuleDestroy() {
    await this.$disconnect();
  }
}
