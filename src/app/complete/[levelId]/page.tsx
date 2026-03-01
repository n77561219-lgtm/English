'use client';

import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { getLevelById } from '@/lib/data/lessons';
import { Suspense } from 'react';

function CompletePage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const levelId = params.levelId as string;
  const score = parseInt(searchParams.get('score') ?? '0');

  const level = getLevelById(levelId);

  const stars = score >= 90 ? 3 : score >= 70 ? 2 : 1;
  const passed = score >= 85;

  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // Запускаем конфетти через 0.5 сек после появления
    const t = setTimeout(() => setShowConfetti(true), 500);
    return () => clearTimeout(t);
  }, []);

  if (!level) return null;

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 text-center"
      style={{ background: 'linear-gradient(160deg, #1a1a2e 0%, #16213e 100%)' }}
    >
      {/* Конфетти */}
      {showConfetti && <Confetti />}

      {/* Маскот */}
      <motion.div
        className="text-[80px] mb-2"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
      >
        {passed ? '🎉' : '🦉'}
      </motion.div>

      {/* Заголовок */}
      <motion.h1
        className="text-4xl font-black text-white mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {passed ? 'Awesome Job!' : 'Good Try!'}
      </motion.h1>

      <motion.p
        className="text-white/60 text-lg font-bold mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {level.theme} — Level {level.order}
      </motion.p>

      {/* Звёзды */}
      <motion.div
        className="flex gap-2 mb-6"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
      >
        {[1, 2, 3].map(s => (
          <motion.span
            key={s}
            className="text-5xl"
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: s <= stars ? 1 : 0.6, rotate: 0, opacity: s <= stars ? 1 : 0.3 }}
            transition={{ delay: 0.5 + s * 0.15, type: 'spring', stiffness: 400 }}
          >
            ⭐
          </motion.span>
        ))}
      </motion.div>

      {/* Счёт */}
      <motion.div
        className="bg-white/10 rounded-3xl px-8 py-5 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-white/50 text-sm font-bold uppercase tracking-widest mb-1">Your Score</p>
        <p className="text-5xl font-black text-white">{score}%</p>
        {passed
          ? <p className="text-green-400 font-bold mt-1">Level Unlocked! 🔓</p>
          : <p className="text-yellow-400 font-bold mt-1">Need 85% to unlock next level</p>
        }
      </motion.div>

      {/* Кнопки */}
      <motion.div
        className="flex flex-col gap-3 w-full max-w-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {passed && (
          <button
            onClick={() => router.push('/home')}
            className="bg-yellow-400 text-gray-900 font-black text-xl py-4 rounded-3xl border-0 shadow-[0_6px_0_#ca8a04]"
          >
            🗺️ Adventure Map
          </button>
        )}

        <button
          onClick={() => router.push(`/lesson/${levelId}`)}
          className="bg-white/20 hover:bg-white/30 text-white font-black text-xl py-4 rounded-3xl border-0 transition-colors"
        >
          🔄 Try Again
        </button>

        <button
          onClick={() => router.push('/home')}
          className="text-white/50 hover:text-white font-bold text-base py-3 border-0 bg-transparent transition-colors"
        >
          ← Back to Map
        </button>
      </motion.div>
    </main>
  );
}

// Конфетти-анимация
function Confetti() {
  const pieces = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: ['#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#8b5cf6', '#ec4899'][Math.floor(Math.random() * 6)],
    size: Math.random() * 12 + 8,
    delay: Math.random() * 0.5,
    duration: Math.random() * 2 + 2,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {pieces.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: `${p.x}%`,
            top: -20,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{
            y: ['0vh', '110vh'],
            rotate: [0, 720],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeIn',
          }}
        />
      ))}
    </div>
  );
}

export default function CompletePageWrapper() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-900" />}>
      <CompletePage />
    </Suspense>
  );
}
