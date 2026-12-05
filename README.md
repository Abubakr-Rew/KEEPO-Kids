# KEEPO Kids — лендинг

Next.js (App Router) + TypeScript + Tailwind CSS, статический экспорт.

## Как поменять тексты

Все тексты лежат в одном файле: `content.ts`. Вёрстку трогать не нужно.
Значения в `[КВАДРАТНЫХ СКОБКАХ]` — плейсхолдеры, на сайте они подсвечены жёлтым.
У контактов заполните `value` и `href`, например:

```ts
{ icon: "mail", label: "Почта", value: "hello@example.com", href: "mailto:hello@example.com" }
```

Пока `href` пустой, контакт показывается как плейсхолдер, а не как ссылка.

## Команды

```bash
npm install
npm run dev     # локально: http://localhost:3000
npm run build   # готовый сайт появится в папке out/
```

## Публикация

- **Vercel:** импортируйте репозиторий, настройки по умолчанию подойдут.
- **GitHub Pages:** соберите с адресом репозитория и опубликуйте папку `out/`:
  `NEXT_PUBLIC_BASE_PATH=/имя-репозитория npm run build`
