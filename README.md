<div align="center">

# Expense Tracker

<img src="public/favicon.svg" alt="Expense Tracker logo" width="64" height="64" />

**A personal spending tracker with monthly totals, search, and filters.**

`React` · `Vite` · `JavaScript` · `CSS`

[English](#english) · [Русский](#russian)

</div>

---
<a id="english"></a>

## English

### Overview

**Expense Tracker** is a lightweight personal expense tracker built with React.
Add spending records, search by comment, filter by month and category, and review monthly totals — all stored locally in the browser.

### Features

- Create, edit, and delete expenses
- Case-insensitive search by comment
- Combined month + category filters with one-click reset
- Newest-first date sorting
- Monthly totals and category breakdown
- Persistent storage via `localStorage`
- Empty states, inline validation, delete confirmation, toast feedback
- Responsive layout from **360px** to desktop

### Tech stack

| Layer | Choice |
|-------|--------|
| UI | React 19 |
| Bundler | Vite |
| Styling | Custom CSS |
| Storage | `localStorage` (`traty.expenses.v1`) |

### Getting started

**Requirements:** Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

```bash
npm run build    # production build
npm run preview  # preview the build locally
```

### Project structure

```text
src/
├── components/   # Form, list, filters, summary, dialogs
├── hooks/        # useExpenses — state + persistence
├── utils/        # Money, dates, validation, storage
├── App.jsx       # App shell & user flows
└── constants.js  # Categories & limits
```

### Data model

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique expense id |
| `amountKopeks` | `number` | Amount in kopecks (positive integer) |
| `category` | `string` | Groceries / Transport / Home / Health / Other |
| `spentAt` | `string` | Date in `YYYY-MM-DD` |
| `comment` | `string` | Optional note, up to 120 characters |

### Validation

- Amount is required, **> 0** and **≤ 1,000,000 ₽**
- At most two decimal places
- Date and category are required
- Comments are trimmed; max length 120

### Manual test scenarios

- Add an expense with `125,50` and a comment, then verify the list and monthly total.
- Edit the amount and category, then reload the page to check persistence.
- Search by comment, combine month and category filters, and reset them.
- Cancel a deletion, then confirm it and verify the totals update.
- Try an empty amount, `0`, `1,234`, and an amount above the limit. Verify the form shows an error.
- Select a period with no matching expenses and check the empty state.

### Scope

- No auth / accounts
- Expenses only (no income or transfers)
- Currency fixed to RUB
- Data stays in the browser

---

---

<a id="russian"></a>

## Русский

### О проекте

**Траты** — компактный трекер личных расходов на React.  
Записывайте траты, ищите по комментарию, фильтруйте по месяцу и категории, смотрите итоги за месяц. Данные сохраняются локально в браузере.

### Возможности

- Добавление, редактирование и удаление расходов
- Поиск по комментарию без учёта регистра
- Фильтры месяца и категории (работают вместе) + сброс
- Сортировка по дате: сначала новые
- Итог за месяц и суммы по категориям
- Сохранение в `localStorage`
- Пустые состояния, валидация, подтверждение удаления, уведомления
- Адаптивная вёрстка от **360px** до desktop

### Стек

| Слой | Решение |
|------|---------|
| UI | React 19 |
| Сборка | Vite |
| Стили | Собственный CSS |
| Хранение | `localStorage` (`traty.expenses.v1`) |

### Запуск

**Нужны:** Node.js 18+ и npm.

```bash
npm install
npm run dev
```

Откройте адрес из терминала (обычно `http://localhost:5173`).

```bash
npm run build    # production-сборка
npm run preview  # локальный просмотр сборки
```

### Структура

```text
src/
├── components/   # Форма, список, фильтры, статистика, диалоги
├── hooks/        # useExpenses — состояние + сохранение
├── utils/        # Деньги, даты, валидация, хранилище
├── App.jsx       # Оболочка приложения и сценарии
└── constants.js  # Категории и лимиты
```

### Модель данных

| Поле | Тип | Описание |
|------|-----|----------|
| `id` | `string` | Уникальный идентификатор |
| `amountKopeks` | `number` | Сумма в копейках (целое > 0) |
| `category` | `string` | Продукты / Транспорт / Дом / Здоровье / Другое |
| `spentAt` | `string` | Дата `YYYY-MM-DD` |
| `comment` | `string` | Необязательный комментарий, до 120 символов |

### Валидация

- Сумма обязательна, строго **> 0** и **≤ 1 000 000 ₽**
- Не больше двух знаков после запятой
- Дата и категория обязательны
- Комментарий обрезается по краям (`trim`), максимум 120 символов

### Ручная проверка сценариев

- Добавьте расход `125,50` с комментарием и проверьте список и итог за месяц.
- Измените сумму и категорию, затем обновите страницу и проверьте сохранение.
- Проверьте поиск по комментарию, совместную работу фильтров и их сброс.
- Отмените удаление, затем подтвердите его и проверьте пересчёт итогов.
- Проверьте пустую сумму, `0`, `1,234` и сумму выше лимита. Форма должна показать ошибку.
- Выберите период без подходящих расходов и проверьте пустое состояние.

### Ограничения

- Без входа и регистрации
- Только расходы (без доходов и переводов)
- Валюта — рубли
- Данные хранятся локально в браузере

---

---

## Author

Vyacheslav Panyuhin
