import { useEffect, useMemo, useState } from 'react';
import AppLayout from './components/AppLayout';
import ChapterSelector from './components/ChapterSelector';
import Header from './components/Header';
import LevelSelector from './components/LevelSelector';
import MnemoCollageLevel from './components/MnemoCollageLevel';
import MnemoRoadLevel from './components/MnemoRoadLevel';
import MnemoSquareLevel from './components/MnemoSquareLevel';
import Sidebar from './components/Sidebar';
import { chapters, navigationItems, type ChapterData, type LevelData } from './data/chapters';

const animalStorageKey = 'mhemostory-animal';
const levelStorageKey = 'mhemostory-level';

function renderLevel(chapter: ChapterData, level: LevelData) {
  if (level.id === 'road') {
    return <MnemoRoadLevel chapter={chapter} level={level} />;
  }

  if (level.id === 'collage') {
    return <MnemoCollageLevel chapter={chapter} level={level} />;
  }

  return <MnemoSquareLevel chapter={chapter} level={level} />;
}

function readStoredAnimal(): ChapterData['slug'] {
  try {
    const stored = window.localStorage.getItem(animalStorageKey);
    return chapters.some((chapter) => chapter.slug === stored) ? (stored as ChapterData['slug']) : chapters[0].slug;
  } catch {
    return chapters[0].slug;
  }
}

function readStoredLevel(): LevelData['id'] {
  try {
    const stored = window.localStorage.getItem(levelStorageKey);
    return chapters[0].levels.some((level) => level.id === stored) ? (stored as LevelData['id']) : chapters[0].levels[0].id;
  } catch {
    return chapters[0].levels[0].id;
  }
}

export default function App() {
  const [selectedSlug, setSelectedSlug] = useState<ChapterData['slug']>(() => readStoredAnimal());
  const [selectedLevelId, setSelectedLevelId] = useState<LevelData['id']>(() => readStoredLevel());

  const selectedChapter = useMemo(
    () => chapters.find((chapter) => chapter.slug === selectedSlug) ?? chapters[0],
    [selectedSlug],
  );

  const selectedLevel = useMemo(
    () => selectedChapter.levels.find((level) => level.id === selectedLevelId) ?? selectedChapter.levels[0],
    [selectedChapter, selectedLevelId],
  );

  const handleChapterChange = (slug: ChapterData['slug']) => {
    setSelectedSlug(slug);
  };

  const handleLevelChange = (levelId: LevelData['id']) => {
    setSelectedLevelId(levelId);
  };

  const currentLevelIndex = selectedChapter.levels.findIndex((level) => level.id === selectedLevel.id);

  const goToPreviousLevel = () => {
    const nextIndex = currentLevelIndex <= 0 ? selectedChapter.levels.length - 1 : currentLevelIndex - 1;
    setSelectedLevelId(selectedChapter.levels[nextIndex].id);
  };

  const goToNextLevel = () => {
    const nextIndex = currentLevelIndex >= selectedChapter.levels.length - 1 ? 0 : currentLevelIndex + 1;
    setSelectedLevelId(selectedChapter.levels[nextIndex].id);
  };

  const showInstruction = () => {
    window.alert('Суретті немесе сөйлемді басыңыз. Дыбысты тыңдап, сөзді қайталаңыз.');
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(animalStorageKey, selectedChapter.slug);
      window.localStorage.setItem(levelStorageKey, selectedLevel.id);
    } catch {
      return;
    }
  }, [selectedChapter.slug, selectedLevel.id]);

  return (
    <AppLayout sidebar={<Sidebar items={navigationItems} activeItem={navigationItems[0]} />}>
      <Header />

      <main
        className={`album-grid ${selectedLevel.id === 'square' ? 'album-grid-square' : 'album-grid-wide'}`}
        aria-label="Цифрлық альбом"
      >
        <section className="selection-panel" aria-label="Тақырып таңдау">
          <ChapterSelector
            chapters={chapters}
            selectedSlug={selectedChapter.slug}
            onSelect={handleChapterChange}
          />
          <LevelSelector
            levels={selectedChapter.levels}
            selectedLevelId={selectedLevel.id}
            onSelect={handleLevelChange}
          />
        </section>

        <section className="lesson-panel" aria-label="Жаттығу аймағы">
          {renderLevel(selectedChapter, selectedLevel)}
        </section>
      </main>

      <div className="bottom-actions" aria-label="Басқару батырмалары">
        <button type="button" className="control-button secondary" onClick={goToPreviousLevel}>
          АРТҚА
        </button>
        <button type="button" className="control-button instruction" onClick={showInstruction}>
          НҰСҚАУЛЫҚ
        </button>
        <button type="button" className="control-button primary" onClick={goToNextLevel}>
          АЛҒА
        </button>
      </div>
    </AppLayout>
  );
}
