import { type ChapterData } from '../data/chapters';
import { playAudio } from '../utils/audio';
import { speakKazakh } from '../utils/speech';
import SafeImage from './SafeImage';

type BodyPartsPanelProps = {
  chapter: ChapterData;
  layout?: 'side' | 'row';
  playPartAudio?: boolean;
};

export default function BodyPartsPanel({
  chapter,
  layout = 'side',
  playPartAudio = true,
}: BodyPartsPanelProps) {
  return (
    <aside className={`body-panel ${layout === 'row' ? 'body-panel-row' : ''}`} aria-label="Дене мүшелері">
      <div className="body-panel-header">
        <span>Дене мүшелері</span>
        <strong>{chapter.animal}</strong>
      </div>
      <div className="body-parts">
        {chapter.bodyParts.map((part) => (
          <button
            type="button"
            key={part.id}
            className="body-part-card"
            onClick={() => {
              if (playPartAudio) {
                void playAudio(part.audio);
              }
              speakKazakh(part.label);
            }}
            aria-label={part.label}
          >
            <SafeImage image={part.image} className="body-part-image" />
            <span>{part.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
