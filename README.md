## Как запустить проект

### 1. Клонирование репозитория
```bash
git clone https://github.com/username/project-name.git
cd project-name
```
### 2.1. Установка зависимостей (frontend)
```bash
cd frontend
npm install
```

### 2.2. Настройка окружения (frontend)
Создать файл .env
```
VITE_BACKEND_HOST=localhost
VITE_BACKEND_PORT=8000
```

### 2.3. Запуск проекта (frontend)
```bash
npm run dev
```

### 3.1. Установка зависимостей (backend)
```bash
cd ..
python -m venv .venv
source .venv/bin/activate
cd backend
python -m pip install -r requirements.txt
```

### 3.2. Настройка окружения (backend)
Создать файл .env
```
APP_HOST="localhost"
APP_PORT="8000"
DEBUG="True"

MAIL_USERNAME="your_mail@gmail.com"
MAIL_PASSWORD="your password"
MAIL_PORT="587"

DEEPSEEK_API_KEY="your_api_key"
```

### 3.3. Запуск проекта (backend)
```bash
python main.py
```

## Стек технологий

### Frontend
- React 18
- TypeScript
- Vite
- TailwindCSS
- Axios

### Backend
- Python
- FastAPI

### AI
- OpenAI API
- Prompt engineering

---

## Как реализована форма
Форма отправки данных реализована через controlled components React.

Поток данных:
- Пользователь заполняет форму (title, description, role, stack)
- Данные сохраняются в state
- При отправке вызывается API-запрос через Axios
- Backend обрабатывает данные и формирует prompt для AI
- Ответ возвращается в формате JSON
- UI отображает результат в modal окне

Особенности реализации:
- валидация входных данных на фронтенде
- обработка loading / error состояний
- защита от пустых ответов API
- отображение результата через modal

## Использованные AI-инструменты
В проекте использовались:
- OpenAI API для генерации текстовых объяснений
- Prompt engineering для структурированных ответов

## Что делалось с помощью ИИ

AI использовался для:
- Формирования ReadMe описания
- Генерации технических описаний проектов
- Формулировки обязанностей в более профессиональном стиле
- Улучшения читаемости текста для портфолио
- Структурирования информации в JSON формат

## Что пришлось исправлять вручную
Несмотря на использование AI, потребовалась ручная доработка:

- Нормализация структуры JSON-ответов (AI иногда возвращал неполные данные)
- Исправление несоответствий полей (explanation vs summary)
- Улучшение prompt-ов для повышения стабильности ответов
- Корректировка формулировок для более естественного технического языка