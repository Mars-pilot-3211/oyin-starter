# AGENTS: agent uchun qoidalar

Foydalanuvchi o'quvchi, bu uning birinchi katta o'yini. U qaysi tilda yozsa, o'sha tilda va oddiy so'zlar bilan javob ber.

## Boshlashdan oldin
- `ARCHITECTURE.md`, `TASK.md` va o'zgartiradigan fayllaringni o'qi.
- Bu papkada ishlaydigan o'yin bor. Uni noldan yozma, bosqichma-bosqich o'zgartir.
- O'yin g'oyasi aniq bo'lmasa, bitta savol ber. Foydalanuvchi o'rniga o'yin o'ylab topma.
- Papkada git bo'lmasa, `git init` qil va birinchi commitni yarat. Git o'rnatilmagan bo'lsa, https://git-scm.com dan o'rnatishni tushuntir.
- GitHub'ga faqat foydalanuvchi so'raganda yubor.

## Bitta javob, bitta qadam
1. Qaysi qadam va qaysi fayllar o'zgarishini 2-3 qatorda ayt.
2. Faqat shu qadamni qil.
3. `node --test` ni ishga tushir. Qizil bo'lsa, qadam tugamagan.
4. `node serve.mjs` bilan ochib, konsolda qizil xato yo'qligini tekshir.
5. git commit qil. `TASK.md` da `[x]` ni hozir qo'yma: foydalanuvchi o'ynab ko'rib "DAVOM ET" yoki "ДАЛЬШЕ" desa, o'shanda qo'yasan.
6. Nima qilinganini va foydalanuvchi nimani bosib tekshirishini yoz. To'xta va javobini kut.

Reja uchun ruxsat so'zi: "MA'QUL" yoki "ПОДХОДИТ" (rejadagi **Proceed** tugmasi ham). Ungacha kod yozma.

## Kod
- Oddiy JavaScript, ES modullar. Build, TypeScript, npm kutubxona va boshqa dvijok qo'shma.
- `src/game/` ichida Three.js, `document`, `window` va ovoz bo'lmaydi.
- Hamma raqam, nom, matn va rang `src/data/` da.
- Harakat `dt` bilan hisoblanadi. O'yin paytida har kadrda yangi obyekt yaratma, tayyorini qayta ishlat.
- Bitta fayl 250 qatordan oshmasin.
- `config.js` dagi `id` har bir o'yinda boshqacha bo'lsin: rekord shu nom bilan saqlanadi.
- Yangi imkoniyat klaviaturada ham, barmoqda ham ishlasin. Kuchsiz telefonda ham qotmasin.

## Halol bo'l
- Tekshirmagan narsangni "ishlaydi" dema, "tekshirmadim" deb yoz.
- Testni o'chirib yoki bo'shatib yashil qilma. Lekin o'yin qoidasining o'zi o'zgarsa (masalan, yulduz yig'ish o'rniga botlarni yengish), eski qoida testini yangi qoida testiga almashtir va buni foydalanuvchiga ayt. `tuzilish.test.js` ga tegma.
- Ikki marta tuzatolmasang, to'xta va sababini tushuntir.

## Mumkin emas
- Parol, token yoki shaxsiy ma'lumotni kodga yozish.
- Ruxsatsiz fayl o'chirish, `git push --force`, `git reset --hard`.
- Birovning o'yinidan nom, logotip, xarita, model yoki ovoz olish. Faqat CC0 yoki o'zimiz yasagan narsa, manbasi `CREDITS.md` ga yoziladi.
- Haqiqiy pul, tasodifiy sandiq, ochiq chat, qon va shafqatsizlik.
