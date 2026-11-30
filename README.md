# Resume - Иван Мирошниченко

Личный сайт-резюме на **Vue 3 + Vite**.

## Возможности

- RU / EN переключатель
- Связный граф стека (клик по ноде подсвечивает связи)
- Пасхалка «Не деплоить» - panic-анимация CI
- Печать / PDF через кнопку «Скачать PDF» (`window.print`)

## Разработка

```bash
npm install
npm run dev
```

## Сборка и деплой (GitHub Pages)

```bash
npm run build
npm run deploy
```

В production `base` = `/resume/ru/` (см. `vite.config.js`).
Сайт: https://ban4ello.github.io/resume/ru/
