## 📂 Loyiha strukturasi

Loyiha strukturasi zamonaviy frontend frameworklarga (React, Vue) o‘xshash, ammo butunlay Vanilla JS’da yozilgan.

## 🚀 Texnologiyalar

- **Vanilla JS (ES Modules)** — hech qanday framework ishlatilmagan.
- **Vite** — tezkor dev server va build uchun.
- **Hash-based Routing** — `window.location.hash` orqali yo‘llar boshqariladi.
- **Dynamic Import** — sahifalar `import()` yordamida kerak paytda yuklanadi.

## ⚡️ Nega Vite?

- Tezkor dev server (HMR bilan)
- Build paytida kodni minify va optimizatsiya qiladi, Webpack yoki Rollup kabi config yozishga ehtiyoj yo‘q
- Vanilla JS bilan ham mos va hozirda eng yaxshi rivojlanib kelayotgan build tool

## 🔀 Routing

- **Hash-based routing** (`#/welcome`, `#/auth/sign-up`)
- `window.location.hash` va `hashchange` eventlariga asoslangan
- Server konfiguratsiyasi kerak emas, 404 muammo chiqmaydi

## 🧩 Komponentlar

- `b()` yordamchi funksiyasi bilan DOM elementlar quriladi
- UI elementlar (`Button`, `Select`, `SVG`) modular tarzda yozilgan

## 📂 Strukturasi

## Loyiha Strukturasi

```text
project/
├── public/          # Statik fayllar (favicon, manifest va h.k.)
├── src/
│   ├── assets/      # Rasmlar, CSS, SVG
│   ├── components/  # Qayta ishlatiladigan UI komponentlar
│   ├── pages/       # Sahifalar
│   ├── core/        # Asosiy tizim (masalan, router.js)
│   └── utils/       # Yordamchi funksiyalar
└── index.html



## 📦 Ishga tushirish

```bash
git clone https://github.com/lazywk/fb.git
cd fb
npm install
npm run dev    # dev server
```

## 📦 Build va Production da ishga tushurish

```bash
npm run build  # production build
npm run preview
```
