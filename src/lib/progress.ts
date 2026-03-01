// Хранение прогресса в localStorage
// На этапе MVP — без сервера. Позже заменим на Supabase.

export interface LessonProgress {
  lessonId: string;
  score: number;       // 0–100 процентов
  completed: boolean;
  completedAt?: string;
  stars: number;       // 1–3 звезды
}

const STORAGE_KEY = 'linguakids_progress';

export function getProgress(): Record<string, LessonProgress> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveProgress(lessonId: string, score: number): void {
  const all = getProgress();
  const stars = score >= 90 ? 3 : score >= 70 ? 2 : 1;
  all[lessonId] = {
    lessonId,
    score,
    completed: score >= 85,
    completedAt: new Date().toISOString(),
    stars,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function isLevelUnlocked(levelOrder: number, progress: Record<string, LessonProgress>): boolean {
  if (levelOrder === 1) return true; // первый уровень всегда открыт
  // Уровень открыт, если предыдущий пройден с 85%+
  const prevLessonId = `lesson-${levelOrder - 1}`;
  const prev = progress[prevLessonId];
  return !!(prev && prev.completed);
}

export function getStars(lessonId: string): number {
  const progress = getProgress();
  return progress[lessonId]?.stars ?? 0;
}
