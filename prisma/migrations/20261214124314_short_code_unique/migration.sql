/*
  Warnings:

  - You are about to alter the column `url` on the `ShortUrl` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(2048)`.
  - You are about to alter the column `shortCode` on the `ShortUrl` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - A unique constraint covering the columns `[shortCode]` on the table `ShortUrl` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "ShortUrl" ALTER COLUMN "url" SET DATA TYPE VARCHAR(2048),
ALTER COLUMN "shortCode" SET DATA TYPE VARCHAR(100),
ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE UNIQUE INDEX "ShortUrl_shortCode_key" ON "ShortUrl"("shortCode");
