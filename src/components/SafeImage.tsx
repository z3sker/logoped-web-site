import type { ImageAsset } from '../data/chapters';

type SafeImageProps = {
  image: ImageAsset;
  className?: string;
};

export default function SafeImage({ image, className }: SafeImageProps) {
  return (
    <img
      className={className}
      src={image.src}
      alt={image.alt}
      draggable={false}
      onError={(event) => {
        const target = event.currentTarget;
        if (target.src.endsWith(image.fallback)) {
          return;
        }
        target.src = image.fallback;
      }}
    />
  );
}
