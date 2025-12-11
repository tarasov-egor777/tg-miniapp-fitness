# 🚀 Пошаговая инструкция: Развертывание Telegram Mini App БЕСПЛАТНО

Эта инструкция для тех, кто не разбирается в IT. Все шаги простые, просто следуйте по порядку.

## 📋 Что нам нужно (все бесплатно)

1. **Vercel** - для размещения webapp (бесплатно)
2. **Supabase** - база данных (бесплатный tier)
3. **n8n Cloud** - для workflow (бесплатный tier) ИЛИ n8n self-hosted
4. **Telegram Bot** - создается через BotFather (бесплатно)
5. **GitHub** - для хранения кода (бесплатно)

---

## ШАГ 1: Подготовка проекта

### 1.1. Установите Node.js

1. Откройте https://nodejs.org/
2. Скачайте LTS версию (рекомендуется)
3. Установите (просто нажимайте "Далее")
4. Проверьте установку: откройте терминал и выполните:
   ```bash
   node --version
   npm --version
   ```
   Должны показаться версии (например, v20.x.x)

### 1.2. Установите Git

1. Откройте https://git-scm.com/downloads
2. Скачайте для вашей ОС
3. Установите (все по умолчанию)
4. Проверьте: в терминале:
   ```bash
   git --version
   ```

### 1.3. Скопируйте проект

**Вариант A: Если проект уже на вашем компьютере**

Откройте терминал и перейдите в папку проекта:
```bash
cd /Users/tarasovegor/tg-miniapp-fitness-starter
```

**Вариант B: Если нужно скачать**

1. Откройте https://github.com
2. Создайте аккаунт (если нет)
3. Создайте новый репозиторий (New Repository)
4. Загрузите файлы проекта

---

## ШАГ 2: Настройка Supabase (База данных)

### 2.1. Создайте проект в Supabase

1. Откройте https://supabase.com
2. Нажмите **"Start your project"** или **"Sign up"**
3. Войдите через GitHub (проще всего)
4. Нажмите **"New Project"**
5. Заполните:
   - **Name**: `tg-miniapp-fitness` (любое имя)
   - **Database Password**: придумайте пароль (запишите!)
   - **Region**: выберите ближайший (например, `West EU`)
6. Нажмите **"Create new project"**
7. Подождите 2-3 минуты пока создается проект

### 2.2. Получите ключи Supabase

1. В проекте Supabase откройте **Settings** (шестеренка слева)
2. Откройте **API**
3. Скопируйте:
   - **Project URL** (например: `https://xxxxx.supabase.co`)
   - **anon public** ключ (длинная строка)
   - **service_role** ключ (тоже длинная строка, НЕ показывайте никому!)

### 2.3. Выполните миграции SQL

1. В Supabase откройте **SQL Editor** (иконка базы данных слева)
2. Нажмите **"New query"**
3. Откройте файл `infra/migrations/001_init.sql` из проекта
4. Скопируйте ВСЁ содержимое
5. Вставьте в SQL Editor
6. Нажмите **"Run"** (или Ctrl+Enter)
7. Повторите для `infra/migrations/002_vector_extension.sql` (если нужен векторный поиск)

✅ Готово! База данных настроена.

---

## ШАГ 3: Развертывание Webapp на Vercel (БЕСПЛАТНО)

### 3.1. Подготовьте проект

1. Откройте терминал в папке проекта
2. Перейдите в папку webapp:
   ```bash
   cd webapp
   ```
3. Установите зависимости:
   ```bash
   npm install
   ```
   Подождите пока установятся пакеты (1-2 минуты)

### 3.2. Создайте файл .env

1. В папке `webapp` создайте файл `.env` (просто текстовый файл)
2. Добавьте туда:
   ```env
   VITE_SUPABASE_URL=https://ваш-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=ваш-anon-ключ-из-supabase
   VITE_WEBHOOK_URL=https://ваш-n8n-instance.com/webhook
   VITE_MEAL_PLAN_PRICE=1990
   ```
   Замените на ваши значения из Supabase!

### 3.3. Загрузите на GitHub

1. Откройте https://github.com
2. Создайте новый репозиторий (если еще нет)
3. Назовите его `tg-miniapp-fitness`
4. НЕ ставьте галочки (не создавайте README)
5. Нажмите **"Create repository"**
6. В терминале выполните (замените YOUR_USERNAME на ваш GitHub username):
   ```bash
   cd /Users/tarasovegor/tg-miniapp-fitness-starter
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/tg-miniapp-fitness.git
   git push -u origin main
   ```
   Вас попросят ввести логин и пароль GitHub

### 3.4. Разверните на Vercel

1. Откройте https://vercel.com
2. Нажмите **"Sign Up"**
3. Войдите через GitHub
4. Нажмите **"Add New..."** → **"Project"**
5. Выберите ваш репозиторий `tg-miniapp-fitness`
6. Настройте проект:
   - **Framework Preset**: Vite
   - **Root Directory**: `webapp` (важно!)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
7. Нажмите **"Environment Variables"** и добавьте:
   - `VITE_SUPABASE_URL` = ваш URL из Supabase
   - `VITE_SUPABASE_ANON_KEY` = ваш anon ключ
   - `VITE_WEBHOOK_URL` = пока оставьте пустым (добавите после настройки n8n)
   - `VITE_MEAL_PLAN_PRICE` = `1990`
8. Нажмите **"Deploy"**
9. Подождите 2-3 минуты
10. Скопируйте URL (например: `https://tg-miniapp-fitness.vercel.app`)

✅ Webapp развернут! Запомните этот URL.

---

## ШАГ 4: Настройка Telegram Bot

### 4.1. Создайте бота

1. Откройте Telegram
2. Найдите [@BotFather](https://t.me/BotFather)
3. Отправьте команду `/newbot`
4. Введите имя бота (например: `My Fitness Bot`)
5. Введите username бота (должен заканчиваться на `bot`, например: `my_fitness_bot`)
6. Скопируйте **токен** (длинная строка типа `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)

### 4.2. Настройте Mini App

1. В BotFather отправьте `/newapp`
2. Выберите вашего бота
3. Введите название: `План питания`
4. Введите описание: `Персональный план питания`
5. Загрузите фото (опционально)
6. Введите **Web App URL**: вставьте URL из Vercel (из шага 3.4)
7. Нажмите **"Create"**

✅ Mini App настроен!

### 4.3. Получите Web App URL

1. В BotFather отправьте `/myapps`
2. Выберите ваше приложение
3. Скопируйте **Web App URL** (он будет использоваться в коде)

---

## ШАГ 5: Настройка n8n (Workflow)

### Вариант A: n8n Cloud (проще, но ограниченный бесплатный tier)

1. Откройте https://n8n.io
2. Нажмите **"Sign up"**
3. Войдите через GitHub
4. Создайте workspace
5. Нажмите **"Add workflow"**
6. Импортируйте `n8n/workflow-complete.json`:
   - Нажмите три точки (⋮) → **"Import from File"**
   - Выберите файл `workflow-complete.json`
7. Настройте credentials:
   - **Supabase**: добавьте ваш URL и Service Role ключ
   - **OpenAI** (если используете AI): добавьте API ключ
8. Настройте переменные окружения:
   - Откройте **Settings** → **Environment Variables**
   - Добавьте:
     - `SUPABASE_URL` = ваш URL
     - `SUPABASE_SERVICE_KEY` = ваш service role ключ
     - `TELEGRAM_BOT_TOKEN` = токен бота
9. Активируйте workflow (переключите тумблер **Active**)
10. Скопируйте **Production URL** webhook'а

### Вариант B: n8n Self-hosted (полностью бесплатно, но сложнее)

1. Установите Docker Desktop: https://www.docker.com/products/docker-desktop
2. Откройте терминал и выполните:
   ```bash
   docker run -it --rm \
     --name n8n \
     -p 5678:5678 \
     -v ~/.n8n:/home/node/.n8n \
     n8nio/n8n
   ```
3. Откройте http://localhost:5678
4. Создайте аккаунт
5. Импортируйте workflow как в варианте A
6. Для публичного доступа используйте ngrok:
   ```bash
   ngrok http 5678
   ```
   Скопируйте HTTPS URL (например: `https://xxxxx.ngrok.io`)

✅ n8n настроен! Запомните webhook URL.

---

## ШАГ 6: Обновление переменных окружения

### 6.1. Обновите Vercel

1. Откройте https://vercel.com
2. Выберите ваш проект
3. Откройте **Settings** → **Environment Variables**
4. Обновите `VITE_WEBHOOK_URL` на ваш n8n webhook URL
5. Нажмите **"Redeploy"**

### 6.2. Обновите n8n

1. В n8n откройте **Settings** → **Environment Variables**
2. Убедитесь, что все переменные заполнены:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_KEY`
   - `TELEGRAM_BOT_TOKEN`
   - `PDF_API_URL` (опционально, можно использовать `https://api.html2pdf.app/v1/generate`)

---

## ШАГ 7: Тестирование

### 7.1. Проверьте Mini App

1. Откройте Telegram
2. Найдите вашего бота
3. Откройте Mini App (кнопка внизу или команда `/start`)
4. Заполните анкету
5. Нажмите "Отправить"

### 7.2. Проверьте n8n

1. Откройте n8n
2. Откройте ваш workflow
3. Проверьте **Executions** (выполнения)
4. Должно быть видно выполнение с данными анкеты

### 7.3. Проверьте Supabase

1. Откройте Supabase
2. Откройте **Table Editor**
3. Проверьте таблицу `profiles` - должен быть новый профиль

---

## 🎉 Готово!

Теперь ваш Mini App работает! Пользователи могут:
1. Открыть бота в Telegram
2. Заполнить анкету
3. Оплатить (если настроили платежи)
4. Получить план питания

---

## ❓ Частые проблемы

### Проблема: "Cannot find module"

**Решение:** Выполните `npm install` в папке `webapp`

### Проблема: "Webhook not found"

**Решение:** Проверьте, что workflow активирован в n8n и URL правильный

### Проблема: "Supabase error"

**Решение:** Проверьте, что ключи правильные и миграции выполнены

### Проблема: "Vercel build failed"

**Решение:** Проверьте, что `Root Directory` = `webapp` в настройках Vercel

---

## 📞 Нужна помощь?

Если что-то не работает:
1. Проверьте логи в Vercel (Deployments → выберите deployment → View Function Logs)
2. Проверьте логи в n8n (Executions → выберите execution → посмотрите ошибки)
3. Проверьте логи в Supabase (Logs → посмотрите ошибки)

---

## 🎯 Краткая шпаргалка

1. ✅ Supabase: создали проект → выполнили миграции → скопировали ключи
2. ✅ GitHub: загрузили код
3. ✅ Vercel: подключили GitHub → настроили переменные → задеплоили
4. ✅ Telegram: создали бота → настроили Mini App
5. ✅ n8n: импортировали workflow → настроили credentials → активировали
6. ✅ Обновили переменные → протестировали

**ВСЁ БЕСПЛАТНО!** 🎉

