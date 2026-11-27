-- CreateTable
CREATE TABLE "Subject" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "icon" TEXT DEFAULT '💊',
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Chapter" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "subject_id" INTEGER DEFAULT 1,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "is_sample" BOOLEAN NOT NULL DEFAULT false,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Chapter_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "Subject" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Chapter" ("created_at", "description", "id", "is_active", "is_sample", "name", "sort_order") SELECT "created_at", "description", "id", "is_active", "is_sample", "name", "sort_order" FROM "Chapter";
DROP TABLE "Chapter";
ALTER TABLE "new_Chapter" RENAME TO "Chapter";
CREATE INDEX "Chapter_subject_id_is_active_idx" ON "Chapter"("subject_id", "is_active");
CREATE TABLE "new_ExamAttempt" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "anonymous_session_id" TEXT NOT NULL,
    "subject_id" INTEGER,
    "exam_mode" TEXT NOT NULL,
    "chapter_id" INTEGER,
    "title" TEXT NOT NULL,
    "total_questions" INTEGER NOT NULL,
    "correct_count" INTEGER NOT NULL DEFAULT 0,
    "incorrect_count" INTEGER NOT NULL DEFAULT 0,
    "unanswered_count" INTEGER NOT NULL DEFAULT 0,
    "score" REAL NOT NULL DEFAULT 0,
    "accuracy_percent" REAL NOT NULL DEFAULT 0,
    "started_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completed_at" DATETIME,
    "duration_seconds" INTEGER NOT NULL DEFAULT 0,
    "settings_snapshot" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'in_progress',
    CONSTRAINT "ExamAttempt_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "Subject" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "ExamAttempt_chapter_id_fkey" FOREIGN KEY ("chapter_id") REFERENCES "Chapter" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_ExamAttempt" ("accuracy_percent", "anonymous_session_id", "chapter_id", "completed_at", "correct_count", "duration_seconds", "exam_mode", "id", "incorrect_count", "score", "settings_snapshot", "started_at", "status", "title", "total_questions", "unanswered_count") SELECT "accuracy_percent", "anonymous_session_id", "chapter_id", "completed_at", "correct_count", "duration_seconds", "exam_mode", "id", "incorrect_count", "score", "settings_snapshot", "started_at", "status", "title", "total_questions", "unanswered_count" FROM "ExamAttempt";
DROP TABLE "ExamAttempt";
ALTER TABLE "new_ExamAttempt" RENAME TO "ExamAttempt";
CREATE INDEX "ExamAttempt_anonymous_session_id_status_completed_at_idx" ON "ExamAttempt"("anonymous_session_id", "status", "completed_at");
CREATE INDEX "ExamAttempt_subject_id_idx" ON "ExamAttempt"("subject_id");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "Subject_code_key" ON "Subject"("code");
