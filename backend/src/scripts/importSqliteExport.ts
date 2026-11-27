import { Prisma, PrismaClient } from '@prisma/client';
import fs from 'fs';

type SqliteExport = {
  Subject: Prisma.SubjectCreateManyInput[];
  Chapter: Prisma.ChapterCreateManyInput[];
  Question: Prisma.QuestionCreateManyInput[];
  Option: Prisma.OptionCreateManyInput[];
  ExamAttempt: Prisma.ExamAttemptCreateManyInput[];
  AttemptAnswer: Prisma.AttemptAnswerCreateManyInput[];
};

const prisma = new PrismaClient();

function parseDate(value: Date | string | undefined, field: string): Date | undefined;
function parseDate(
  value: Date | string | null | undefined,
  field: string
): Date | null | undefined;
function parseDate(
  value: Date | string | null | undefined,
  field: string
): Date | null | undefined {
  if (value === undefined) return undefined;
  if (value === null) return null;
  const parsed = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`Invalid date in SQLite export field "${field}".`);
  }
  return parsed;
}

function validateExport(data: SqliteExport): SqliteExport {
  for (const table of [
    'Subject',
    'Chapter',
    'Question',
    'Option',
    'ExamAttempt',
    'AttemptAnswer',
  ] as const) {
    if (!Array.isArray(data[table])) {
      throw new Error(`SQLite export is missing the "${table}" table.`);
    }
  }

  return {
    ...data,
    Subject: data.Subject.map((row) => ({
      ...row,
      created_at: parseDate(row.created_at, 'Subject.created_at'),
    })),
    Chapter: data.Chapter.map((row) => ({
      ...row,
      created_at: parseDate(row.created_at, 'Chapter.created_at'),
    })),
    Question: data.Question.map((row) => ({
      ...row,
      created_at: parseDate(row.created_at, 'Question.created_at'),
      updated_at: parseDate(row.updated_at, 'Question.updated_at'),
    })),
    ExamAttempt: data.ExamAttempt.map((row) => ({
      ...row,
      started_at: parseDate(row.started_at, 'ExamAttempt.started_at'),
      completed_at: parseDate(row.completed_at, 'ExamAttempt.completed_at'),
    })),
  };
}

async function main() {
  const exportPath = process.argv[2];
  if (!exportPath) {
    throw new Error(
      'Usage: npm run db:import-sqlite-export -- <path-to-sqlite-export.json>'
    );
  }

  const data = validateExport(
    JSON.parse(fs.readFileSync(exportPath, 'utf-8')) as SqliteExport
  );
  const expectedCounts = {
    Subject: data.Subject.length,
    Chapter: data.Chapter.length,
    Question: data.Question.length,
    Option: data.Option.length,
    ExamAttempt: data.ExamAttempt.length,
    AttemptAnswer: data.AttemptAnswer.length,
  };

  const currentCounts = await Promise.all([
    prisma.subject.count(),
    prisma.chapter.count(),
    prisma.question.count(),
    prisma.option.count(),
    prisma.examAttempt.count(),
    prisma.attemptAnswer.count(),
  ]);
  if (currentCounts.some((count) => count !== 0)) {
    throw new Error('Target PostgreSQL database is not empty; refusing to import.');
  }

  await prisma.$transaction(
    async (tx) => {
      const results = [
        await tx.subject.createMany({ data: data.Subject }),
        await tx.chapter.createMany({ data: data.Chapter }),
        await tx.question.createMany({ data: data.Question }),
        await tx.option.createMany({ data: data.Option }),
        await tx.examAttempt.createMany({ data: data.ExamAttempt }),
        await tx.attemptAnswer.createMany({ data: data.AttemptAnswer }),
      ];

      const insertedCounts = {
        Subject: results[0].count,
        Chapter: results[1].count,
        Question: results[2].count,
        Option: results[3].count,
        ExamAttempt: results[4].count,
        AttemptAnswer: results[5].count,
      };
      for (const table of Object.keys(expectedCounts) as Array<keyof typeof expectedCounts>) {
        if (insertedCounts[table] !== expectedCounts[table]) {
          throw new Error(`Imported row count mismatch for "${table}".`);
        }
      }

      for (const table of ['Subject', 'Chapter', 'Question', 'Option', 'AttemptAnswer']) {
        await tx.$queryRawUnsafe(
          `SELECT setval(pg_get_serial_sequence('"${table}"', 'id'), COALESCE(MAX("id"), 1), MAX("id") IS NOT NULL) FROM "${table}"`
        );
      }
    },
    { maxWait: 10_000, timeout: 120_000 }
  );

  console.log('SQLite data imported successfully:', expectedCounts);
}

main()
  .catch((error) => {
    console.error('SQLite data import failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
