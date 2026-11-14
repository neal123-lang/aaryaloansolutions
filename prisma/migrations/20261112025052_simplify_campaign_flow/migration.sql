/*
  Warnings:

  - You are about to drop the column `deliveredAt` on the `campaign_recipients` table. All the data in the column will be lost.
  - You are about to drop the column `readAt` on the `campaign_recipients` table. All the data in the column will be lost.
  - You are about to alter the column `status` on the `campaign_recipients` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(8))` to `Enum(EnumId(11))`.
  - You are about to drop the column `audience` on the `campaigns` table. All the data in the column will be lost.
  - You are about to drop the column `deliveredCount` on the `campaigns` table. All the data in the column will be lost.
  - You are about to drop the column `readCount` on the `campaigns` table. All the data in the column will be lost.
  - You are about to drop the `webhook_events` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[name,language]` on the table `whatsapp_templates` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX `whatsapp_templates_name_key` ON `whatsapp_templates`;

-- AlterTable
ALTER TABLE `campaign_recipients` DROP COLUMN `deliveredAt`,
    DROP COLUMN `readAt`,
    MODIFY `status` ENUM('QUEUED', 'PROCESSING', 'SENT', 'FAILED', 'SKIPPED') NOT NULL DEFAULT 'QUEUED';

-- AlterTable
ALTER TABLE `campaigns` DROP COLUMN `audience`,
    DROP COLUMN `deliveredCount`,
    DROP COLUMN `readCount`,
    ADD COLUMN `audienceSegment` ENUM('PERSONAL_LOAN', 'HOME_LOAN', 'BUSINESS_LOAN', 'LOAN_AGAINST_PROPERTY', 'CAR_LOAN', 'EDUCATION_LOAN', 'OTHER') NULL;

-- AlterTable
ALTER TABLE `contacts` MODIFY `loanSegment` ENUM('PERSONAL_LOAN', 'HOME_LOAN', 'BUSINESS_LOAN', 'LOAN_AGAINST_PROPERTY', 'CAR_LOAN', 'EDUCATION_LOAN', 'OTHER') NOT NULL;

-- DropTable
DROP TABLE `webhook_events`;

-- CreateIndex
CREATE UNIQUE INDEX `whatsapp_templates_name_language_key` ON `whatsapp_templates`(`name`, `language`);
