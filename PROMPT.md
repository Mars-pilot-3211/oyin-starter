# PROMPT: o'z o'yiningni shu yerdan boshla

1. Pastdagi matnni nusxala.
2. `[ ]` ichini o'zingga moslab to'ldir. Bilmasang, `[bilmayman]` deb yoz: agent o'zi 2 ta variant taklif qiladi.
3. Antigravity'da shu papkani och. Xabar maydoniga avval `/plan` deb yoz, keyin matnni tashla.
4. Agent reja ko'rsatadi. Yoqsa, `MA'QUL` deb yoz yoki **Proceed** ni bos.

Boshqa agent (masalan, VS Code'dagi Copilot) bilan ham ishlaydi: `/plan` bo'lmasa, matnning o'zini tashla.

## Asosiy prompt (o'zbekcha)

```
Sen tajribali o'yin dasturchisisan va mening ustozimsan. Men o'quvchiman, bu mening birinchi katta o'yinim. Men bilan o'zbekcha, oddiy so'zlar bilan gaplash.

MENING O'YINIM
- Nomi: [O'YIN NOMI]
- Janri: [shuter / poyga / horror / taykun / platformer / boshqa]
- Bitta gapda: o'yinchi [KIM] bo'lib, [QAYERDA] [NIMA QILADI], maqsadi [NIMA].
- Ko'rinishi: [neon / multik / kosmos / qorong'i], asosiy ranglar: [3 TA RANG]
- O'yinchining 3 ta harakati: [1], [2], [3]
- Nima xalaqit beradi: [DUSHMAN / VAQT / TUZOQ / RAQIB]
- Qachon yutadi: [SHART]. Qachon yutqazadi: [SHART]
- Boshqa o'yinlarda yo'q bitta narsa: [MENING G'OYAM]
- Ilhom olgan o'yinim: [O'YIN]. Faqat o'ynash hissini olamiz. Uning nomi, logotipi, xaritasi, modellari va ovozlarini olmaymiz.

ISHLASH TARTIBI
1. Avval AGENTS.md, ARCHITECTURE.md va TASK.md ni to'liq o'qi. Bu papkada ishlaydigan tayyor o'yin bor. Uni noldan yozma, mening o'yinimga aylantir.
2. Menga savollar ber: bittadan, jami 5 tadan ko'p emas. "Bilmayman" desam, 2 ta variant taklif qil.
3. Javoblarimdan keyin TASK.md ni mening o'yinimga moslab yangila va qisqa reja ko'rsat. Men "MA'QUL" deb yozmagunimcha kod yozma.
4. Bitta javobda bitta qadam qil. Har qadamdan keyin o'yin ochilsin va uni o'ynash mumkin bo'lsin.
5. Qadam oxirida 3 qatorda yoz: nima qilding, qaysi fayllar o'zgardi, men nimani bosib tekshiray. Keyin to'xta.
6. Men "DAVOM ET" deb yozmagunimcha keyingi qadamga o'tma.
7. O'zing tekshirmagan narsani "ishlaydi" dema. Ikki marta tuzatolmasang, to'xta va muammoni tushuntir.

Hozir 1 va 2-ishni qil: fayllarni o'qi va birinchi savolingni ber.
```

## Janrni tanla: nima nimaga aylanadi

Tayyor o'yinda robot yulduz yig'adi va dushmandan qochadi. Sening o'yiningda:

| Janr | O'yinchi | Asosiy harakat | Xavf | 1-daraja uchun yetarli |
|---|---|---|---|---|
| Shuter | jangchi yoki robot | nishonga otish | botlar | 1 qurol, 1 xarita, 5 ta bot |
| Poyga | mashina | gaz, burilish, turbo | raqiblar va vaqt | 1 trassa, 1 mashina, 3 ta raqib |
| Horror | fonarli odam | yashirinish, kalit topish | bitta maxluq | 1 uy, 3 ta kalit, 1 ta chiqish |
| Taykun | do'kon egasi | sotish, yaxshilash | pul va vaqt | 1 do'kon, 5 ta yaxshilash |
| Platformer | qahramon | sakrash | tikan, chuqurlik | 1 daraja, 10 ta tanga |

Birinchi versiya kichik bo'lsin, lekin oxirigacha ishlasin. Do'sting 2 daqiqa o'ynab "yana bir marta" desa, yutding. Shundan keyin kattalashtir.

## Yordamchi promptlar

| Qachon | Nima deb yozasan |
|---|---|
| Reja yoqdi, kod yozishni boshlasin | `MA'QUL` |
| Qadamni o'ynab ko'rdim, hammasi joyida | `DAVOM ET` |
| Xato chiqdi | `Xato chiqdi: [XATO MATNI]. Men [NIMA QILGANDIM]. Avval sababini 2 gapda ayt, keyin faqat shu xatoni tuzat.` |
| Boshqacha ishlayapti | `[NIMA] bo'lishi kerak edi, lekin [NIMA] bo'lyapti. Boshqa joyga tegma, shuni to'g'rila.` |
| Telefonda yomon | `Telefonda [NIMA] ishlamayapti. Barmoq bilan boshqaruvni tekshir, klaviatura buzilmasin.` |
| Sekin ishlayapti | `O'yin qotyapti. Nima sekinlashtirayotganini top va kuchsiz telefon uchun yengillashtir.` |
| Chiroyliroq kerak | `Qoidalarga tegma. Faqat view/ va ui/ ni o'zgartir: [NIMA CHIROYLI BO'LSIN].` |
| Internetga chiqaraman | `O'yinimni GitHub'dagi repomga yubor. Repo havolasi: [HAVOLA].` |
| Buzilib qoldi | `Oxirgi ishlagan commitga qaytishimga yordam ber. Avval nima o'chishini ayt, "HA" desam bajar.` |

---

## Основной промт (на русском)

Скопируй и замени всё в `[ ]` на своё. Не знаешь — напиши `[не знаю]`: агент предложит 2 варианта. В Antigravity сначала напиши `/plan`, потом вставь текст. План понравился — напиши `ПОДХОДИТ` или нажми **Proceed**.

```
Ты опытный разработчик игр и мой наставник. Я ученик, это моя первая большая игра. Говори со мной по-русски, простыми словами.

МОЯ ИГРА
- Название: [НАЗВАНИЕ]
- Жанр: [шутер / гонки / хоррор / тайкун / платформер / другое]
- Одной фразой: игрок — это [КТО], он [ГДЕ] [ЧТО ДЕЛАЕТ], его цель [КАКАЯ].
- Стиль: [неон / мультик / космос / мрачный], главные цвета: [3 ЦВЕТА]
- 3 действия игрока: [1], [2], [3]
- Что мешает: [ВРАГ / ВРЕМЯ / ЛОВУШКА / СОПЕРНИК]
- Победа, когда: [УСЛОВИЕ]. Поражение, когда: [УСЛОВИЕ]
- Чего нет в других играх: [МОЯ ИДЕЯ]
- Игра, которая вдохновила: [ИГРА]. Берём только ощущение от игры. Название, логотип, карты, модели и звуки не берём.

КАК РАБОТАЕМ
1. Сначала полностью прочитай AGENTS.md, ARCHITECTURE.md и TASK.md. В папке уже есть рабочая игра. Не пиши с нуля, а преврати её в мою.
2. Задай мне вопросы: по одному, всего не больше 5. Если скажу «не знаю», предложи 2 варианта.
3. После моих ответов перепиши TASK.md под мою игру на русском и покажи короткий план. Пока я не напишу «ПОДХОДИТ», код не пиши.
4. Один ответ — один шаг. После каждого шага игра открывается и в неё можно играть.
5. В конце шага напиши 3 строки: что сделано, какие файлы изменены, что мне нажать для проверки. Потом остановись.
6. Не переходи к следующему шагу, пока я не напишу «ДАЛЬШЕ».
7. Не говори «работает», если сам не проверил. Не получилось исправить два раза — остановись и объясни проблему.

Сейчас сделай пункты 1 и 2: прочитай файлы и задай первый вопрос.
```

### Что писать дальше

| Когда | Что написать |
|---|---|
| План понравился | `ПОДХОДИТ` |
| Шаг проверил, всё работает | `ДАЛЬШЕ` |
| Вышла ошибка | `Ошибка: [ТЕКСТ ОШИБКИ]. Я [ЧТО ДЕЛАЛ]. Сначала объясни причину в 2 предложениях, потом исправь только её.` |
| Работает не так | `Должно быть [ЧТО], а получается [ЧТО]. Исправь только это, остальное не трогай.` |
| Плохо на телефоне | `На телефоне не работает [ЧТО]. Проверь управление пальцем, клавиатуру не сломай.` |
| Тормозит | `Игра тормозит. Найди причину и облегчи игру для слабого телефона.` |
| Хочу красивее | `Правила не трогай. Меняй только view/ и ui/: [ЧТО СДЕЛАТЬ КРАСИВЕЕ].` |
| Выкладываю в интернет | `Отправь мою игру в мой репозиторий на GitHub. Ссылка: [ССЫЛКА].` |
| Всё сломалось | `Помоги вернуться к последнему рабочему коммиту. Сначала скажи, что удалится. Напишу «ДА» — делай.` |

Таблица жанров выше, на узбекском. Что добавить в код для твоего жанра, написано в [ARCHITECTURE.md](ARCHITECTURE.md), раздел 5.
