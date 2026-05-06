export function speakKazakh(text: string): void {
  if (!text.trim()) {
    return;
  }

  if (!('speechSynthesis' in window)) {
    console.warn('MHEMOSTORY: сөйлеу синтезі бұл браузерде қолжетімді емес.');
    return;
  }

  try {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'kk-KZ';
    utterance.rate = 0.9;
    utterance.pitch = 1.05;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  } catch (error) {
    console.warn('MHEMOSTORY: сөзді дыбыстау мүмкін болмады.', error);
  }
}
