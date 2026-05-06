import { type ChapterData, type LevelData } from '../data/chapters';
import { playAudio } from '../utils/audio';
import SafeImage from './SafeImage';

type MnemoRoadLevelProps = {
  chapter: ChapterData;
  level: LevelData;
};

export default function MnemoRoadLevel({ chapter, level }: MnemoRoadLevelProps) {
  return (
    <article className={`level-surface road-surface level-road-theme ${chapter.colorClass}`}>
      <div className="level-heading">
        <span>{level.label}</span>
        <h2>{level.title}</h2>
        <p>{chapter.animal}: {chapter.name}</p>
      </div>
      <div className="road-avatar-tile">
        <SafeImage image={chapter.image} className="road-avatar-image" />
        <strong>{chapter.name}</strong>
      </div>

      <div className="mnemo-road" aria-label="Әңгіме жолы">
        {level.tiles.map((tile, index) => (
          <div className="road-step" key={tile.id}>
            <button
              type="button"
              className="road-sentence-card"
              onClick={() => {
                void playAudio(tile.audio);
              }}
              aria-label={tile.sentence}
            >
              <span className="road-number">{index + 1}</span>
              <SafeImage image={tile.image} className="road-card-image" />
              <span className="road-card-text">{tile.sentence}</span>
            </button>
            {index < level.tiles.length - 1 ? (
              <span className="road-arrow" aria-hidden="true">
                ↓
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </article>
  );
}
