'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

// Кабинет педагога — пока демо-данные (MVP: покажет дизайн и структуру)
// В следующем этапе подключим Supabase

const DEMO_STUDENTS = [
  { id: 1, name: 'Маша С.',   level: 3, lessons: 3, score: 91, lastActive: '1 день назад',  status: 'good' },
  { id: 2, name: 'Петя К.',   level: 1, lessons: 1, score: 58, lastActive: '2 дня назад',   status: 'warn' },
  { id: 3, name: 'Аня В.',    level: 4, lessons: 4, score: 87, lastActive: '3 часа назад',  status: 'good' },
  { id: 4, name: 'Саша М.',   level: 2, lessons: 2, score: 76, lastActive: '7 дней назад',  status: 'bad' },
  { id: 5, name: 'Дима Р.',   level: 5, lessons: 5, score: 95, lastActive: '1 час назад',   status: 'good' },
  { id: 6, name: 'Катя П.',   level: 1, lessons: 1, score: 70, lastActive: '5 дней назад',  status: 'warn' },
];

const STATUS_COLORS: Record<string, string> = {
  good: 'bg-green-400',
  warn: 'bg-yellow-400',
  bad:  'bg-red-400',
};
const STATUS_LABEL: Record<string, string> = {
  good: '✓ On track',
  warn: '⚠ Needs practice',
  bad:  '🚨 Inactive',
};

export default function TeacherDashboard() {
  const router = useRouter();

  const goodCount = DEMO_STUDENTS.filter(s => s.status === 'good').length;
  const warnCount = DEMO_STUDENTS.filter(s => s.status === 'warn').length;
  const badCount  = DEMO_STUDENTS.filter(s => s.status === 'bad').length;
  const avgScore  = Math.round(DEMO_STUDENTS.reduce((a, s) => a + s.score, 0) / DEMO_STUDENTS.length);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Шапка */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🦉</span>
          <div>
            <h1 className="text-xl font-black text-gray-900">LinguaKids</h1>
            <p className="text-sm text-gray-500 font-semibold">Teacher Dashboard</p>
          </div>
        </div>

        <button
          onClick={() => router.push('/')}
          className="text-sm text-gray-500 hover:text-gray-700 font-semibold border border-gray-200 rounded-xl px-4 py-2 min-h-[44px] bg-transparent"
        >
          ← Student App
        </button>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Группа */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-2xl font-black text-gray-900 mb-1">Group A — English Beginners</h2>
          <p className="text-gray-500 font-semibold">{DEMO_STUDENTS.length} students • Week 3</p>
        </motion.div>

        {/* Сводка */}
        <motion.div
          className="grid grid-cols-2 gap-3 mb-6 sm:grid-cols-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <StatCard value={`${avgScore}%`} label="Avg Score" color="bg-blue-500" icon="📊" />
          <StatCard value={goodCount} label="On Track" color="bg-green-500" icon="✅" />
          <StatCard value={warnCount} label="Need Help" color="bg-yellow-500" icon="⚠️" />
          <StatCard value={badCount}  label="Inactive" color="bg-red-500" icon="🚨" />
        </motion.div>

        {/* Список учеников */}
        <motion.div
          className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-black text-gray-900">Students</h3>
            <span className="text-sm text-gray-400 font-semibold">Tap a row for details</span>
          </div>

          <div className="divide-y divide-gray-50">
            {DEMO_STUDENTS.map((student, i) => (
              <motion.div
                key={student.id}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.07 }}
              >
                {/* Аватар */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center text-white font-black text-sm shrink-0">
                  {student.name.charAt(0)}
                </div>

                {/* Имя и активность */}
                <div className="flex-1 min-w-0">
                  <p className="font-black text-gray-900 text-sm">{student.name}</p>
                  <p className="text-xs text-gray-400 font-semibold">Last active: {student.lastActive}</p>
                </div>

                {/* Уровень */}
                <div className="text-center shrink-0">
                  <p className="text-xs text-gray-400 font-semibold">Level</p>
                  <p className="font-black text-gray-700">{student.level}</p>
                </div>

                {/* Прогресс бар */}
                <div className="hidden sm:block w-24 shrink-0">
                  <div className="flex justify-between text-xs text-gray-400 font-semibold mb-1">
                    <span>Score</span>
                    <span>{student.score}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${student.score >= 85 ? 'bg-green-400' : student.score >= 60 ? 'bg-yellow-400' : 'bg-red-400'}`}
                      style={{ width: `${student.score}%` }}
                    />
                  </div>
                </div>

                {/* Статус */}
                <div className={`${STATUS_COLORS[student.status]} text-white text-xs font-bold px-2 py-1 rounded-lg shrink-0 hidden sm:block`}>
                  {STATUS_LABEL[student.status]}
                </div>

                {/* Мобильный индикатор */}
                <div className={`${STATUS_COLORS[student.status]} w-3 h-3 rounded-full sm:hidden shrink-0`} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Алерты */}
        <motion.div
          className="mt-4 bg-red-50 border border-red-200 rounded-2xl p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h4 className="font-black text-red-700 mb-2">🚨 Requires Attention</h4>
          {DEMO_STUDENTS.filter(s => s.status !== 'good').map(s => (
            <p key={s.id} className="text-sm text-red-600 font-semibold">
              • {s.name} — {s.status === 'bad' ? `inactive for ${s.lastActive}` : 'low score ' + s.score + '%'}
            </p>
          ))}
        </motion.div>

        {/* Заглушка "Coming Soon" */}
        <motion.div
          className="mt-4 bg-blue-50 border border-blue-200 rounded-2xl p-4 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-blue-600 font-bold text-sm">
            📧 Weekly email reports & real progress tracking — coming in next update (Supabase integration)
          </p>
        </motion.div>
      </div>
    </main>
  );
}

function StatCard({ value, label, color, icon }: { value: string | number; label: string; color: string; icon: string }) {
  return (
    <div className={`${color} rounded-2xl p-4 text-white`}>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xl">{icon}</span>
      </div>
      <p className="text-2xl font-black">{value}</p>
      <p className="text-white/80 text-xs font-bold">{label}</p>
    </div>
  );
}
