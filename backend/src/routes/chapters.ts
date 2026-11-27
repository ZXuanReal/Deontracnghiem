import { Router } from 'express';
import { prisma } from '../prisma';

const router = Router();

// GET /api/chapters - Lấy danh sách chương đang hoạt động kèm thống kê số câu theo từng mức độ
// Hỗ trợ lọc theo subject_id hoặc subject_code
router.get('/', async (req, res) => {
  try {
    const { subject_id, subject_code } = req.query;

    const whereClause: any = { is_active: true };

    if (subject_id) {
      whereClause.subject_id = Number(subject_id);
    } else if (subject_code) {
      const subject = await prisma.subject.findUnique({
        where: { code: String(subject_code) },
      });
      if (subject) {
        whereClause.subject_id = subject.id;
      }
    }

    const chapters = await prisma.chapter.findMany({
      where: whereClause,
      orderBy: { sort_order: 'asc' },
      include: {
        subject: {
          select: { id: true, name: true, code: true, icon: true },
        },
        questions: {
          where: { is_active: true },
          select: { id: true, question_type: true },
        },
      },
    });

    const formatted = chapters.map((ch) => {
      const countsByType: Record<string, number> = {
        recognition: 0,
        understanding: 0,
        application: 0,
        advanced_application: 0,
      };
      for (const q of ch.questions) {
        countsByType[q.question_type] = (countsByType[q.question_type] || 0) + 1;
      }

      return {
        id: ch.id,
        subject_id: ch.subject_id,
        subject_name: ch.subject?.name || 'Dược lý',
        subject_code: ch.subject?.code || 'duoc-ly',
        name: ch.name,
        description: ch.description,
        sort_order: ch.sort_order,
        is_active: ch.is_active,
        total_questions: ch.questions.length,
        counts_by_type: countsByType,
      };
    });

    res.json({ chapters: formatted });
  } catch (error) {
    console.error('Error fetching chapters:', error);
    res.status(500).json({ error: 'Không thể tải danh sách chương bài học từ cơ sở dữ liệu.' });
  }
});

export default router;
