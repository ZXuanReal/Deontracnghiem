import express from 'express';
import cors from 'cors';
import { prisma } from './prisma';
import subjectsRouter from './routes/subjects';
import chaptersRouter from './routes/chapters';
import examsRouter from './routes/exams';
import historyRouter from './routes/history';

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3005;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Health check
app.get('/api/health', async (_req, res) => {
  try {
    const subjectCount = await prisma.subject.count({ where: { is_active: true } });
    const chapterCount = await prisma.chapter.count({ where: { is_active: true } });
    const questionCount = await prisma.question.count({ where: { is_active: true } });
    res.json({
      status: 'ok',
      project: 'Hello Kitty Quiz',
      subjects: subjectCount,
      chapters: chapterCount,
      questions: questionCount,
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: 'Database connection error' });
  }
});

// Routes API
app.use('/api/subjects', subjectsRouter);
app.use('/api/chapters', chaptersRouter);
app.use('/api/exams', examsRouter);
app.use('/api/history', historyRouter);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🎀 [Hello Kitty Quiz Backend] Server đang chạy tại http://0.0.0.0:${PORT}`);
});
