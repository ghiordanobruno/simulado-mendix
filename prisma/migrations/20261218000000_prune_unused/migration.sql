-- Remove structures that were written but never read by the application.
DROP TABLE IF EXISTS "ImportLog";
DROP TABLE IF EXISTS "AppSetting";
ALTER TABLE "Question" DROP COLUMN "rawCommentary";
