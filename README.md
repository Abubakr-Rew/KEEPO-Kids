# KEEPO Kids — лендинг

Next.js (App Router) + TypeScript + Tailwind CSS, статический экспорт.

## Как поменять тексты

Все тексты лежат в одном файле: `content.ts`. Вёрстку трогать не нужно.
Значения в `[КВАДРАТНЫХ СКОБКАХ]` — плейсхолдеры, на сайте они подсвечены голубой плашкой.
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

Сайт развёрнут на **Vercel**: https://keepo-kids.vercel.app/ — каждый пуш в `main` публикуется автоматически.
Ссылка на картинку превью (Open Graph) берёт домен из Vercel сама. Если подключите свой домен,
задайте в Vercel переменную `NEXT_PUBLIC_SITE_URL`, например `https://keepo.kg`.
