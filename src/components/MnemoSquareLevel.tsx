import { useState } from 'react';
import { type ChapterData, type LevelData } from '../data/chapters';
import { playAudio } from '../utils/audio';
import AudioTile from './AudioTile';
import BodyPartsPanel from './BodyPartsPanel';

type MnemoSquareLevelProps = {
  chapter: ChapterData;
  level: LevelData;
};

export default function MnemoSquareLevel({ chapter, level }: MnemoSquareLevelProps) {
  const [isBodyPanelOpen, setIsBodyPanelOpen] = useState(false);

  return (
    <article className={`level-surface level-square-theme ${chapter.colorClass}`}>
      <div className="level-heading">
        <span>{level.label}</span>
        <h2>{level.title}</h2>
        <p>{chapter.animal}: {chapter.name}</p>
      </div>
      <div className="mnemo-square">
        {level.tiles.map((tile) => (
          <AudioTile
            key={tile.id}
            tile={tile}
            showSentence={false}
            onTileClick={(selectedTile) => {
              if (selectedTile.audio) {
                void playAudio(selectedTile.audio);
              }
              if (selectedTile.id === 'body-parts') {
                setIsBodyPanelOpen(true);
              }
            }}
          />
        ))}
      </div>
      {isBodyPanelOpen ? (
        <BodyPartsPanel chapter={chapter} layout="row" playPartAudio={false} />
      ) : null}
    </article>
  );
}
