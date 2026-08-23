# CS2 Guide — лендинг

Одностраничная страница-визитка для продажи платного CS2-гайда (PDF, 990 ₽, автовыдача через Продамус).

[Живой деплой (GitHub Pages)](https://timbesolov.github.io/cs2-guide/)

> Скриншот превью: откройте страницу в браузере и сохраните снимок как `preview.jpg`
> в корне репозитория — README подхватит его, а в `index.html` раскомментируйте
> строку `og:image`.

## Что внутри

- Статическая страница **без фреймворков и без сборщика**: `index.html` + `styles.css` + `main.js`.
- **CSS-only радар** в hero: конический градиент для развёртки, кольца, перекрестие, ping-метки «объектов» — ни одного изображения.
- **Self-hosted шрифты**: woff2 (Oswald, Inter, JetBrains Mono) из Fontsource, только подсети cyrillic + latin — страница не зависит от Google Fonts.
- **Progressive enhancement**: без JS страница полностью рабочая; JS добавляет scroll-reveal, rank-прогрессбар (Silver → Global, синхронизирован со скроллом) и хук под аналитику.
- **Доступность**: семантические `header/main/footer`, `:focus-visible`, контраст текста ≥ 4.5:1, `prefers-reduced-motion`, тач-таргеты ≥ 44px, `safe-area-inset` под «чёлки» iPhone.
- **Мелочи**: инлайн-SVG favicon, `::selection` в бренд-цвет, `tabular-nums` на ценах, `theme-color`, Open Graph.

## Структура

```
index.html   разметка + meta/OG + инлайн-SVG favicon
styles.css   вся стилистика (custom properties, один брейкпоинт 860px)
main.js      reveal, rank-HUD, год, хук аналитики (~90 строк, vanilla)
fonts.css    @font-face (woff2, cyrillic + latin)
fonts/       22 woff2-файла (320 КБ, браузер качает только нужные подсети)
```

## Запуск

Файлы статические — откройте `index.html` в браузере, либо:

```sh
npx serve .
```

## Подключение оплаты

Инструкция в HTML-комментарии в секции `#buy`: вставить платёжную ссылку Продамуса
вместо плейсхолдера `https://ВАШ-МАГАЗИН.payform.ru/` (либо подключить JS-виджет).

## Примечание по «зачёркнутому» оглавлению

Разделы II/III размыты через CSS `filter: blur()` — это маркетинговый приём
(«закрыто после покупки»). Текст при этом остаётся в HTML-исходнике; для боевого
продукта стоит показывать реальный превью или убирать названия из разметки.

## Деплой

`.github/workflows/deploy.yml` — деплой на GitHub Pages при пуше в `main`.

## License

MIT — см. [LICENSE](LICENSE).
