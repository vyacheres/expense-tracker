# Траты / Expense Tracker

<p align="center">
  <img src="public/favicon.svg" alt="Траты logo" width="72" height="72" />
</p>

<p align="center">
  <strong>Track everyday spending. Search, filter, and see where your money goes.</strong>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img alt="License" src="https://img.shields.io/badge/License-MIT-1B4332?style=for-the-badge" />
</p>

---

## English

### Overview

**Траты** is a lightweight personal expense tracker built with React.  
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

### Scope

- No auth / accounts
- Expenses only (no income or transfers)
- Currency fixed to RUB
- Data stays in the browser

---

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

### Ограничения

- Без входа и регистрации
- Только расходы (без доходов и переводов)
- Валюта — рубли
- Данные хранятся локально в браузере

---

## Author

**Vyacheslav Panyuhin**

---

<p align="center">
  <sub>Built with React · Vite</sub>
</p>
