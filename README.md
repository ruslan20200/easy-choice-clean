# Easy Choice — Работа в Турции

Рефакторинг сайта easy-choice.kz с чистой архитектурой.

## Структура проекта

```
easy-choice-clean/
├── index.html              # Главная страница
├── css/
│   ├── base.css            # Базовые стили, переменные, шрифты
│   ├── layout.css          # Общие стили layout
│   └── sections/           # Стили по секциям
│       ├── header.css
│       ├── hero.css
│       ├── advantages.css
│       ├── tariffs.css
│       ├── services.css
│       ├── from-hotel.css
│       ├── about.css
│       ├── stats.css
│       ├── team.css
│       ├── partners.css
│       ├── contacts.css
│       ├── gallery.css
│       ├── footer.css
│       └── form.css
├── js/
│   └── main.js             # Основной JavaScript
└── assets/
    ├── fonts/              # Шрифты (Gotham, Futura)
    └── images/             # Изображения
```

## Секции сайта

1. **Header** — Навигация, логотип, соцсети (WhatsApp, Telegram)
2. **Hero** — Приветствие, фото Малики, CTA кнопка
3. **Advantages** — 3 преимущества (оформление, гарантия, поддержка)
4. **About Intro** — Краткое описание опыта
5. **Tariffs** — Тарифы для Турции, Черногории, Египта
6. **Services** — 8 услуг с иконками
7. **From Hotel** — 6 пунктов от работодателя
8. **About Detailed** — Подробнее о Малике
9. **Stats** — Статистика (7 лет, 11 специалистов, 2000+ клиентов)
10. **Team** — 4 члена команды
11. **Partners** — Логотипы отелей-партнеров
12. **Contacts** — Контактная информация
13. **Gallery** — Фотогалерея
14. **Footer** — Копирайт, ссылки

## CSS переменные

```css
--color-primary: #4AFF00;      /* Зеленый акцент */
--color-dark: #1a1a1a;         /* Темный фон */
--color-light: #ffffff;        /* Белый */
--color-gray: #f5f5f5;         /* Серый фон */
--color-blue: #4169E1;         /* Синий для цен */
```

## Шрифты

- **Gotham** — Основной шрифт (Bold, Light)
- **Futura** — Дополнительный шрифт

## Запуск локально

```bash
cd easy-choice-clean
python3 -m http.server 8080
```

Затем откройте http://localhost:8080

## Изменения относительно оригинала

### Что улучшено:
- ✅ Семантическая HTML разметка
- ✅ Модульная структура CSS (отдельные файлы для каждой секции)
- ✅ CSS переменные для цветов и шрифтов
- ✅ Чистый JavaScript без зависимостей от Tilda
- ✅ Понятные имена классов (BEM-подобные)
- ✅ Удален весь мусорный код Tilda

### Что сохранено:
- ✅ Визуальный дизайн 1-в-1
- ✅ Все изображения и иконки
- ✅ Шрифты
- ✅ Анимации и hover эффекты
- ✅ Адаптивность

## Контакты

- Email: easychoicekz@gmail.com
- Телефон: +7 700 020 55 70
- Адрес: г. Алматы, пр-кт Аль-Фараби, 17 к4Б, БЦ Нурлы-Тау, 2 этаж, офис 202а


## Google Sheets
https://docs.google.com/spreadsheets/d/1gGwqFvJ17vcIomNG8EgVTXvt3LD65nRWQFyhq2fr0zo/edit?usp=sharing

