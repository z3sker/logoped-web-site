# MHEMOSTORY файл нұсқаулығы

Бұл бумаға MHEMOSTORY альбомының суреттері мен дыбыстары салынады.

## Суреттер

Әр жануардың негізгі суреттерін өз бумасына салыңыз:

- `public/assets/mhemostory/images/dog/`
- `public/assets/mhemostory/images/cat/`
- `public/assets/mhemostory/images/cow/`
- `public/assets/mhemostory/images/horse/`

Әр жануарға мына файлдар керек:

- `animal.png`
- `child.png`
- `color.png`
- `body.png`
- `sound.png`
- `food.png`
- `home.png`
- `care.png`
- `like.png`
- `collage-1.png`
- `collage-2.png`
- `collage-3.png`
- `collage-4.png`
- `collage-5.png`
- `collage-6.png`

Дене мүшелерінің суреттерін жануар ішіндегі `body-parts` бумасына салыңыз.

Мысалы: `public/assets/mhemostory/images/dog/body-parts/`

Әр жануарға мына дене мүшелері керек:

- `head.png`
- `ears.png`
- `eyes.png`
- `legs.png`
- `tail.png`

## Дыбыстар

Дыбыс файлдары тек MP3 болуы керек.

I деңгей, Мнемошаршы:

`public/assets/mhemostory/audio/dog/mnemosharshy/`

Әр жануардың `mnemosharshy` бумасына мына файлдарды салыңыз:

- `who.mp3`
- `name.mp3`
- `color.mp3`
- `body-parts.mp3`
- `sound.mp3`
- `food.mp3`
- `home.mp3`
- `care.mp3`
- `like.mp3`

II деңгей, Мнеможол:

`public/assets/mhemostory/audio/dog/mnemozhol/`

Әр жануардың `mnemozhol` бумасына мына файлдарды салыңыз:

- `step-1.mp3`
- `step-2.mp3`
- `step-3.mp3`
- `step-4.mp3`
- `step-5.mp3`

III деңгей, Мнемоколлаж:

`public/assets/mhemostory/audio/dog/mnemocollage/`

Әр жануардың `mnemocollage` бумасына мына файлдарды салыңыз:

- `sentence-1.mp3`
- `sentence-2.mp3`
- `sentence-3.mp3`
- `sentence-4.mp3`
- `sentence-5.mp3`
- `sentence-6.mp3`

`dog` орнына керекті жануар бумасын таңдаңыз: `cat`, `cow`, `horse`.

## Жаңа жануар қосу

Жаңа жануар қосу үшін:

1. `public/assets/mhemostory/images/` ішінде жаңа жануар бумасын ашыңыз.
2. Сол буманың ішіне жоғарыдағы барлық PNG суреттерін салыңыз.
3. Сол буманың ішіне `body-parts` бумасын ашып, бес дене мүшесінің суретін салыңыз.
4. `public/assets/mhemostory/audio/` ішінде жаңа жануар бумасын ашыңыз.
5. Оның ішіне `mnemosharshy`, `mnemozhol`, `mnemocollage` бумаларын ашыңыз.
6. Әр деңгей бумасына жоғарыда көрсетілген MP3 файлдарын дәл сол атаумен салыңыз.
7. `src/data/chapters.ts` файлына жаңа жануардың мәтінін, атауын, сөйлемдерін және `slug` мәнін қосыңыз.

Файл атауларын өзгертпеңіз. Атаулар дәл сәйкес болса, сайт сурет пен дыбысты өзі табады.
