import { Router } from 'express';
import { prisma } from '../prisma';

const router = Router();

// GET /api/subjects - Lấy danh sách các môn học
router.get('/', async (_req, res) => {
  try {
    const subjects = await prisma.subject.findMany({
      where: { is_active: true },
      orderBy: { sort_order: 'asc' },
      include: {
        chapters: {
          where: { is_active: true },
          include: {
            questions: {
              where: { is_active: true },
              select: { id: true, question_type: true },
            },
          },
        },
      },
    });

    const formatted = subjects.map((sub) => {
      let totalQuestions = 0;
      const countsByType: Record<string, number> = {
        recognition: 0,
        understanding: 0,
        application: 0,
        advanced_application: 0,
      };

      for (const ch of sub.chapters) {
        totalQuestions += ch.questions.length;
        for (const q of ch.questions) {
          countsByType[q.question_type] = (countsByType[q.question_type] || 0) + 1;
        }
      }

      return {
        id: sub.id,
        code: sub.code,
        name: sub.name,
        description: sub.description,
        icon: sub.icon || '💊',
        sort_order: sub.sort_order,
        total_chapters: sub.chapters.length,
        total_questions: totalQuestions,
        counts_by_type: countsByType,
      };
    });

    res.json({ subjects: formatted });
  } catch (error) {
    console.error('Error fetching subjects:', error);
    res.status(500).json({ error: 'Không thể tải danh sách môn học.' });
  }
});

// GET /api/subjects/:idOrCode - Lấy chi tiết 1 môn học
router.get('/:idOrCode', async (req, res) => {
  try {
    const { idOrCode } = req.params;
    const isNum = !isNaN(Number(idOrCode));

    const subject = await prisma.subject.findFirst({
      where: isNum
        ? { id: Number(idOrCode), is_active: true }
        : { code: idOrCode, is_active: true },
      include: {
        chapters: {
          where: { is_active: true },
          orderBy: { sort_order: 'asc' },
          include: {
            questions: {
              where: { is_active: true },
              select: { id: true, question_type: true },
            },
          },
        },
      },
    });

    if (!subject) {
      return res.status(404).json({ error: 'Không tìm thấy môn học yêu cầu.' });
    }

    res.json({ subject });
  } catch (error) {
    console.error('Error fetching subject detail:', error);
    res.status(500).json({ error: 'Không thể tải chi tiết môn học.' });
  }
});

export default router;
