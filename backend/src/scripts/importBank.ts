import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';
import { loadSupplementalQuestions, parseNganHangCauHoiTxt } from '../utils/bankParser';

const prisma = new PrismaClient();

interface JsonQuestionInput {
  chapter_name: string;
  chapter_description?: string;
  content: string;
  question_type: string;
  explanation?: string;
  source_ref?: string;
  options: {
    label: string;
    content: string;
    is_correct: boolean;
  }[];
}

function parseCliArgs() {
  const args = process.argv.slice(2);
  const options: Record<string, string> = {};

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg.startsWith('--')) {
      const key = arg.replace(/^--/, '');
      const next = args[i + 1];
      if (next && !next.startsWith('--')) {
        options[key] = next;
        i++;
      } else {
        options[key] = 'true';
      }
    } else if (!options.file) {
      options.file = arg;
    }
  }

  return options;
}

async function importSubjectFile() {
  const options = parseCliArgs();
  const filePath = options.file || options.path;

  if (!filePath) {
    console.log(`
🎀 [Hello Kitty Quiz] CÔNG CỤ NHẬP MÔN HỌC MỚI VÀO HỆ THỐNG:
-------------------------------------------------------------
Cách dùng:
  npm run import:subject -- --file <duong-dan-file> --code <ma-mon> --name <ten-mon> [--icon <emoji>] [--desc <mo-ta>]

Ví dụ nhập môn Hóa Dược từ file .txt:
  npm run import:subject -- --file "data/subjects/hoa-duoc/nganhangcauhoi.txt" --code "hoa-duoc" --name "Hóa Dược" --icon "🧪"

Ví dụ nhập môn Giải Phẫu từ file .json:
  npm run import:subject -- --file "data/subjects/giai-phau/cauhoi.json" --code "giai-phau" --name "Giải Phẫu" --icon "🫀"
    `);
    process.exit(0);
  }

  const resolved = path.resolve(process.cwd(), filePath);
  if (!fs.existsSync(resolved)) {
    console.error(`❌ Không tìm thấy file: ${resolved}`);
    process.exit(1);
  }

  const code = (options.code || path.basename(filePath, path.extname(filePath))).toLowerCase().replace(/[^a-z0-9_-]/g, '-');
  const name = options.name || code.toUpperCase();
  const icon = options.icon || '📚';
  const desc = options.desc || `Ngân hàng câu hỏi môn ${name}`;

  // 1. Tạo hoặc lấy Subject
  let subject = await prisma.subject.findUnique({ where: { code } });
  if (!subject) {
    const sCount = await prisma.subject.count();
    subject = await prisma.subject.create({
      data: {
        code,
        name,
        description: desc,
        icon,
        sort_order: sCount + 1,
        is_active: true,
      },
    });
    console.log(`✨ Đã tạo môn học mới: [${name}] (Mã: ${code}) ${icon}`);
  } else {
    console.log(`📌 Nạp dữ liệu vào môn học đã có: [${subject.name}] (Mã: ${subject.code})`);
  }

  const ext = path.extname(resolved).toLowerCase();

  // 2. Nhập từ file JSON
  if (ext === '.json') {
    const raw = fs.readFileSync(resolved, 'utf-8');
    const items: JsonQuestionInput[] = JSON.parse(raw);
    let imported = 0;

    for (const item of items) {
      let chapter = await prisma.chapter.findFirst({
        where: { subject_id: subject.id, name: item.chapter_name },
      });
      if (!chapter) {
        const cCount = await prisma.chapter.count({ where: { subject_id: subject.id } });
        chapter = await prisma.chapter.create({
          data: {
            subject_id: subject.id,
            name: item.chapter_name,
            description: item.chapter_description || '',
            sort_order: cCount + 1,
            is_active: true,
          },
        });
      }

      const qCount = await prisma.question.count({ where: { chapter_id: chapter.id } });
      await prisma.question.create({
        data: {
          chapter_id: chapter.id,
          content: item.content.trim(),
          question_type: item.question_type || 'recognition',
          explanation: item.explanation || '',
          source_ref: item.source_ref || '',
          is_active: true,
          sort_order: qCount + 1,
          options: {
            create: item.options.map((o) => ({
              label: o.label.toUpperCase(),
              content: o.content.trim(),
              is_correct: Boolean(o.is_correct),
            })),
          },
        },
      });
      imported++;
    }

    console.log(`🎉 Thành công nhập ${imported} câu hỏi JSON vào môn [${name}]!`);
    return;
  }

  // 3. Nhập từ file TXT
  const rawText = fs.readFileSync(resolved, 'utf-8');
  const report = parseNganHangCauHoiTxt(rawText);
  loadSupplementalQuestions(report, path.join(path.dirname(resolved), 'questions.supplemental.json'));

  if (report.errors.length > 0) {
    console.warn('⚠️ Cảnh báo một số bản ghi:', report.errors);
  }

  const baseSort = await prisma.chapter.count({ where: { subject_id: subject.id } });
  for (let i = 0; i < report.chapters.length; i++) {
    const ch = report.chapters[i];
    const createdChapter = await prisma.chapter.create({
      data: {
        subject_id: subject.id,
        name: ch.name,
        description: ch.description,
        sort_order: baseSort + i + 1,
        is_active: true,
      },
    });

    for (const q of ch.questions) {
      await prisma.question.create({
        data: {
          chapter_id: createdChapter.id,
          content: q.content,
          question_type: q.question_type,
          explanation: q.explanation,
          source_ref: q.source_ref,
          is_active: true,
          sort_order: q.sort_order,
          options: {
            create: q.options.map((opt) => ({
              label: opt.label,
              content: opt.content,
              is_correct: opt.is_correct,
            })),
          },
        },
      });
    }

    console.log(`   🌸 [${name} - ${createdChapter.name}]: ${ch.questions.length} câu hỏi.`);
  }

  console.log(`🎉 Hoàn tất nạp môn [${name}]: ${report.chapters.length} chương, ${report.totalQuestions} câu hỏi.`);
}

importSubjectFile()
  .catch((e) => {
    console.error('❌ Lỗi khi nhập môn học:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
