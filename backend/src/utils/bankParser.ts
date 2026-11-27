import fs from 'fs';
import path from 'path';

export interface ParsedOption {
  label: 'A' | 'B' | 'C' | 'D';
  content: string;
  is_correct: boolean;
}

export interface ParsedQuestion {
  questionNumber: number;
  content: string;
  question_type: 'recognition' | 'understanding' | 'application' | 'advanced_application' | string;
  options: ParsedOption[];
  correctLabel: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  source_ref: string;
  sort_order: number;
}

export interface ParsedChapter {
  name: string;
  description: string;
  sort_order: number;
  questions: ParsedQuestion[];
}

export interface ParseReport {
  chapters: ParsedChapter[];
  totalQuestions: number;
  errors: string[];
}

export interface SubjectMeta {
  code: string;
  name: string;
  description?: string;
  icon?: string;
  sort_order?: number;
}

export interface SupplementalQuestionInput {
  chapter_name: string;
  content: string;
  question_type?: string;
  explanation?: string;
  source_ref?: string;
  options: string[];
  correct_label: ParsedOption['label'];
}

export function loadSupplementalQuestions(report: ParseReport, filePath: string): void {
  if (!fs.existsSync(filePath)) return;

  const supplemental = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as SupplementalQuestionInput[];
  if (!Array.isArray(supplemental)) {
    throw new Error(`Tệp câu hỏi bổ sung phải là một mảng JSON: ${filePath}`);
  }

  for (const [index, item] of supplemental.entries()) {
    const chapter = report.chapters.find((candidate) => candidate.name === item.chapter_name);
    if (!chapter) {
      throw new Error(`Không tìm thấy chương "${item.chapter_name}" trong ngân hàng câu hỏi bổ sung.`);
    }

    if (!item.content?.trim() || !Array.isArray(item.options) || item.options.length !== 4) {
      throw new Error(`Câu hỏi bổ sung thứ ${index + 1} phải có nội dung và đúng 4 lựa chọn.`);
    }

    if (
      item.options.some((option) => typeof option !== 'string' || !option.trim()) ||
      !['A', 'B', 'C', 'D'].includes(item.correct_label)
    ) {
      throw new Error(`Câu hỏi bổ sung thứ ${index + 1} phải có đủ lựa chọn A-D và một đáp án hợp lệ.`);
    }

    const questionNumber = Math.max(0, ...chapter.questions.map((question) => question.questionNumber)) + 1;
    chapter.questions.push({
      questionNumber,
      content: item.content.trim(),
      question_type: item.question_type || 'application',
      explanation: item.explanation || '',
      source_ref: item.source_ref || 'Bổ sung từ phần giải thích lâm sàng của ngân hàng gốc',
      options: item.options.map((content, optionIndex) => ({
        label: (['A', 'B', 'C', 'D'] as const)[optionIndex],
        content: content.trim(),
        is_correct: (['A', 'B', 'C', 'D'] as const)[optionIndex] === item.correct_label,
      })),
      correctLabel: item.correct_label,
      sort_order: questionNumber,
    });
    report.totalQuestions++;
  }
}

function cleanChapterTitle(rawSource: string, index: number): { name: string; description: string } {
  // e.g. "[BUỔI 1] bài. Dược lý học đại cương .pdf" or "[BUỔI 2] Bài 2.3 - Xác định huyệt.pdf"
  const cleaned = rawSource
    .replace(/\.(pdf|pptx|docx)$/i, '')
    .replace(/^\[BUỔI\s*\d+\]\.?\s*(?:bài\.\s*|bài\s+(?!\d))?/i, '')
    .replace(/\s+/g, ' ')
    .trim();

  const name = cleaned.startsWith('Chương') ? cleaned : `Chương ${index + 1}: ${cleaned}`;
  const description = `Tài liệu gốc: ${rawSource.trim()} • Ngân hàng câu hỏi chuẩn hóa theo 4 mức độ nhận thức.`;
  return { name, description };
}

export function parseNganHangCauHoiTxt(rawText: string): ParseReport {
  const errors: string[] = [];
  const normalized = rawText.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  // Split by "Nguồn tài liệu:"
  const blocks = normalized
    .split(/(?=Nguồn tài liệu:)/g)
    .map((b) => b.trim())
    .filter((b) => b.startsWith('Nguồn tài liệu:'));

  const chapters: ParsedChapter[] = [];
  let totalQuestions = 0;

  blocks.forEach((block, chapterIdx) => {
    const lines = block.split('\n').map((l) => l.trim());
    const sourceHeaderLine = lines[0] || '';
    const rawSource = sourceHeaderLine.replace(/^Nguồn tài liệu:\s*/i, '').trim();
    const { name, description } = cleanChapterTitle(rawSource, chapterIdx);

    // Split block into Questions Part and Answer Key Part ("ĐÁP ÁN VÀ GIẢI THÍCH CHI TIẾT")
    const answerSplitIndex = lines.findIndex((l) =>
      /^(?:PHẦN\s+(?:[IVX]+\s*\.\s*)?)?(?:[IVX]+\.\s*)?(?:BẢNG\s+)?ĐÁP ÁN\b/i.test(l)
    );

    const questionLines = answerSplitIndex !== -1 ? lines.slice(1, answerSplitIndex) : lines.slice(1);
    const answerLines = answerSplitIndex !== -1 ? lines.slice(answerSplitIndex + 1) : [];

    // 1. Parse Answer Key & Explanations first
    const answerMap = new Map<number, { correctLabel: 'A' | 'B' | 'C' | 'D'; explanation: string; source_ref?: string }>();
    let currentAnsNum: number | null = null;
    const recordAnswer = (qNum: number, label: 'A' | 'B' | 'C' | 'D') => {
      const existing = answerMap.get(qNum);
      if (existing) {
        existing.correctLabel = label;
      } else {
        answerMap.set(qNum, { correctLabel: label, explanation: '' });
      }
    };

    for (const line of answerLines) {
      if (!line || /^[=\-]{3,}$/.test(line)) continue;
      if (/^BẢNG ĐÁP ÁN TỔNG HỢP/i.test(line)) {
        currentAnsNum = null;
        continue;
      }

      const answerMatches = [...line.matchAll(/Câu\s*(\d+)\s*:\s*\[?([A-D])\]?(?=\s|$|\||[.,])/gi)];
      if (answerMatches.length > 0) {
        for (const ansMatch of answerMatches) {
          const qNum = parseInt(ansMatch[1], 10);
          const label = ansMatch[2].toUpperCase() as 'A' | 'B' | 'C' | 'D';
          currentAnsNum = qNum;
          recordAnswer(qNum, label);
          if (answerMatches.length === 1) {
            const inlineExplanation = line.slice(ansMatch.index! + ansMatch[0].length)
              .replace(/^[\].|]\s*/, '')
              .trim();
            if (inlineExplanation) {
              answerMap.get(qNum)!.explanation = inlineExplanation;
            }
          }
        }
        continue;
      }

      // Hỗ trợ định dạng đáp án rút gọn trên 1 dòng (ví dụ: "Câu 1-10: 1B, 2C, 3B...")
      const compactMatches = [...line.matchAll(/\b(\d{1,2})\s*([A-D])\b/g)];
      if (compactMatches.length >= 2 && (/^Câu\s*\d+/i.test(line) || /^Phần\s+/i.test(line))) {
        currentAnsNum = null;
        for (const m of compactMatches) {
          const qNum = parseInt(m[1], 10);
          const label = m[2].toUpperCase() as 'A' | 'B' | 'C' | 'D';
          if (!answerMap.has(qNum)) {
            answerMap.set(qNum, { correctLabel: label, explanation: '' });
          }
        }
        continue;
      }

      if (currentAnsNum !== null && answerMap.has(currentAnsNum)) {
        const entry = answerMap.get(currentAnsNum)!;
        if (/^Giải thích\s*:/i.test(line)) {
          const expText = line.replace(/^Giải thích\s*:\s*/i, '').trim();
          entry.explanation = entry.explanation ? `${entry.explanation} ${expText}` : expText;
        } else if (/^Nguồn\s*:/i.test(line)) {
          entry.source_ref = line.replace(/^Nguồn\s*:\s*/i, '').trim();
        }
      }
    }

    // 2. Parse Questions
    let currentType: ParsedQuestion['question_type'] = 'recognition';
    const questions: ParsedQuestion[] = [];

    interface TempQuestion {
      qNum: number;
      contentLines: string[];
      type: string;
      options: { label: 'A' | 'B' | 'C' | 'D'; content: string }[];
      source_ref: string;
    }

    let currentQ: TempQuestion | null = null;
    let currentOptLabel: 'A' | 'B' | 'C' | 'D' | null = null;
    currentAnsNum = null;

    const flushQuestion = () => {
      if (!currentQ) return;
      const ansInfo = answerMap.get(currentQ.qNum);
      if (!ansInfo) {
        errors.push(`[${name}] Câu ${currentQ.qNum}: Thiếu đáp án đúng trong bảng đáp án.`);
        currentQ = null;
        return;
      }
      if (currentQ.options.length !== 4) {
        errors.push(`[${name}] Câu ${currentQ.qNum}: Số lượng đáp án không đủ 4 lựa chọn (hiện có ${currentQ.options.length}).`);
        currentQ = null;
        return;
      }

      const fullOptions: ParsedOption[] = currentQ.options.map((opt) => ({
        label: opt.label,
        content: opt.content.trim(),
        is_correct: opt.label === ansInfo.correctLabel,
      }));

      questions.push({
        questionNumber: currentQ.qNum,
        content: currentQ.contentLines.join(' ').trim(),
        question_type: currentQ.type,
        options: fullOptions,
        correctLabel: ansInfo.correctLabel,
        explanation: ansInfo.explanation || '',
        source_ref: currentQ.source_ref || ansInfo.source_ref || '',
        sort_order: currentQ.qNum,
      });

      currentQ = null;
      currentOptLabel = null;
    };

    for (const line of questionLines) {
      if (!line || /^[=\-]{3,}$/.test(line)) continue;
      if (/^Tổng số câu:/i.test(line) || /^Hình thức:/i.test(line)) continue;

      if (/^PHẦN\s+(I|1)\b/i.test(line) || (/^PHẦN\b/i.test(line) && /NHẬN BIẾT/i.test(line))) {
        flushQuestion();
        currentType = 'recognition';
        continue;
      }
      if (/^PHẦN\s+(II|2)\b/i.test(line) || (/^PHẦN\b/i.test(line) && /THÔNG HIỂU/i.test(line))) {
        flushQuestion();
        currentType = 'understanding';
        continue;
      }
      if (/^PHẦN\s+(IV|4)\b/i.test(line) || (/^PHẦN\b/i.test(line) && /VẬN DỤNG CAO/i.test(line))) {
        flushQuestion();
        currentType = 'advanced_application';
        continue;
      }
      if (/^PHẦN\s+V\b/i.test(line)) {
        flushQuestion();
        currentType = 'application';
        continue;
      }
      if (/^PHẦN\s+(III|3)\b/i.test(line) || (/^PHẦN\b/i.test(line) && /VẬN DỤNG/i.test(line))) {
        flushQuestion();
        currentType = 'application';
        continue;
      }

      const inlineAnswerMatch = line.match(/^Câu\s*(\d+)\s*:\s*\[?([A-D])\]?(?:\s*[.|]\s*(.*))?$/i);
      if (inlineAnswerMatch) {
        flushQuestion();
        const qNum = parseInt(inlineAnswerMatch[1], 10);
        currentAnsNum = qNum;
        recordAnswer(qNum, inlineAnswerMatch[2].toUpperCase() as 'A' | 'B' | 'C' | 'D');
        if (inlineAnswerMatch[3]) {
          answerMap.get(qNum)!.explanation = inlineAnswerMatch[3].trim();
        }
        continue;
      }

      if (currentAnsNum !== null && /^Giải thích\s*:/i.test(line)) {
        const entry = answerMap.get(currentAnsNum)!;
        const expText = line.replace(/^Giải thích\s*:\s*/i, '').trim();
        entry.explanation = entry.explanation ? `${entry.explanation} ${expText}` : expText;
        continue;
      }

      if (currentAnsNum !== null && /^Nguồn\s*:/i.test(line)) {
        answerMap.get(currentAnsNum)!.source_ref = line.replace(/^Nguồn\s*:\s*/i, '').trim();
        continue;
      }

      const qMatch = line.match(/^Câu\s*(\d+)\s*[.:]\s*(.+)$/i);
      if (qMatch) {
        flushQuestion();
        currentAnsNum = null;
        currentQ = {
          qNum: parseInt(qMatch[1], 10),
          contentLines: [qMatch[2].trim()],
          type: currentType,
          options: [],
          source_ref: '',
        };
        currentOptLabel = null;
        continue;
      }

      if (currentQ) {
        const optMatch = line.match(/^([A-D])\s*\.\s*(.+)$/);
        if (optMatch) {
          const label = optMatch[1].toUpperCase() as 'A' | 'B' | 'C' | 'D';
          currentOptLabel = label;
          currentQ.options.push({
            label,
            content: optMatch[2].trim(),
          });
          continue;
        }

        if (/^Nguồn\s*:/i.test(line)) {
          currentQ.source_ref = line.replace(/^Nguồn\s*:\s*/i, '').trim();
          currentOptLabel = null;
          continue;
        }

        // Continuation line
        if (currentOptLabel && currentQ.options.length > 0) {
          const lastOpt = currentQ.options[currentQ.options.length - 1];
          lastOpt.content += ' ' + line;
        } else {
          currentQ.contentLines.push(line);
        }
      }
    }

    flushQuestion();

    chapters.push({
      name,
      description,
      sort_order: chapterIdx + 1,
      questions,
    });
    totalQuestions += questions.length;
  });

  return {
    chapters,
    totalQuestions,
    errors,
  };
}

export function findQuestionBankFilePath(subjectCode: string = 'duoc-ly'): string | null {
  const candidates = [
    path.resolve(process.cwd(), `../data/subjects/${subjectCode}/nganhangcauhoi.txt`),
    path.resolve(process.cwd(), `data/subjects/${subjectCode}/nganhangcauhoi.txt`),
    path.resolve(process.cwd(), '../nganhangcauhoi.txt'),
    path.resolve(process.cwd(), 'nganhangcauhoi.txt'),
    'D:\\embe\\ÔN THI CÙNG PNGAN\\data\\subjects\\duoc-ly\\nganhangcauhoi.txt',
    'D:\\embe\\ÔN THI CÙNG PNGAN\\nganhangcauhoi.txt',
    'D:\\embe\\nganhangcauhoi.txt',
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

export function getSubjectsDataDir(): string | null {
  const candidates = [
    path.resolve(process.cwd(), '../data/subjects'),
    path.resolve(process.cwd(), 'data/subjects'),
    'D:\\embe\\ÔN THI CÙNG PNGAN\\data\\subjects',
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}
