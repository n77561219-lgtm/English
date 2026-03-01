'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

// Стартовая страница — первое, что видит ребёнок (и родитель)
export default function WelcomePage() {
  const router = useRouter();

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #667eea 0%, #764ba2 50%, #f093fb 100%)' }}
    >
      {/* Фоновые пузырьки — декорация */}
      <Bubbles />

      {/* Логотип и персонаж */}
      <motion.div
        className="text-center z-10 px-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        {/* Персонаж-маскот — сова (символ мудрости и обучения) */}
        <motion.div
          className="text-[120px] mb-4 leading-none"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          🦉
        </motion.div>

        {/* Название */}
        <motion.h1
          className="text-6xl font-black text-white mb-2 drop-shadow-lg"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          LinguaKids
        </motion.h1>

        <motion.p
          className="text-2xl text-white/90 font-bold mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Learn English — it&apos;s fun! 🎉
        </motion.p>

        <motion.p
          className="text-lg text-white/70 font-semibold mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Animals • Colors • Numbers • Food • Family
        </motion.p>

        {/* Главная кнопка — большая, яркая */}
        <motion.button
          onClick={() => router.push('/home')}
          className="
            bg-yellow-400 hover:bg-yellow-300
            text-gray-900 font-black text-3xl
            px-12 py-6 rounded-3xl
            shadow-[0_8px_0_#ca8a04] active:shadow-[0_2px_0_#ca8a04]
            active:translate-y-1
            transition-all duration-100
            min-w-[280px]
            border-0
          "
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 300 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🚀 Start Learning!
        </motion.button>

        {/* Ссылка для педагогов */}
        <motion.div
          className="mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <button
            onClick={() => router.push('/teacher')}
            className="
              text-white/70 hover:text-white underline underline-offset-4
              text-base font-semibold
              min-h-[44px] px-4
              transition-colors
              border-0 bg-transparent
            "
          >
            👩‍🏫 Teacher Dashboard
          </button>
        </motion.div>
      </motion.div>

      {/* Нижняя плашка */}
      <motion.div
        className="absolute bottom-6 text-white/50 text-sm font-semibold z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        5 levels • 40 words • 3 exercise types
      </motion.div>
    </main>
  );
}

// Анимированные декоративные символы на фоне
function Bubbles() {
  const items = [
    { emoji: '⭐', x: '10%', y: '15%', size: 40, delay: 0 },
    { emoji: '🌟', x: '85%', y: '10%', size: 35, delay: 0.5 },
    { emoji: '✨', x: '5%',  y: '60%', size: 30, delay: 1.0 },
    { emoji: '🎈', x: '90%', y: '55%', size: 45, delay: 0.3 },
    { emoji: '🌈', x: '20%', y: '80%', size: 38, delay: 0.8 },
    { emoji: '💫', x: '75%', y: '80%', size: 32, delay: 1.2 },
    { emoji: '🎵', x: '50%', y: '5%',  size: 36, delay: 0.2 },
    { emoji: '❤️', x: '92%', y: '30%', size: 28, delay: 0.7 },
  ];

  return (
    <>
      {items.map((item, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none select-none z-0"
          style={{ left: item.x, top: item.y, fontSize: item.size }}
          animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            delay: item.delay,
            ease: 'easeInOut',
          }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </>
  );
}
