# Citizens Registry Portal

Высокопроизводительное веб-приложение для управления и визуализации крупномасштабных данных о гражданах (100 000+ записей).

---

## Технологический стек

- **Инструмент сборки**: Vite
- **UI-фреймворк**: React 19 (JavaScript)
- **Библиотека компонентов**: Material-UI v9
- **Архитектура**: Feature-Sliced Design (FSD)
- **Графики**: Recharts
- **Маршрутизация**: React Router DOM v7
- **Стилизация**: Emotion (через MUI)

---

## Требования

- [Node.js](https://nodejs.org/) v18+
- npm

---

## Установка и запуск

### 1. Установка зависимостей

```bash
npm install
```

### 2. Генерация mock-данных

Сгенерируйте тестовые данные (10 000 записей граждан):

```bash
npm run generate-data
```

Это создаст файл `public/mock-data.json` с тестовыми данными.

### 3. Запуск dev-сервера

```bash
npm run dev
```

Приложение запустится на `http://localhost:5173`.

### 4. Сборка для продакшена

```bash
npm run build
```

### 5. Предпросмотр продакшен-сборки

```bash
npm run preview
```

---

## Структура проекта (FSD)

```
Citizens-Registration/
├── public/
│   └── mock-data.json              # Сгенерированные тестовые данные
├── scripts/
│   └── generate-mock-data.mjs      # Скрипт генерации mock-данных
├── src/
│   ├── app/                        # Слой приложения
│   │   ├── providers/              # Провайдеры контекста (Theme, Data)
│   │   └── App.jsx                 # Корневой компонент
│   ├── pages/                      # Слой страниц
│   │   ├── dashboard/              # Страница панели управления
│   │   │   ├── ui/                 # UI компоненты страницы
│   │   │   └── model/              # Бизнес-логика (useDashboardData)
│   │   └── citizens-registry/      # Страница реестра граждан
│   │       ├── ui/                 # UI компоненты страницы
│   │       └── model/              # Бизнес-логика (useCitizensData, useFilters)
│   ├── widgets/                    # Слой виджетов
│   │   ├── sidebar-menu/           # Боковое меню навигации
│   │   ├── dashboard-stats/        # Статистические виджеты и графики
│   │   ├── citizens-table/         # Виртуализированная таблица граждан
│   │   └── citizen-card/           # Детальная карточка гражданина
│   ├── features/                   # Слой функций
│   │   ├── filter-citizens/        # Функция фильтрации граждан
│   │   ├── search-citizens/        # Функция полнотекстового поиска
│   │   └── sort-citizens/          # Функция сортировки
│   ├── entities/                   # Слой сущностей
│   │   ├── citizen/                # Модель гражданина
│   │   ├── education/              # Модель образования
│   │   ├── employment/             # Модель занятости
│   │   └── family-member/          # Модель члена семьи
│   └── shared/                     # Слой общих ресурсов
│       ├── ui/                     # Переиспользуемые UI-компоненты
│       │   ├── Input/              # Компонент ввода
│       │   ├── Select/             # Компонент выбора
│       │   ├── DatePicker/         # Компонент выбора даты
│       │   ├── FormField/          # Универсальное поле формы
│       │   ├── VirtualizedTable/   # Виртуализированная таблица
│       │   ├── LoadingSpinner/     # Индикатор загрузки
│       │   └── ErrorMessage/       # Сообщение об ошибке
│       └── lib/                    # Утилиты и хелперы
│           ├── mockDataGenerator.js # Генератор тестовых данных
│           └── utils/              # Вспомогательные функции
├── index.html                      # HTML-шаблон
├── vite.config.js                  # Конфигурация Vite
└── package.json                    # Зависимости и скрипты
```
