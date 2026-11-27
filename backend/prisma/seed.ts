import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';
import {
  findQuestionBankFilePath,
  getSubjectsDataDir,
  loadSupplementalQuestions,
  parseNganHangCauHoiTxt,
} from '../src/utils/bankParser';

const prisma = new PrismaClient();

async function seedSubject(
  code: string,
  name: string,
  description: string,
  icon: string,
  sortOrder: number,
  bankFilePath: string
) {
  console.log(`🌸 [Hello Kitty Quiz] Đang nạp môn: ${name} (${code})...`);

  // 1. Tạo hoặc cập nhật Subject
  let subject = await prisma.subject.findUnique({ where: { code } });
  if (!subject) {
    subject = await prisma.subject.create({
      data: {
        code,
        name,
        description,
        icon,
        sort_order: sortOrder,
        is_active: true,
      },
    });
  } else {
    subject = await prisma.subject.update({
      where: { code },
      data: { name, description, icon, sort_order: sortOrder, is_active: true },
    });
  }

  // 2. Đọc file câu hỏi
  if (!fs.existsSync(bankFilePath)) {
    console.warn(`⚠️ Không tìm thấy file câu hỏi cho môn ${code} tại: ${bankFilePath}`);
    return;
  }

  const rawText = fs.readFileSync(bankFilePath, 'utf-8');
  const report = parseNganHangCauHoiTxt(rawText);
  loadSupplementalQuestions(report, path.join(path.dirname(bankFilePath), 'questions.supplemental.json'));

  if (report.errors.length > 0) {
    console.warn(`⚠️ Cảnh báo một số bản ghi môn ${code}:`, report.errors);
  }

  // 3. Xóa các chapter cũ của môn này (giữ nguyên ExamAttempt snapshot)
  const existingChapters = await prisma.chapter.findMany({
    where: { subject_id: subject.id },
    select: { id: true },
  });
  const chapterIds = existingChapters.map((c) => c.id);

  if (chapterIds.length > 0) {
    await prisma.option.deleteMany({
      where: { question: { chapter_id: { in: chapterIds } } },
    });
    await prisma.question.deleteMany({
      where: { chapter_id: { in: chapterIds } },
    });
    await prisma.chapter.deleteMany({
      where: { id: { in: chapterIds } },
    });
  }

  // 4. Nạp câu hỏi mới
  for (const ch of report.chapters) {
    const createdChapter = await prisma.chapter.create({
      data: {
        subject_id: subject.id,
        name: ch.name,
        description: ch.description,
        sort_order: ch.sort_order,
        is_active: true,
        is_sample: false,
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
          is_sample: false,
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

    console.log(`   ✨ [${name} - ${createdChapter.name}]: ${ch.questions.length} câu hỏi.`);
  }

  console.log(`✅ Hoàn tất nạp môn [${name}]: ${report.chapters.length} chương, ${report.totalQuestions} câu hỏi.`);
}

async function main() {
  console.log('🎀 [Hello Kitty Quiz] Bắt đầu khởi tạo dữ liệu theo môn học...');

  // 1. Luôn nạp môn Dược lý mặc định
  const duocLyBank = findQuestionBankFilePath('duoc-ly');
  if (!duocLyBank) {
    throw new Error('Không tìm thấy file ngân hàng câu hỏi Dược lý!');
  }

  await seedSubject(
    'duoc-ly',
    'Dược lý',
    'Ngân hàng câu hỏi Dược lý học (9 chương): Đại cương, Thần kinh thực vật, Thần kinh trung ương, Tim mạch, Nội tiết, Tiêu hóa, Hô hấp - Vitamin, Miễn dịch, Thuốc điều trị nhiễm khuẩn.',
    '💊',
    1,
    duocLyBank
  );

  // 2. Quét thư mục data/subjects để tự động nạp các môn khác (nếu có)
  const subjectsDir = getSubjectsDataDir();
  if (subjectsDir && fs.existsSync(subjectsDir)) {
    const subDirs = fs.readdirSync(subjectsDir, { withFileTypes: true });
    for (const d of subDirs) {
      if (!d.isDirectory() || d.name.startsWith('_') || d.name === 'duoc-ly') continue;
      const folderPath = path.join(subjectsDir, d.name);
      const metaPath = path.join(folderPath, 'meta.json');
      const txtPath = path.join(folderPath, 'nganhangcauhoi.txt');

      let name = d.name;
      let code = d.name;
      let desc = `Ngân hàng câu hỏi môn ${d.name}`;
      let icon = '📚';
      let sortOrder = 10;

      if (fs.existsSync(metaPath)) {
        try {
          const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
          if (meta.code) code = meta.code;
          if (meta.name) name = meta.name;
          if (meta.description) desc = meta.description;
          if (meta.icon) icon = meta.icon;
          if (meta.sort_order) sortOrder = meta.sort_order;
        } catch {
          // ignore error
        }
      }

      if (fs.existsSync(txtPath)) {
        await seedSubject(code, name, desc, icon, sortOrder, txtPath);
      }
    }
  }

  console.log('🎉 Hoàn tất nạp toàn bộ môn học vào SQLite Database!');
}

main()
  .catch((e) => {
    console.error('❌ Lỗi khi seed database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
