// Text-to-Speech утилита
// Использует Web Speech API — бесплатно, встроено в браузер
// Произносит английские слова для детей

export function speakWord(text: string, rate = 0.85): void {
  if (typeof window === 'undefined') return;
  if (!('speechSynthesis' in window)) return;

  // Останавливаем предыдущую речь
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = rate;   // медленнее для детей
  utterance.pitch = 1.1;   // чуть выше — более "детский" голос

  // Предпочитаем женский голос (дружелюбнее для детей)
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v =>
    v.lang === 'en-US' && (v.name.includes('Female') || v.name.includes('Zira') || v.name.includes('Samantha'))
  ) || voices.find(v => v.lang === 'en-US');

  if (preferred) utterance.voice = preferred;

  window.speechSynthesis.speak(utterance);
}

export function speakInstruction(text: string): void {
  speakWord(text, 0.9);
}
