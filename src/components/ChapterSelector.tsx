import { type ChapterData } from '../data/chapters';
import { playAudio } from '../utils/audio';
import SafeImage from './SafeImage';

type ChapterSelectorProps = {
  chapters: ChapterData[];
  selectedSlug: ChapterData['slug'];
  onSelect: (slug: ChapterData['slug']) => void;
};

export default function ChapterSelector({ chapters, selectedSlug, onSelect }: ChapterSelectorProps) {
  return (
    <div className="selector-block">
      <div className="block-heading">
        <span>Тақырыптар</span>
      </div>
      <div className="chapter-list">
        {chapters.map((chapter) => (
          <button
            type="button"
            key={chapter.slug}
            className={`chapter-card ${chapter.colorClass} ${selectedSlug === chapter.slug ? 'selected' : ''}`}
            onClick={() => {
              onSelect(chapter.slug);
              void playAudio(chapter.audio);
            }}
          >
            <SafeImage image={chapter.image} className="chapter-image" />
            <strong>{chapter.animal}</strong>
          </button>
        ))}
      </div>
    </div>
  );
}
