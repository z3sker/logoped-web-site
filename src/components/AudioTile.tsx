import { type AudioTileData } from '../data/chapters';
import { playAudio } from '../utils/audio';
import SafeImage from './SafeImage';

type AudioTileProps = {
  tile: AudioTileData;
  className?: string;
  showSentence?: boolean;
  onTileClick?: (tile: AudioTileData) => void;
};

export default function AudioTile({
  tile,
  className = '',
  showSentence = true,
  onTileClick,
}: AudioTileProps) {
  return (
    <button
      type="button"
      className={`audio-tile ${showSentence ? '' : 'label-only'} ${className}`}
      onClick={() => {
        if (onTileClick) {
          onTileClick(tile);
          return;
        }
        void playAudio(tile.audio);
      }}
      aria-label={tile.label || tile.sentence || 'Сурет'}
    >
      <SafeImage image={tile.image} className="tile-image" />
      {tile.label ? <span className="tile-label">{tile.label}</span> : null}
      {showSentence ? <span className="tile-sentence">{tile.sentence}</span> : null}
    </button>
  );
}
