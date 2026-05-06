import { type LevelData } from '../data/chapters';

type LevelSelectorProps = {
  levels: LevelData[];
  selectedLevelId: LevelData['id'];
  onSelect: (levelId: LevelData['id']) => void;
};

export default function LevelSelector({ levels, selectedLevelId, onSelect }: LevelSelectorProps) {
  return (
    <div className="selector-block">
      <div className="block-heading">
        <span>Деңгейлер</span>
      </div>
      <div className="level-list">
        {levels.map((level) => (
          <button
            type="button"
            key={level.id}
            className={`level-card ${selectedLevelId === level.id ? 'selected' : ''}`}
            onClick={() => {
              onSelect(level.id);
            }}
          >
            <strong>{level.label} — {level.title}</strong>
          </button>
        ))}
      </div>
    </div>
  );
}
