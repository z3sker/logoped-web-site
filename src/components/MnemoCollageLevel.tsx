import { type ChapterData, type LevelData } from '../data/chapters';
import { playAudio } from '../utils/audio';
import SafeImage from './SafeImage';

type MnemoCollageLevelProps = {
  chapter: ChapterData;
  level: LevelData;
};

export default function MnemoCollageLevel({ chapter, level }: MnemoCollageLevelProps) {
  const collageImages = level.images ?? level.tiles.map((tile) => tile.image);

  return (
    <article className={`level-surface collage-surface level-collage-theme ${chapter.colorClass}`}>
      <div className="level-heading">
        <span>{level.label}</span>
        <h2>{level.title}</h2>
        <p>{chapter.animal}: {chapter.name}</p>
      </div>

      <div className="collage-album-card">
        <div className="mnemo-collage" aria-label="Коллаж суреттері">
          {collageImages.slice(0, 6).map((image, index) => (
            <div className={`collage-image-card collage-image-${index + 1}`} key={image.src}>
              <SafeImage image={image} className="collage-image" />
            </div>
          ))}
        </div>

        <div className="story-strip" aria-label="Әңгіме реті">
          {level.tiles.map((tile, index) => (
            <button
              type="button"
              key={tile.id}
              className="story-chip"
              onClick={() => {
                void playAudio(tile.audio);
              }}
              aria-label={tile.sentence}
            >
              <span className="story-number">{index + 1}</span>
              <span>{tile.sentence}</span>
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
