-- CreateTable
CREATE TABLE "Question" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "externalNumber" INTEGER,
    "statement" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "topic" TEXT NOT NULL,
    "topicOriginal" TEXT,
    "difficulty" TEXT NOT NULL,
    "difficultyOriginal" TEXT,
    "confidence" TEXT,
    "explanation" TEXT,
    "trap" TEXT,
    "examNotes" TEXT,
    "sources" TEXT,
    "rawCommentary" TEXT,
    "correctOptionId" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "QuestionOption" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "questionId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "explanation" TEXT,
    CONSTRAINT "QuestionOption_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ExamProfile" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "key" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "mode" TEXT NOT NULL,
    "questionCount" INTEGER,
    "durationMinutes" INTEGER,
    "passingScore" REAL,
    "categoryDistributionJson" JSONB,
    "difficultyDistributionJson" JSONB,
    "configurable" BOOLEAN NOT NULL DEFAULT true,
    "needsConfiguration" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ExamAttempt" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "profileId" TEXT,
    "mode" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'IN_PROGRESS',
    "startedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" DATETIME,
    "abandonedAt" DATETIME,
    "durationLimitMinutes" INTEGER,
    "passingScore" REAL,
    "questionCount" INTEGER NOT NULL,
    "categoryDistributionJson" JSONB,
    "difficultyDistributionJson" JSONB,
    "generatorReportJson" JSONB,
    "scoreCorrect" INTEGER,
    "scoreIncorrect" INTEGER,
    "scoreUnanswered" INTEGER,
    "scorePercent" REAL,
    "elapsedSeconds" INTEGER,
    CONSTRAINT "ExamAttempt_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "ExamProfile" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ExamAttemptQuestion" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "attemptId" TEXT NOT NULL,
    "questionId" TEXT,
    "order" INTEGER NOT NULL,
    "snapshotJson" JSONB NOT NULL,
    "correctOptionId" TEXT NOT NULL,
    "correctOptionLabel" TEXT NOT NULL,
    "markedForReview" BOOLEAN NOT NULL DEFAULT false,
    "answeredAt" DATETIME,
    "timeSpentSeconds" INTEGER,
    CONSTRAINT "ExamAttemptQuestion_attemptId_fkey" FOREIGN KEY ("attemptId") REFERENCES "ExamAttempt" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ExamAttemptQuestion_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ExamAnswer" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "attemptQuestionId" TEXT NOT NULL,
    "optionIdSnapshot" TEXT NOT NULL,
    "optionLabel" TEXT NOT NULL,
    "answeredAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ExamAnswer_attemptQuestionId_fkey" FOREIGN KEY ("attemptQuestionId") REFERENCES "ExamAttemptQuestion" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ImportLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "source" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "totalQuestions" INTEGER NOT NULL,
    "reportJson" JSONB NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "AppSetting" (
    "key" TEXT NOT NULL PRIMARY KEY,
    "valueJson" JSONB NOT NULL,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "Question_category_idx" ON "Question"("category");

-- CreateIndex
CREATE INDEX "Question_topic_idx" ON "Question"("topic");

-- CreateIndex
CREATE INDEX "Question_difficulty_idx" ON "Question"("difficulty");

-- CreateIndex
CREATE INDEX "Question_active_idx" ON "Question"("active");

-- CreateIndex
CREATE UNIQUE INDEX "Question_externalNumber_key" ON "Question"("externalNumber");

-- CreateIndex
CREATE INDEX "QuestionOption_questionId_idx" ON "QuestionOption"("questionId");

-- CreateIndex
CREATE UNIQUE INDEX "QuestionOption_questionId_label_key" ON "QuestionOption"("questionId", "label");

-- CreateIndex
CREATE UNIQUE INDEX "ExamProfile_key_key" ON "ExamProfile"("key");

-- CreateIndex
CREATE INDEX "ExamAttempt_status_idx" ON "ExamAttempt"("status");

-- CreateIndex
CREATE INDEX "ExamAttempt_startedAt_idx" ON "ExamAttempt"("startedAt");

-- CreateIndex
CREATE INDEX "ExamAttempt_mode_idx" ON "ExamAttempt"("mode");

-- CreateIndex
CREATE INDEX "ExamAttemptQuestion_attemptId_idx" ON "ExamAttemptQuestion"("attemptId");

-- CreateIndex
CREATE INDEX "ExamAttemptQuestion_questionId_idx" ON "ExamAttemptQuestion"("questionId");

-- CreateIndex
CREATE UNIQUE INDEX "ExamAttemptQuestion_attemptId_order_key" ON "ExamAttemptQuestion"("attemptId", "order");

-- CreateIndex
CREATE UNIQUE INDEX "ExamAnswer_attemptQuestionId_key" ON "ExamAnswer"("attemptQuestionId");
