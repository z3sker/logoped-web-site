export type ImageAsset = {
  src: string;
  fallback: string;
  alt: string;
};

export type AudioTileData = {
  id: string;
  label: string;
  sentence: string;
  image: ImageAsset;
  audio: string;
};

export type BodyPartData = {
  id: string;
  label: string;
  image: ImageAsset;
  audio: string;
};

export type LevelData = {
  id: 'square' | 'road' | 'collage';
  label: string;
  title: string;
  shortTitle: string;
  audio: string;
  tiles: AudioTileData[];
  story: string[];
  images?: ImageAsset[];
};

export type ChapterData = {
  slug: 'dog' | 'cat' | 'cow' | 'horse';
  animal: string;
  name: string;
  colorClass: string;
  image: ImageAsset;
  audio: string;
  bodyParts: BodyPartData[];
  levels: LevelData[];
};

type ChapterSeed = {
  slug: ChapterData['slug'];
  animal: string;
  name: string;
  colorClass: string;
  color: string;
  sound: string;
  food: string;
  home: string;
  care: string;
  like: string;
  childAction: string;
  bodyParts: BodyPartSeed[];
  road: string[];
  collage: string[];
};

type BodyPartSeed = {
  id: string;
  label: string;
  file: 'head.png' | 'ears.png' | 'eyes.png' | 'legs.png' | 'tail.png';
};

const assetRoot = '/assets/mhemostory';
const fallback = (slug: ChapterData['slug']) => `${assetRoot}/images/common/${slug}.svg`;
const animalImage = (slug: ChapterData['slug']) => `${assetRoot}/images/${slug}/animal.png`;
const image = (slug: ChapterData['slug'], file: string, alt: string): ImageAsset => ({
  src: `${assetRoot}/images/${slug}/${file}`,
  fallback: fallback(slug),
  alt,
});
const bodyImage = (slug: ChapterData['slug'], file: string, alt: string): ImageAsset => ({
  src: `${assetRoot}/images/${slug}/body-parts/${file}`,
  fallback: fallback(slug),
  alt,
});
const levelAudio = (
  slug: ChapterData['slug'],
  level: 'mnemosharshy' | 'mnemozhol' | 'mnemocollage',
  file: string,
) => `${assetRoot}/audio/${slug}/${level}/${file}`;

const levelOneFiles = [
  'who.mp3',
  'name.mp3',
  'color.mp3',
  'body-parts.mp3',
  'sound.mp3',
  'food.mp3',
  'home.mp3',
  'care.mp3',
  'like.mp3',
] as const;

const imageNames = [
  'animal.png',
  'child.png',
  'color.png',
  'body.png',
  'sound.png',
  'food.png',
  'home.png',
  'care.png',
  'like.png',
] as const;

const commonBodyParts: BodyPartSeed[] = [
  { id: 'head', label: 'Басы', file: 'head.png' },
  { id: 'ears', label: 'Құлағы', file: 'ears.png' },
  { id: 'eyes', label: 'Көзі', file: 'eyes.png' },
  { id: 'legs', label: 'Аяғы', file: 'legs.png' },
  { id: 'tail', label: 'Құйрығы', file: 'tail.png' },
];

const seeds: ChapterSeed[] = [
  {
    slug: 'dog',
    animal: 'Күшік',
    name: 'Бобик',
    colorClass: 'sunny',
    color: 'Қоңыр',
    sound: 'Үреді',
    food: 'Сүйек',
    home: 'Үйшік',
    care: 'Серуен',
    like: 'Доп',
    childAction: 'Бала Бобикпен ойнайды.',
    bodyParts: commonBodyParts,
    road: [
      'Бұл — менің күшігім.',
      'Оның аты — Бобик.',
      'Ол тамақ жейді.',
      'Біз онымен ойнаймыз.',
      'Мен өз күшігімді жақсы көремін.',
    ],
    collage: [
      'Бұл — менің күшігім.',
      'Оның аты — Бобик.',
      'Ол ақылды және адал.',
      'Біз оны тамақтандырамыз, серуендетеміз және онымен ойнаймыз.',
      'Мен өз күшігімді жақсы көремін!',
    ],
  },
  {
    slug: 'cat',
    animal: 'Мысық',
    name: 'Мияу',
    colorClass: 'rose',
    color: 'Сұр',
    sound: 'Мияулайды',
    food: 'Сүт',
    home: 'Себет',
    care: 'Сипау',
    like: 'Жіп',
    childAction: 'Бала Мияуды сипайды.',
    bodyParts: commonBodyParts,
    road: [
      'Бұл — менің мысығым.',
      'Оның аты — Мияу.',
      'Ол сүт ішеді.',
      'Біз оны сипаймыз.',
      'Мен өз мысығымды жақсы көремін.',
    ],
    collage: [
      'Бұл — менің мысығым.',
      'Оның аты — Мияу.',
      'Ол жұмсақ және сүйкімді.',
      'Біз оған сүт береміз, сипаймыз және онымен ойнаймыз.',
      'Мен өз мысығымды жақсы көремін!',
    ],
  },
  {
    slug: 'cow',
    animal: 'Сиыр',
    name: 'Ақмарал',
    colorClass: 'meadow',
    color: 'Ақ ала',
    sound: 'Мөңірейді',
    food: 'Шөп',
    home: 'Қора',
    care: 'Су беру',
    like: 'Жайлау',
    childAction: 'Бала Ақмаралға шөп береді.',
    bodyParts: [
      { id: 'head', label: 'Басы', file: 'head.png' },
      { id: 'horns', label: 'Мүйізі', file: 'ears.png' },
      { id: 'eyes', label: 'Көзі', file: 'eyes.png' },
      { id: 'legs', label: 'Аяғы', file: 'legs.png' },
      { id: 'tail', label: 'Құйрығы', file: 'tail.png' },
    ],
    road: [
      'Бұл — менің сиырым.',
      'Оның аты — Ақмарал.',
      'Ол шөп жейді.',
      'Біз оны күтеміз.',
      'Мен өз сиырымды жақсы көремін.',
    ],
    collage: [
      'Бұл — менің сиырым.',
      'Оның аты — Ақмарал.',
      'Ол сабырлы және пайдалы жануар.',
      'Біз оны шөппен қоректендіреміз, су береміз және күтеміз.',
      'Мен өз сиырымды жақсы көремін!',
    ],
  },
  {
    slug: 'horse',
    animal: 'Жылқы',
    name: 'Тұлпар',
    colorClass: 'sky',
    color: 'Қара',
    sound: 'Кісінейді',
    food: 'Пішен',
    home: 'Атқора',
    care: 'Тарау',
    like: 'Дала',
    childAction: 'Бала Тұлпарды тарайды.',
    bodyParts: [
      { id: 'head', label: 'Басы', file: 'head.png' },
      { id: 'mane', label: 'Жалы', file: 'ears.png' },
      { id: 'eyes', label: 'Көзі', file: 'eyes.png' },
      { id: 'legs', label: 'Аяғы', file: 'legs.png' },
      { id: 'tail', label: 'Құйрығы', file: 'tail.png' },
    ],
    road: [
      'Бұл — менің жылқым.',
      'Оның аты — Тұлпар.',
      'Ол шөп жейді.',
      'Біз оны суарамыз.',
      'Мен өз жылқымды жақсы көремін.',
    ],
    collage: [
      'Бұл — менің жылқым.',
      'Оның аты — Тұлпар.',
      'Ол жүйрік және әдемі.',
      'Біз оны суарамыз, шөп береміз және баптаймыз.',
      'Мен өз жылқымды жақсы көремін!',
    ],
  },
];

const makeSquareTiles = (seed: ChapterSeed): AudioTileData[] => {
  const labels = [
    'Кім?',
    '',
    'Түсі қандай?',
    'Денесінің бөліктері',
    'Дыбысы қандай?',
    'Не жейді?',
    'Қайда тұрады?',
    'Қалай күтеміз?',
    'Маған ұнайды, себебі...',
  ];

  const sentences = [
    `Бұл - ${seed.animal.toLowerCase()}.`,
    seed.childAction,
    `${seed.name} түсі - ${seed.color.toLowerCase()}.`,
    `${seed.name} дене мүшелерін көрсетеді.`,
    `${seed.name} ${seed.sound.toLowerCase()}.`,
    `${seed.name} ${seed.food.toLowerCase()} жақсы көреді.`,
    `${seed.name} ${seed.home.toLowerCase()} қасында тұрады.`,
    `${seed.name} күтімді жақсы көреді.`,
    `${seed.name} ${seed.like.toLowerCase()} ұнатады.`,
  ];

  return levelOneFiles.map((file, index) => ({
    id: file.replace('.mp3', ''),
    label: labels[index],
    sentence: sentences[index],
    image: image(seed.slug, imageNames[index], `${seed.animal}: ${labels[index]}`),
    audio: index === 1 ? '' : levelAudio(seed.slug, 'mnemosharshy', file),
  }));
};

const makeRoadTiles = (seed: ChapterSeed): AudioTileData[] =>
  seed.road.map((sentence, index) => ({
    id: `step-${index + 1}`,
    label: `${index + 1}-қадам`,
    sentence,
    image: image(seed.slug, imageNames[index], `${seed.animal}: ${index + 1}-қадам`),
    audio: levelAudio(seed.slug, 'mnemozhol', `step-${index + 1}.mp3`),
  }));

const makeCollageTiles = (seed: ChapterSeed): AudioTileData[] =>
  seed.collage.map((sentence, index) => ({
    id: `sentence-${index + 1}`,
    label: `${index + 1}-сөйлем`,
    sentence,
    image: image(seed.slug, `collage-${index + 1}.png`, `${seed.animal}: ${index + 1}-сөйлем`),
    audio: levelAudio(seed.slug, 'mnemocollage', `sentence-${index + 1}.mp3`),
  }));

const makeCollageImages = (seed: ChapterSeed): ImageAsset[] =>
  Array.from({ length: 6 }, (_, index) =>
    image(seed.slug, `collage-${index + 1}.png`, `${seed.animal}: коллаж ${index + 1}`),
  );

const makeBodyParts = (seed: ChapterSeed): BodyPartData[] =>
  seed.bodyParts.map(({ id, label, file }) => ({
    id,
    label,
    image: bodyImage(seed.slug, file, `${seed.animal}: ${label.toLowerCase()}`),
    audio: levelAudio(seed.slug, 'mnemosharshy', 'body-parts.mp3'),
  }));

export const chapters: ChapterData[] = seeds.map((seed) => ({
  slug: seed.slug,
  animal: seed.animal,
  name: seed.name,
  colorClass: seed.colorClass,
  image: {
    src: animalImage(seed.slug),
    fallback: fallback(seed.slug),
    alt: `${seed.name} ${seed.animal.toLowerCase()}`,
  },
  audio: levelAudio(seed.slug, 'mnemosharshy', 'who.mp3'),
  bodyParts: makeBodyParts(seed),
  levels: [
    {
      id: 'square',
      label: 'I деңгей',
      title: 'Мнемошаршы',
      shortTitle: 'Шаршы',
      audio: levelAudio(seed.slug, 'mnemosharshy', 'who.mp3'),
      tiles: makeSquareTiles(seed),
      story: makeSquareTiles(seed).map((tile) => tile.sentence),
    },
    {
      id: 'road',
      label: 'II деңгей',
      title: 'Мнеможол',
      shortTitle: 'Жол',
      audio: levelAudio(seed.slug, 'mnemozhol', 'step-1.mp3'),
      tiles: makeRoadTiles(seed),
      story: seed.road,
    },
    {
      id: 'collage',
      label: 'III деңгей',
      title: 'Мнемоколлаж',
      shortTitle: 'Коллаж',
      audio: levelAudio(seed.slug, 'mnemocollage', 'sentence-1.mp3'),
      tiles: makeCollageTiles(seed),
      story: seed.collage,
      images: makeCollageImages(seed),
    },
  ],
}));

export const navigationItems = [
  'Басты бет',
  'Тақырыптар',
  'Жаттығулар',
  'Деңгейлер',
  'Нәтижелер',
  'Таңдаулылар',
  'Параметрлер',
];
