'use client';

import { useRouter, useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useCallback } from 'react';
import { getLevelById, type Word } from '@/lib/data/lessons';
import { speakWord } from '@/lib/tts';
import { saveProgress } from '@/lib/progress';

// Этапы урока
type Phase = 'intro' | 'learn' | 'exercise' | 'complete';

export default function LessonPage() {
  const router = useRouter();
  const params = useParams();
  const levelId = params.id as string;

  const level = getLevelById(levelId);
  const lesson = level?.lesson;

  const [phase, setPhase] = useState<Phase>('intro');
  const [wordIndex, setWordIndex] = useState(0);        // текущее слово в фазе "learn"
  const [exerciseIndex, setExerciseIndex] = useState(0); // текущее упражнение
  const [totalScore, setTotalScore] = useState(0);       // баллы

  const handleExerciseAnswer = useCallback((correct: boolean) => {
    if (correct) setTotalScore(p => p + 1);
  }, []);

  const nextExercise = useCallback(() => {
    if (!lesson) return;
    if (exerciseIndex + 1 >= lesson.exercises.length) {
      // Все упражнения пройдены
      const score = Math.round((totalScore / (lesson.exercises.length * 4)) * 100);
      saveProgress(lesson.id, Math.max(score, 0));
      router.push(`/complete/${levelId}?score=${score}`);
    } else {
      setExerciseIndex(i => i + 1);
    }
  }, [exerciseIndex, lesson, totalScore, levelId, router]);

  if (!level || !lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-xl">Level not found</p>
      </div>
    );
  }

  // Прогресс бар (0–100%)
  const totalSteps = lesson.words.length + lesson.exercises.length * 4;
  const doneSteps = phase === 'learn'
    ? wordIndex
    : phase === 'exercise'
    ? lesson.words.length + exerciseIndex * 4
    : phase === 'complete'
    ? totalSteps
    : 0;
  const progressPct = Math.round((doneSteps / totalSteps) * 100);

  return (
    <main
      className="min-h-screen flex flex-col"
      style={{ background: `linear-gradient(135deg, ${levelBg[level.order - 1].from}, ${levelBg[level.order - 1].to})` }}
    >
      {/* Шапка с прогрессом */}
      <header className="flex items-center gap-4 px-4 pt-4 pb-2">
        <button
          onClick={() => router.push('/home')}
          className="text-white/80 hover:text-white text-2xl border-0 bg-transparent p-2 min-h-[44px] min-w-[44px]"
        >
          ✕
        </button>

        {/* Progress bar */}
        <div className="flex-1 h-4 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-yellow-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        <div className="text-white font-black text-lg min-w-[60px] text-right">
          ⭐ {totalScore}
        </div>
      </header>

      {/* Контент — меняется в зависимости от фазы */}
      <div className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {phase === 'intro' && (
            <IntroPhase
              key="intro"
              level={level}
              onStart={() => setPhase('learn')}
            />
          )}

          {phase === 'learn' && (
            <LearnPhase
              key={`learn-${wordIndex}`}
              word={lesson.words[wordIndex]}
              wordIndex={wordIndex}
              totalWords={lesson.words.length}
              onNext={() => {
                if (wordIndex + 1 >= lesson.words.length) {
                  setPhase('exercise');
                } else {
                  setWordIndex(i => i + 1);
                }
              }}
            />
          )}

          {phase === 'exercise' && (
            <ExercisePhase
              key={`ex-${exerciseIndex}`}
              exercise={lesson.exercises[exerciseIndex]}
              allWords={lesson.words}
              exerciseIndex={exerciseIndex}
              totalExercises={lesson.exercises.length}
              onCorrect={() => handleExerciseAnswer(true)}
              onWrong={() => handleExerciseAnswer(false)}
              onNext={nextExercise}
            />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

// ─── Фаза 1: Вводный экран ────────────────────────────────────────────────

function IntroPhase({ level, onStart }: { level: ReturnType<typeof getLevelById>; onStart: () => void }) {
  if (!level) return null;
  return (
    <motion.div
      className="flex-1 flex flex-col items-center justify-center px-6 text-center"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
    >
      <motion.div
        className="text-[100px] mb-4"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {level.emoji}
      </motion.div>

      <h2 className="text-4xl font-black text-white mb-2">{level.theme}</h2>
      <p className="text-white/80 text-xl font-bold mb-2">
        {level.lesson.words.length} new words to learn!
      </p>
      <p className="text-white/60 text-base mb-10">
        Listen carefully and repeat 🎵
      </p>

      <motion.button
        onClick={onStart}
        className="bg-yellow-400 text-gray-900 font-black text-2xl px-10 py-5 rounded-3xl border-0 shadow-[0_6px_0_#ca8a04]"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95, y: 4, boxShadow: '0 2px 0 #ca8a04' }}
      >
        Let&apos;s Go! 🚀
      </motion.button>
    </motion.div>
  );
}

// ─── Фаза 2: Изучение слов ────────────────────────────────────────────────

function LearnPhase({
  word,
  wordIndex,
  totalWords,
  onNext,
}: {
  word: Word;
  wordIndex: number;
  totalWords: number;
  onNext: () => void;
}) {
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    // Автоматически произносим слово при появлении
    const timer = setTimeout(() => {
      speakWord(word.text);
      setPlayed(true);
    }, 400);
    return () => clearTimeout(timer);
  }, [word]);

  return (
    <motion.div
      className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-6"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <p className="text-white/60 font-bold text-sm uppercase tracking-widest">
        Word {wordIndex + 1} of {totalWords}
      </p>

      {/* Большое эмодзи-изображение слова */}
      <motion.button
        onClick={() => speakWord(word.text)}
        className="text-[140px] leading-none bg-white/10 hover:bg-white/20 rounded-4xl p-6 border-0 min-h-[200px] min-w-[200px] flex items-center justify-center"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        animate={{ scale: played ? [1, 1.08, 1] : 1 }}
        transition={{ duration: 0.3 }}
        aria-label={`Listen: ${word.text}`}
      >
        {word.emoji}
      </motion.button>

      {/* Слово на английском */}
      <div>
        <h2 className="text-5xl font-black text-white mb-1">{word.text}</h2>
        <p className="text-white/60 text-xl font-bold">{word.translation}</p>
      </div>

      {/* Кнопка "Слушать ещё раз" */}
      <button
        onClick={() => speakWord(word.text)}
        className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white font-bold text-lg px-6 py-3 rounded-2xl border-0 transition-colors"
      >
        🔊 Listen again
      </button>

      {/* Кнопка "Далее" */}
      <motion.button
        onClick={onNext}
        className="bg-yellow-400 text-gray-900 font-black text-xl px-10 py-4 rounded-3xl border-0 shadow-[0_6px_0_#ca8a04] mt-2"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Next →
      </motion.button>
    </motion.div>
  );
}

// ─── Фаза 3: Упражнения ───────────────────────────────────────────────────

function ExercisePhase({
  exercise,
  allWords,
  exerciseIndex,
  totalExercises,
  onCorrect,
  onWrong,
  onNext,
}: {
  exercise: { id: string; type: string; instruction: string; wordIds: string[] };
  allWords: Word[];
  exerciseIndex: number;
  totalExercises: number;
  onCorrect: () => void;
  onWrong: () => void;
  onNext: () => void;
}) {
  const words = allWords.filter(w => exercise.wordIds.includes(w.id));

  if (exercise.type === 'listen-and-pick') {
    return (
      <ListenAndPick
        words={words}
        exerciseIndex={exerciseIndex}
        totalExercises={totalExercises}
        onCorrect={onCorrect}
        onWrong={onWrong}
        onNext={onNext}
      />
    );
  }

  if (exercise.type === 'matching') {
    return (
      <MatchingExercise
        words={words}
        exerciseIndex={exerciseIndex}
        totalExercises={totalExercises}
        onCorrect={onCorrect}
        onWrong={onWrong}
        onNext={onNext}
      />
    );
  }

  if (exercise.type === 'fill-blank') {
    return (
      <FillBlankExercise
        words={words}
        exerciseIndex={exerciseIndex}
        totalExercises={totalExercises}
        onCorrect={onCorrect}
        onWrong={onWrong}
        onNext={onNext}
      />
    );
  }

  return null;
}

// ─── Упражнение: Listen & Pick ───────────────────────────────────────────

function ListenAndPick({ words, exerciseIndex, totalExercises, onCorrect, onWrong, onNext }: ExerciseProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  // Перемешиваем слова для каждого вопроса
  const shuffledWords = useShuffled(words);
  const currentWord = shuffledWords[questionIndex % shuffledWords.length];

  useEffect(() => {
    if (currentWord) {
      setTimeout(() => speakWord(currentWord.text), 300);
    }
  }, [currentWord, questionIndex]);

  const handlePick = (word: Word) => {
    if (feedback) return;
    setSelected(word.id);

    if (word.id === currentWord.id) {
      setFeedback('correct');
      onCorrect();
      setTimeout(() => {
        if (questionIndex + 1 >= words.length) {
          onNext();
        } else {
          setQuestionIndex(i => i + 1);
          setFeedback(null);
          setSelected(null);
        }
      }, 900);
    } else {
      setFeedback('wrong');
      onWrong();
      setTimeout(() => {
        setFeedback(null);
        setSelected(null);
      }, 1000);
    }
  };

  if (!currentWord) return null;

  return (
    <motion.div
      className="flex-1 flex flex-col px-4 py-4 gap-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <ExerciseHeader exerciseIndex={exerciseIndex} totalExercises={totalExercises} label="Listen & Pick" />

      {/* Кнопка произношения — большая, в центре */}
      <div className="flex flex-col items-center gap-3 py-4">
        <motion.button
          onClick={() => speakWord(currentWord.text)}
          className="bg-white/20 hover:bg-white/30 rounded-full p-6 border-0 text-5xl min-w-[100px] min-h-[100px] flex items-center justify-center"
          whileTap={{ scale: 0.9 }}
          animate={feedback === 'correct' ? { scale: [1, 1.2, 1] } : {}}
        >
          🔊
        </motion.button>
        <p className="text-white/70 font-bold">Tap to hear the word</p>
        <p className="text-white/40 text-sm">Word {questionIndex + 1} of {words.length}</p>
      </div>

      {/* Варианты ответов */}
      <div className="grid grid-cols-2 gap-3 flex-1">
        {shuffledWords.map(word => {
          const isSelected = selected === word.id;

          let cardStyle = 'bg-white/15 border-white/20';
          if (isSelected && feedback === 'correct') cardStyle = 'bg-green-400 border-green-300';
          if (isSelected && feedback === 'wrong') cardStyle = 'bg-red-400 border-red-300';

          return (
            <motion.button
              key={word.id}
              onClick={() => handlePick(word)}
              className={`
                flex flex-col items-center justify-center gap-2 p-4 rounded-3xl
                border-2 ${cardStyle}
                text-white font-bold transition-colors border-0
                min-h-[110px]
              `}
              whileHover={!feedback ? { scale: 1.03 } : {}}
              whileTap={!feedback ? { scale: 0.95 } : {}}
              animate={isSelected && feedback === 'correct' ? { scale: [1, 1.1, 1] } : {}}
            >
              <span className="text-4xl">{word.emoji}</span>
              <span className="text-base font-black">{word.text}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Фидбек */}
      <FeedbackBanner feedback={feedback} correctWord={currentWord} />
    </motion.div>
  );
}

// ─── Упражнение: Matching ────────────────────────────────────────────────

function MatchingExercise({ words, exerciseIndex, totalExercises, onCorrect, onWrong, onNext }: ExerciseProps) {
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [wrongPair, setWrongPair] = useState<string | null>(null);

  const shuffledLeft = useShuffled(words);   // эмодзи слева
  const shuffledRight = useShuffled(words);  // слова справа

  useEffect(() => {
    if (matched.size === words.length) {
      setTimeout(onNext, 800);
    }
  }, [matched, words.length, onNext]);

  const handleSelect = (wordId: string, side: 'emoji' | 'text') => {
    if (matched.has(wordId)) return;

    if (side === 'emoji') {
      setSelectedEmoji(wordId);
      if (selectedWord) {
        checkPair(wordId, selectedWord);
      }
    } else {
      setSelectedWord(wordId);
      if (selectedEmoji) {
        checkPair(selectedEmoji, wordId);
      }
    }
  };

  const checkPair = (emojiId: string, wordId: string) => {
    if (emojiId === wordId) {
      setMatched(prev => new Set([...prev, emojiId]));
      onCorrect();
    } else {
      onWrong();
      setWrongPair(`${emojiId}-${wordId}`);
      setTimeout(() => setWrongPair(null), 600);
    }
    setSelectedEmoji(null);
    setSelectedWord(null);
  };

  const isWrong = (id: string) =>
    wrongPair ? wrongPair.includes(id) : false;

  return (
    <motion.div
      className="flex-1 flex flex-col px-4 py-4 gap-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <ExerciseHeader exerciseIndex={exerciseIndex} totalExercises={totalExercises} label="Match the Pairs!" />
      <p className="text-white/60 text-center font-bold">Tap an emoji, then tap its word</p>

      <div className="flex gap-3 flex-1">
        {/* Левый столбец: эмодзи */}
        <div className="flex-1 flex flex-col gap-3">
          {shuffledLeft.map(word => {
            const isMatched = matched.has(word.id);
            const isSelected = selectedEmoji === word.id;
            const isWrongItem = isWrong(word.id);

            return (
              <motion.button
                key={`emoji-${word.id}`}
                onClick={() => !isMatched && handleSelect(word.id, 'emoji')}
                className={`
                  flex items-center justify-center text-4xl
                  rounded-2xl p-3 border-0 min-h-[70px]
                  transition-all duration-200
                  ${isMatched ? 'bg-green-400/60 opacity-60' : ''}
                  ${isSelected ? 'bg-yellow-400/80 ring-4 ring-yellow-300' : 'bg-white/15'}
                  ${isWrongItem ? 'bg-red-400/60' : ''}
                `}
                animate={isWrongItem ? { x: [-8, 8, -4, 4, 0] } : {}}
                whileTap={!isMatched ? { scale: 0.9 } : {}}
              >
                {isMatched ? '✅' : word.emoji}
              </motion.button>
            );
          })}
        </div>

        {/* Правый столбец: слова */}
        <div className="flex-1 flex flex-col gap-3">
          {shuffledRight.map(word => {
            const isMatched = matched.has(word.id);
            const isSelected = selectedWord === word.id;
            const isWrongItem = isWrong(word.id);

            return (
              <motion.button
                key={`word-${word.id}`}
                onClick={() => !isMatched && handleSelect(word.id, 'text')}
                className={`
                  flex items-center justify-center font-black text-base
                  rounded-2xl p-3 border-0 min-h-[70px]
                  text-white transition-all duration-200
                  ${isMatched ? 'bg-green-400/60 opacity-60' : ''}
                  ${isSelected ? 'bg-yellow-400/80 text-gray-900 ring-4 ring-yellow-300' : 'bg-white/15'}
                  ${isWrongItem ? 'bg-red-400/60' : ''}
                `}
                animate={isWrongItem ? { x: [-8, 8, -4, 4, 0] } : {}}
                whileTap={!isMatched ? { scale: 0.9 } : {}}
              >
                {isMatched ? '✓ ' : ''}{word.text}
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Упражнение: Fill in the Blank ───────────────────────────────────────

function FillBlankExercise({ words, exerciseIndex, totalExercises, onCorrect, onWrong, onNext }: ExerciseProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const shuffledWords = useShuffled(words);
  const currentWord = shuffledWords[questionIndex % shuffledWords.length];

  const handlePick = (word: Word) => {
    if (feedback) return;
    setSelected(word.id);

    if (word.id === currentWord.id) {
      setFeedback('correct');
      onCorrect();
      setTimeout(() => {
        if (questionIndex + 1 >= words.length) {
          onNext();
        } else {
          setQuestionIndex(i => i + 1);
          setFeedback(null);
          setSelected(null);
        }
      }, 900);
    } else {
      setFeedback('wrong');
      onWrong();
      setTimeout(() => {
        setFeedback(null);
        setSelected(null);
      }, 1000);
    }
  };

  if (!currentWord) return null;

  return (
    <motion.div
      className="flex-1 flex flex-col px-4 py-4 gap-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <ExerciseHeader exerciseIndex={exerciseIndex} totalExercises={totalExercises} label="What is this?" />

      {/* Показываем большое эмодзи, нужно назвать */}
      <div className="flex flex-col items-center py-4 gap-2">
        <motion.div
          className="text-[110px] leading-none"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {currentWord.emoji}
        </motion.div>
        <div className="text-white/60 font-bold text-lg">
          {currentWord.translation}
        </div>
        <div className="h-10 flex items-center">
          {feedback === 'correct' && (
            <motion.span
              className="text-green-300 text-2xl font-black"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
            >
              {currentWord.text} ✓
            </motion.span>
          )}
          {!feedback && (
            <span className="text-white/30 text-2xl font-black tracking-widest">
              {'_ '.repeat(currentWord.text.length)}
            </span>
          )}
        </div>
      </div>

      {/* Варианты */}
      <div className="grid grid-cols-2 gap-3">
        {shuffledWords.map(word => {
          const isSelected = selected === word.id;
          let style = 'bg-white/15';
          if (isSelected && feedback === 'correct') style = 'bg-green-400';
          if (isSelected && feedback === 'wrong') style = 'bg-red-400';

          return (
            <motion.button
              key={word.id}
              onClick={() => handlePick(word)}
              className={`
                ${style} text-white font-black text-xl
                rounded-2xl py-4 border-0 min-h-[64px]
                transition-colors
              `}
              whileHover={!feedback ? { scale: 1.03 } : {}}
              whileTap={!feedback ? { scale: 0.95 } : {}}
            >
              {word.text}
            </motion.button>
          );
        })}
      </div>

      <FeedbackBanner feedback={feedback} correctWord={currentWord} />
    </motion.div>
  );
}

// ─── Вспомогательные компоненты ───────────────────────────────────────────

type ExerciseProps = {
  words: Word[];
  exerciseIndex: number;
  totalExercises: number;
  onCorrect: () => void;
  onWrong: () => void;
  onNext: () => void;
};

function ExerciseHeader({ exerciseIndex, totalExercises, label }: { exerciseIndex: number; totalExercises: number; label: string }) {
  return (
    <div className="text-center">
      <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-1">
        Exercise {exerciseIndex + 1} of {totalExercises}
      </p>
      <h3 className="text-white font-black text-2xl">{label}</h3>
    </div>
  );
}

function FeedbackBanner({ feedback, correctWord }: { feedback: 'correct' | 'wrong' | null; correctWord: Word }) {
  return (
    <AnimatePresence>
      {feedback && (
        <motion.div
          className={`
            text-center py-3 px-4 rounded-2xl font-black text-xl
            ${feedback === 'correct' ? 'bg-green-400/80 text-white' : 'bg-red-400/80 text-white'}
          `}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          {feedback === 'correct'
            ? `🎉 Correct! ${correctWord.text}!`
            : `🤔 Try again!`
          }
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Перемешиваем массив (Fisher-Yates, стабильный при одном render)
function useShuffled<T>(arr: T[]): T[] {
  const [shuffled] = useState(() => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  });
  return shuffled;
}

const levelBg = [
  { from: '#064e3b', to: '#065f46' }, // green
  { from: '#2e1065', to: '#4c1d95' }, // purple
  { from: '#451a03', to: '#78350f' }, // amber
  { from: '#450a0a', to: '#7f1d1d' }, // red
  { from: '#172554', to: '#1e3a8a' }, // blue
];
