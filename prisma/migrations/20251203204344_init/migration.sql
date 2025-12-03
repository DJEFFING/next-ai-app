/*
  Warnings:

  - Added the required column `ton` to the `email_generates` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "email_generates" ADD COLUMN     "ton" TEXT NOT NULL;
