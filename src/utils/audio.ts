let currentAudio: HTMLAudioElement | null = null;

export async function playAudio(audioUrl: string): Promise<void> {
  if (!audioUrl) {
    console.warn('MHEMOSTORY: дыбыс жолы көрсетілмеген.');
    return;
  }

  try {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }

    const audio = new Audio(audioUrl);
    currentAudio = audio;
    audio.preload = 'auto';
    audio.addEventListener('ended', () => {
      if (currentAudio === audio) {
        currentAudio = null;
      }
    });
    await audio.play();
  } catch (error) {
    currentAudio = null;
    console.warn(`MHEMOSTORY: дыбыс файлы табылмады немесе ойнатылмады: ${audioUrl}`, error);
  }
}
