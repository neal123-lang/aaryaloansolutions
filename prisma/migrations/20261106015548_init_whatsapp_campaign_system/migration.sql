-- CreateTable
CREATE TABLE `admins` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(150) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `passwordHash` VARCHAR(255) NOT NULL,
    `role` ENUM('SUPER_ADMIN', 'ADMIN') NOT NULL DEFAULT 'ADMIN',
    `status` ENUM('ACTIVE', 'DISABLED') NOT NULL DEFAULT 'ACTIVE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `admins_email_key`(`email`),
    INDEX `admins_role_status_idx`(`role`, `status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `contacts` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(150) NOT NULL,
    `phone` VARCHAR(20) NOT NULL,
    `email` VARCHAR(191) NULL,
    `loanSegment` ENUM('PERSONAL_LOAN', 'BUSINESS_LOAN', 'HOME_LOAN', 'OTHER') NOT NULL,
    `status` ENUM('ACTIVE', 'INACTIVE', 'BLOCKED') NOT NULL DEFAULT 'ACTIVE',
    `whatsappConsent` ENUM('OPTED_IN', 'OPTED_OUT', 'UNKNOWN') NOT NULL DEFAULT 'UNKNOWN',
    `consentSource` VARCHAR(255) NULL,
    `consentAt` DATETIME(3) NULL,
    `optedOutAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `contacts_phone_key`(`phone`),
    INDEX `contacts_loanSegment_status_idx`(`loanSegment`, `status`),
    INDEX `contacts_whatsappConsent_idx`(`whatsappConsent`),
    INDEX `contacts_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `whatsapp_templates` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `metaTemplateId` VARCHAR(191) NULL,
    `name` VARCHAR(191) NOT NULL,
    `language` VARCHAR(20) NOT NULL,
    `category` ENUM('MARKETING', 'UTILITY', 'AUTHENTICATION', 'UNKNOWN') NOT NULL DEFAULT 'MARKETING',
    `status` ENUM('APPROVED', 'PENDING', 'REJECTED', 'PAUSED', 'DISABLED', 'UNKNOWN') NOT NULL DEFAULT 'UNKNOWN',
    `headerType` VARCHAR(30) NULL,
    `headerText` TEXT NULL,
    `bodyText` TEXT NOT NULL,
    `footerText` TEXT NULL,
    `components` JSON NULL,
    `variableNames` JSON NULL,
    `lastSyncedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `whatsapp_templates_metaTemplateId_key`(`metaTemplateId`),
    UNIQUE INDEX `whatsapp_templates_name_key`(`name`),
    INDEX `whatsapp_templates_status_category_idx`(`status`, `category`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `campaigns` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `campaignName` VARCHAR(191) NOT NULL,
    `objective` ENUM('LEAD_GENERATION', 'PRODUCT_AWARENESS', 'FOLLOW_UP', 'CUSTOMER_ENGAGEMENT') NOT NULL,
    `audience` ENUM('PERSONAL_LOAN_PROSPECTS', 'BUSINESS_LOAN_PROSPECTS', 'HOME_LOAN_PROSPECTS', 'ALL_ELIGIBLE_CONTACTS') NOT NULL,
    `scheduleType` ENUM('IMMEDIATE', 'SCHEDULED') NOT NULL DEFAULT 'IMMEDIATE',
    `scheduledAt` DATETIME(3) NULL,
    `timezone` VARCHAR(60) NOT NULL DEFAULT 'Asia/Kolkata',
    `status` ENUM('DRAFT', 'SCHEDULED', 'QUEUING', 'RUNNING', 'PAUSED', 'COMPLETED', 'CANCELLED', 'FAILED') NOT NULL DEFAULT 'DRAFT',
    `templateId` INTEGER NOT NULL,
    `templateParams` JSON NULL,
    `createdById` INTEGER NOT NULL,
    `totalRecipients` INTEGER NOT NULL DEFAULT 0,
    `queuedCount` INTEGER NOT NULL DEFAULT 0,
    `sentCount` INTEGER NOT NULL DEFAULT 0,
    `deliveredCount` INTEGER NOT NULL DEFAULT 0,
    `readCount` INTEGER NOT NULL DEFAULT 0,
    `failedCount` INTEGER NOT NULL DEFAULT 0,
    `skippedCount` INTEGER NOT NULL DEFAULT 0,
    `startedAt` DATETIME(3) NULL,
    `completedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `campaigns_status_scheduledAt_idx`(`status`, `scheduledAt`),
    INDEX `campaigns_createdById_idx`(`createdById`),
    INDEX `campaigns_templateId_idx`(`templateId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `campaign_recipients` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `campaignId` INTEGER NOT NULL,
    `contactId` INTEGER NOT NULL,
    `phoneSnapshot` VARCHAR(20) NOT NULL,
    `nameSnapshot` VARCHAR(150) NOT NULL,
    `status` ENUM('PENDING', 'QUEUED', 'PROCESSING', 'SENT', 'DELIVERED', 'READ', 'FAILED', 'SKIPPED') NOT NULL DEFAULT 'PENDING',
    `whatsappMessageId` VARCHAR(191) NULL,
    `attempts` INTEGER NOT NULL DEFAULT 0,
    `errorCode` VARCHAR(100) NULL,
    `errorMessage` TEXT NULL,
    `queuedAt` DATETIME(3) NULL,
    `sentAt` DATETIME(3) NULL,
    `deliveredAt` DATETIME(3) NULL,
    `readAt` DATETIME(3) NULL,
    `failedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `campaign_recipients_whatsappMessageId_key`(`whatsappMessageId`),
    INDEX `campaign_recipients_campaignId_status_idx`(`campaignId`, `status`),
    INDEX `campaign_recipients_status_createdAt_idx`(`status`, `createdAt`),
    INDEX `campaign_recipients_phoneSnapshot_idx`(`phoneSnapshot`),
    UNIQUE INDEX `campaign_recipients_campaignId_contactId_key`(`campaignId`, `contactId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `webhook_events` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `eventKey` VARCHAR(191) NOT NULL,
    `eventType` VARCHAR(100) NOT NULL,
    `whatsappMessageId` VARCHAR(191) NULL,
    `payload` JSON NOT NULL,
    `processed` BOOLEAN NOT NULL DEFAULT false,
    `processedAt` DATETIME(3) NULL,
    `errorMessage` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `webhook_events_eventKey_key`(`eventKey`),
    INDEX `webhook_events_whatsappMessageId_idx`(`whatsappMessageId`),
    INDEX `webhook_events_processed_createdAt_idx`(`processed`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `campaigns` ADD CONSTRAINT `campaigns_templateId_fkey` FOREIGN KEY (`templateId`) REFERENCES `whatsapp_templates`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `campaigns` ADD CONSTRAINT `campaigns_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `admins`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `campaign_recipients` ADD CONSTRAINT `campaign_recipients_campaignId_fkey` FOREIGN KEY (`campaignId`) REFERENCES `campaigns`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `campaign_recipients` ADD CONSTRAINT `campaign_recipients_contactId_fkey` FOREIGN KEY (`contactId`) REFERENCES `contacts`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
