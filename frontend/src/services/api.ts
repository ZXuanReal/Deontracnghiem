import {
  Subject,
  Chapter,
  CustomQuota,
  ExamAttempt,
  GenerateExamResponse,
  HistorySummaryItem,
} from '../types/quiz';
import { getAnonymousSessionId } from '../utils/formatters';

// Hỗ trợ cấu hình VITE_API_URL khi deploy Frontend tách biệt (ví dụ Vercel/Netlify)
// Mặc định gọi relative '/api' khi chạy local hoặc full-stack trên cùng domain
const RAW_API_URL = import.meta.env.VITE_API_URL || '';
const API_BASE = (RAW_API_URL ? RAW_API_URL.replace(/\/$/, '') : '') + '/api';

async function handleResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Đã xảy ra lỗi kết nối với máy chủ.');
  }
  return data as T;
}

export async function fetchSubjects(): Promise<Subject[]> {
  const res = await fetch(`${API_BASE}/subjects`);
  const data = await handleResponse<{ subjects: Subject[] }>(res);
  return data.subjects;
}

export async function fetchChapters(subjectId?: number | null): Promise<Chapter[]> {
  const url = subjectId ? `${API_BASE}/chapters?subject_id=${subjectId}` : `${API_BASE}/chapters`;
  const res = await fetch(url);
  const data = await handleResponse<{ chapters: Chapter[] }>(res);
  return data.chapters;
}

export interface GenerateExamPayload {
  subject_id?: number;
  exam_mode: 'chapter' | 'comprehensive';
  chapter_id?: number;
  chapter_ids?: number[];
  filter_enabled: boolean;
  selected_types: string[];
  question_count: number | 'all';
  shuffle: boolean;
  use_custom_quota?: boolean;
  custom_quota?: CustomQuota | null;
  allow_partial?: boolean;
}

export async function generateExam(
  payload: GenerateExamPayload
): Promise<GenerateExamResponse> {
  const res = await fetch(`${API_BASE}/exams/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...payload,
      anonymous_session_id: getAnonymousSessionId(),
    }),
  });
  return handleResponse<GenerateExamResponse>(res);
}

export async function fetchExamAttempt(attemptId: string): Promise<ExamAttempt> {
  const res = await fetch(`${API_BASE}/exams/${attemptId}`);
  const data = await handleResponse<{ attempt: ExamAttempt }>(res);
  return data.attempt;
}

export async function saveExamProgress(
  attemptId: string,
  answers: Array<{
    attempt_answer_id: number;
    selected_option_id: number | null;
    selected_label: 'A' | 'B' | 'C' | 'D' | null;
  }>,
  durationSeconds: number
): Promise<void> {
  await fetch(`${API_BASE}/exams/${attemptId}/progress`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      answers,
      duration_seconds: durationSeconds,
    }),
  }).catch(() => {
    // Silent catch for background auto-save
  });
}

export async function submitExamAttempt(
  attemptId: string,
  answers: Array<{
    attempt_answer_id: number;
    question_id: number | null;
    selected_option_id: number | null;
    selected_label: 'A' | 'B' | 'C' | 'D' | null;
  }>,
  durationSeconds: number
): Promise<ExamAttempt> {
  const res = await fetch(`${API_BASE}/exams/${attemptId}/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      answers,
      duration_seconds: durationSeconds,
    }),
  });
  const data = await handleResponse<{ attempt: ExamAttempt }>(res);
  return data.attempt;
}

export async function fetchExamHistory(params?: {
  sort?: 'asc' | 'desc';
  mode?: 'chapter' | 'comprehensive' | 'all';
  subject_id?: number | null;
}): Promise<HistorySummaryItem[]> {
  const query = new URLSearchParams();
  query.set('session_id', getAnonymousSessionId());
  if (params?.sort) query.set('sort', params.sort);
  if (params?.mode && params.mode !== 'all') query.set('mode', params.mode);
  if (params?.subject_id) query.set('subject_id', String(params.subject_id));

  const res = await fetch(`${API_BASE}/history?${query.toString()}`);
  const data = await handleResponse<{ history: HistorySummaryItem[] }>(res);
  return data.history;
}

export async function fetchHistoryDetail(attemptId: string): Promise<ExamAttempt> {
  const res = await fetch(`${API_BASE}/history/${attemptId}`);
  const data = await handleResponse<{ attempt: ExamAttempt }>(res);
  return data.attempt;
}
