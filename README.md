# FateStoryShort

**FateStoryShort** — это веб-приложение для управления персонажами и событиями в ролевых играх (RPG). Проект включает в себя бэкенд на FastAPI и фронтенд на React (Vite), упакованные в Docker контейнеры.

## 🛠 Технологический стек

### Backend
- **Язык**: Python 3.11+
- **Фреймворк**: FastAPI
- **База данных**: PostgreSQL
- **ORM**: SQLAlchemy
- **Аутентификация**: OAuth2 (JWT)
- **Библиотеки**: Pydantic, Passlib, Python-Jose

### Frontend
- **Фреймворк**: React 18
- **Сборщик**: Vite
- **UI Библиотека**: Ant Design (antd)
- **Маршрутизация**: React Router DOM
- **HTTP Клиент**: Axios

### Инфраструктура
- **Контейнеризация**: Docker, Docker Compose

## 🚀 Запуск проекта

Для запуска проекта вам понадобятся установленные [Docker](https://www.docker.com/) и [Docker Compose](https://docs.docker.com/compose/).

1. **Клонируйте репозиторий:**
   ```bash
   git clone <repository-url>
   cd FateStoryShort
   ```

2. **Запустите контейнеры:**
   ```bash
   docker-compose up --build
   ```

   Эта команда соберет образы для бэкенда и фронтенда, запустит базу данных PostgreSQL и свяжет все сервисы.

3. **Доступ к приложению:**
   - **Frontend**: [http://localhost:5173](http://localhost:5173)
   - **Backend API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

## 📂 Структура проекта

```
FateStoryShort/
├── backend/            # Исходный код бэкенда (FastAPI)
│   ├── main.py         # Точка входа
│   ├── models.py       # Модели базы данных
│   ├── schemas.py      # Pydantic схемы
│   ├── crud.py         # Операции с БД
│   ├── auth.py         # Логика аутентификации
│   └── ...
├── frontend/           # Исходный код фронтенда (React + Vite)
│   ├── src/            # Компоненты и логика
│   ├── package.json    # Зависимости
│   └── ...
├── docker-compose.yml  # Конфигурация Docker Compose
└── .gitignore          # Игнорируемые файлы
```

## 🔧 Локальная разработка

Если вы хотите запустить сервисы по отдельности без Docker:

### Backend
1. Перейдите в папку `backend`.
2. Создайте виртуальное окружение и активируйте его.
3. Установите зависимости: `pip install -r requirements.txt`.
4. Убедитесь, что PostgreSQL запущен и доступен.
5. Запустите сервер: `uvicorn main:app --reload`.

### Frontend
1. Перейдите в папку `frontend`.
2. Установите зависимости: `npm install`.
3. Запустите сервер разработки: `npm run dev`.
