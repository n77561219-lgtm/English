// LinguaKids — учебный контент
// 5 уровней, каждый с 1 уроком, ~8 слов и 3 типами упражнений

export interface Word {
  id: string;
  text: string;        // English word
  translation: string; // Russian translation
  emoji: string;       // Emoji as placeholder for image
  category: string;
}

export interface Exercise {
  id: string;
  type: 'listen-and-pick' | 'matching' | 'fill-blank';
  instruction: string;
  wordIds: string[];   // which words are used in this exercise
}

export interface Lesson {
  id: string;
  levelId: string;
  title: string;
  theme: string;
  words: Word[];
  exercises: Exercise[];
}

export interface Level {
  id: string;
  order: number;
  title: string;
  theme: string;
  emoji: string;
  color: string;       // Tailwind color class
  bgColor: string;
  lesson: Lesson;
  requiredScore: number; // 85%
}

// ─── Контент уроков ────────────────────────────────────────────────────────

const LEVELS: Level[] = [
  {
    id: 'level-1',
    order: 1,
    title: 'Level 1',
    theme: 'Animals',
    emoji: '🐾',
    color: 'bg-emerald-400',
    bgColor: 'from-emerald-300 to-teal-400',
    requiredScore: 85,
    lesson: {
      id: 'lesson-1',
      levelId: 'level-1',
      title: 'Animals',
      theme: 'Animals',
      words: [
        { id: 'cat',  text: 'cat',  translation: 'кошка', emoji: '🐱', category: 'animals' },
        { id: 'dog',  text: 'dog',  translation: 'собака', emoji: '🐶', category: 'animals' },
        { id: 'bird', text: 'bird', translation: 'птица',  emoji: '🐦', category: 'animals' },
        { id: 'fish', text: 'fish', translation: 'рыба',   emoji: '🐟', category: 'animals' },
        { id: 'frog', text: 'frog', translation: 'лягушка', emoji: '🐸', category: 'animals' },
        { id: 'bear', text: 'bear', translation: 'медведь', emoji: '🐻', category: 'animals' },
        { id: 'duck', text: 'duck', translation: 'утка',   emoji: '🦆', category: 'animals' },
        { id: 'fox',  text: 'fox',  translation: 'лиса',   emoji: '🦊', category: 'animals' },
      ],
      exercises: [
        { id: 'ex-1-1', type: 'listen-and-pick', instruction: 'Tap the right animal!', wordIds: ['cat','dog','bird','fish'] },
        { id: 'ex-1-2', type: 'matching', instruction: 'Match the animals!', wordIds: ['frog','bear','duck','fox'] },
        { id: 'ex-1-3', type: 'fill-blank', instruction: 'What animal is this?', wordIds: ['cat','dog','frog','bear'] },
      ],
    },
  },
  {
    id: 'level-2',
    order: 2,
    title: 'Level 2',
    theme: 'Colors',
    emoji: '🎨',
    color: 'bg-violet-400',
    bgColor: 'from-violet-300 to-purple-400',
    requiredScore: 85,
    lesson: {
      id: 'lesson-2',
      levelId: 'level-2',
      title: 'Colors',
      theme: 'Colors',
      words: [
        { id: 'red',    text: 'red',    translation: 'красный', emoji: '🔴', category: 'colors' },
        { id: 'blue',   text: 'blue',   translation: 'синий',   emoji: '🔵', category: 'colors' },
        { id: 'green',  text: 'green',  translation: 'зелёный', emoji: '🟢', category: 'colors' },
        { id: 'yellow', text: 'yellow', translation: 'жёлтый', emoji: '🟡', category: 'colors' },
        { id: 'orange', text: 'orange', translation: 'оранжевый', emoji: '🟠', category: 'colors' },
        { id: 'purple', text: 'purple', translation: 'фиолетовый', emoji: '🟣', category: 'colors' },
        { id: 'pink',   text: 'pink',   translation: 'розовый', emoji: '🩷', category: 'colors' },
        { id: 'white',  text: 'white',  translation: 'белый',   emoji: '⬜', category: 'colors' },
      ],
      exercises: [
        { id: 'ex-2-1', type: 'listen-and-pick', instruction: 'Tap the right color!', wordIds: ['red','blue','green','yellow'] },
        { id: 'ex-2-2', type: 'matching', instruction: 'Match the colors!', wordIds: ['orange','purple','pink','white'] },
        { id: 'ex-2-3', type: 'fill-blank', instruction: 'What color is this?', wordIds: ['red','blue','orange','pink'] },
      ],
    },
  },
  {
    id: 'level-3',
    order: 3,
    title: 'Level 3',
    theme: 'Numbers',
    emoji: '🔢',
    color: 'bg-amber-400',
    bgColor: 'from-amber-300 to-orange-400',
    requiredScore: 85,
    lesson: {
      id: 'lesson-3',
      levelId: 'level-3',
      title: 'Numbers',
      theme: 'Numbers',
      words: [
        { id: 'one',   text: 'one',   translation: 'один',   emoji: '1️⃣', category: 'numbers' },
        { id: 'two',   text: 'two',   translation: 'два',    emoji: '2️⃣', category: 'numbers' },
        { id: 'three', text: 'three', translation: 'три',    emoji: '3️⃣', category: 'numbers' },
        { id: 'four',  text: 'four',  translation: 'четыре', emoji: '4️⃣', category: 'numbers' },
        { id: 'five',  text: 'five',  translation: 'пять',   emoji: '5️⃣', category: 'numbers' },
        { id: 'six',   text: 'six',   translation: 'шесть',  emoji: '6️⃣', category: 'numbers' },
        { id: 'seven', text: 'seven', translation: 'семь',   emoji: '7️⃣', category: 'numbers' },
        { id: 'eight', text: 'eight', translation: 'восемь', emoji: '8️⃣', category: 'numbers' },
      ],
      exercises: [
        { id: 'ex-3-1', type: 'listen-and-pick', instruction: 'Tap the right number!', wordIds: ['one','two','three','four'] },
        { id: 'ex-3-2', type: 'matching', instruction: 'Match the numbers!', wordIds: ['five','six','seven','eight'] },
        { id: 'ex-3-3', type: 'fill-blank', instruction: 'What number is this?', wordIds: ['one','three','five','seven'] },
      ],
    },
  },
  {
    id: 'level-4',
    order: 4,
    title: 'Level 4',
    theme: 'Food',
    emoji: '🍎',
    color: 'bg-rose-400',
    bgColor: 'from-rose-300 to-pink-400',
    requiredScore: 85,
    lesson: {
      id: 'lesson-4',
      levelId: 'level-4',
      title: 'Food',
      theme: 'Food',
      words: [
        { id: 'apple',  text: 'apple',  translation: 'яблоко',   emoji: '🍎', category: 'food' },
        { id: 'banana', text: 'banana', translation: 'банан',    emoji: '🍌', category: 'food' },
        { id: 'cake',   text: 'cake',   translation: 'торт',     emoji: '🎂', category: 'food' },
        { id: 'milk',   text: 'milk',   translation: 'молоко',   emoji: '🥛', category: 'food' },
        { id: 'bread',  text: 'bread',  translation: 'хлеб',     emoji: '🍞', category: 'food' },
        { id: 'egg',    text: 'egg',    translation: 'яйцо',     emoji: '🥚', category: 'food' },
        { id: 'pizza',  text: 'pizza',  translation: 'пицца',    emoji: '🍕', category: 'food' },
        { id: 'cookie', text: 'cookie', translation: 'печенье',  emoji: '🍪', category: 'food' },
      ],
      exercises: [
        { id: 'ex-4-1', type: 'listen-and-pick', instruction: 'Tap the right food!', wordIds: ['apple','banana','cake','milk'] },
        { id: 'ex-4-2', type: 'matching', instruction: 'Match the food!', wordIds: ['bread','egg','pizza','cookie'] },
        { id: 'ex-4-3', type: 'fill-blank', instruction: 'What food is this?', wordIds: ['apple','cake','pizza','cookie'] },
      ],
    },
  },
  {
    id: 'level-5',
    order: 5,
    title: 'Level 5',
    theme: 'Family',
    emoji: '👨‍👩‍👧‍👦',
    color: 'bg-sky-400',
    bgColor: 'from-sky-300 to-blue-400',
    requiredScore: 85,
    lesson: {
      id: 'lesson-5',
      levelId: 'level-5',
      title: 'Family',
      theme: 'Family',
      words: [
        { id: 'mom',      text: 'mom',      translation: 'мама',    emoji: '👩', category: 'family' },
        { id: 'dad',      text: 'dad',      translation: 'папа',    emoji: '👨', category: 'family' },
        { id: 'baby',     text: 'baby',     translation: 'малыш',   emoji: '👶', category: 'family' },
        { id: 'sister',   text: 'sister',   translation: 'сестра',  emoji: '👧', category: 'family' },
        { id: 'brother',  text: 'brother',  translation: 'брат',    emoji: '👦', category: 'family' },
        { id: 'grandma',  text: 'grandma',  translation: 'бабушка', emoji: '👵', category: 'family' },
        { id: 'grandpa',  text: 'grandpa',  translation: 'дедушка', emoji: '👴', category: 'family' },
        { id: 'dog',      text: 'pet',      translation: 'питомец', emoji: '🐶', category: 'family' },
      ],
      exercises: [
        { id: 'ex-5-1', type: 'listen-and-pick', instruction: 'Tap the right family member!', wordIds: ['mom','dad','baby','sister'] },
        { id: 'ex-5-2', type: 'matching', instruction: 'Match the family!', wordIds: ['brother','grandma','grandpa','dog'] },
        { id: 'ex-5-3', type: 'fill-blank', instruction: 'Who is this?', wordIds: ['mom','dad','sister','grandma'] },
      ],
    },
  },
];

export function getLevels(): Level[] {
  return LEVELS;
}

export function getLevelById(id: string): Level | undefined {
  return LEVELS.find(l => l.id === id);
}

export function getWordById(wordId: string, levelId: string): Word | undefined {
  const level = getLevelById(levelId);
  return level?.lesson.words.find(w => w.id === wordId);
}
