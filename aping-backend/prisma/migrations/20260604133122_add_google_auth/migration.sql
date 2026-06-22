-- AlterTable
ALTER TABLE `user` ADD COLUMN `provider` VARCHAR(191) NOT NULL DEFAULT 'local',
    MODIFY `password` VARCHAR(191) NULL;
