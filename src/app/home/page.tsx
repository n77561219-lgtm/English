'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { getLevels, type Level } from '@/lib/data/lessons';
import { getProgress, isLevelUnlocked, type LessonProgress } from '@/lib/progress';

export default function HomePage() {
  const router = useRouter();
  const [progress, setProgress] = useState<Record<string, LessonProgress>>({});
  const levels = getLevels();

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  return (
    <main
      className="min-h-screen relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}
    >
      {/* Звёздное небо */}
      <StarField />

      {/* Шапка */}
      <motion.header
        className="relative z-10 flex items-center justify-between px-6 pt-6 pb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <button
          onClick={() => router.push('/')}
          className="text-white/70 hover:text-white text-2xl border-0 bg-transparent p-2 min-h-[44px] min-w-[44px]"
        >
          ←
        </button>
        <div className="flex items-center gap-2">
          <span className="text-3xl">🦉</span>
          <span className="text-white font-black text-2xl">LinguaKids</span>
        </div>
        <div className="w-12" /> {/* spacer */}
      </motion.header>

      {/* Заголовок */}
      <motion.div
        className="relative z-10 text-center px-6 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className="text-3xl font-black text-white mb-1">Adventure Map</h1>
        <p className="text-white/60 font-semibold">Choose your level!</p>
      </motion.div>

      {/* Карта уровней — вертикальный путь */}
      <div className="relative z-10 max-w-sm mx-auto px-6 pb-16">
        {/* Линия пути */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 z-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.3), rgba(255,255,255,0.05))',
          }}
        />

        {levels.map((level, index) => {
          const unlocked = isLevelUnlocked(level.order, progress);
          const lessonProgress = progress[`lesson-${level.order}`];
          const stars = lessonProgress?.stars ?? 0;
          const completed = lessonProgress?.completed ?? false;

          return (
            <LevelNode
              key={level.id}
              level={level}
              index={index}
              unlocked={unlocked}
              completed={completed}
              stars={stars}
              onClick={() => {
                if (unlocked) router.push(`/lesson/${level.id}`);
              }}
            />
          );
        })}
      </div>
    </main>
  );
}

// Узел уровня на карте
function LevelNode({
  level,
  index,
  unlocked,
  completed,
  stars,
  onClick,
}: {
  level: Level;
  index: number;
  unlocked: boolean;
  completed: boolean;
  stars: number;
  onClick: () => void;
}) {
  const isLeft = index % 2 === 0; // чередуем стороны

  return (
    <motion.div
      className={`relative flex mb-8 ${isLeft ? 'justify-start' : 'justify-end'}`}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.15, type: 'spring', stiffness: 200 }}
    >
      <button
        onClick={onClick}
        disabled={!unlocked}
        className={`
          relative flex flex-col items-center gap-2
          w-36 p-4 rounded-3xl
          border-0
          transition-all duration-200
          ${unlocked
            ? 'active:scale-95 cursor-pointer'
            : 'opacity-50 cursor-not-allowed grayscale'
          }
        `}
        style={{
          background: unlocked
            ? `linear-gradient(135deg, ${levelColors[index].from}, ${levelColors[index].to})`
            : 'rgba(255,255,255,0.1)',
          boxShadow: unlocked
            ? `0 8px 0 ${levelColors[index].shadow}, 0 12px 20px rgba(0,0,0,0.3)`
            : '0 4px 0 rgba(0,0,0,0.2)',
        }}
      >
        {/* Замок для заблокированных */}
        {!unlocked && (
          <div className="absolute inset-0 flex items-center justify-center text-3xl">
            🔒
          </div>
        )}

        {/* Эмодзи темы */}
        <span className="text-5xl">{level.emoji}</span>

        {/* Название уровня */}
        <div className="text-center">
          <p className="text-white font-black text-sm">{level.title}</p>
          <p className="text-white/80 font-bold text-xs">{level.theme}</p>
        </div>

        {/* Звёзды */}
        <div className="flex gap-0.5">
          {[1, 2, 3].map(s => (
            <span key={s} className="text-lg">
              {s <= stars ? '⭐' : '☆'}
            </span>
          ))}
        </div>

        {/* Бейдж "Done!" */}
        {completed && (
          <motion.div
            className="absolute -top-2 -right-2 bg-green-400 text-white text-xs font-black px-2 py-0.5 rounded-full"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500 }}
          >
            ✓ Done!
          </motion.div>
        )}
      </button>
    </motion.div>
  );
}

// Цвета для каждого уровня
const levelColors = [
  { from: '#10b981', to: '#059669', shadow: '#065f46' }, // green
  { from: '#8b5cf6', to: '#7c3aed', shadow: '#4c1d95' }, // purple
  { from: '#f59e0b', to: '#d97706', shadow: '#92400e' }, // amber
  { from: '#ef4444', to: '#dc2626', shadow: '#7f1d1d' }, // red
  { from: '#3b82f6', to: '#2563eb', shadow: '#1e3a8a' }, // blue
];

// Фон со звёздами
function StarField() {
  const stars = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    opacity: Math.random() * 0.7 + 0.3,
    duration: Math.random() * 3 + 2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map(star => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
          }}
          animate={{ opacity: [star.opacity, star.opacity * 0.3, star.opacity] }}
          transition={{ duration: star.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
