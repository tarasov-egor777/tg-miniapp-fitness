# 🚀 ИНСТРУКЦИЯ ДЛЯ ЧАЙНИКОВ: Загрузка на GitHub и Vercel

## 📦 Что нужно загрузить, а что НЕТ

### ✅ ЧТО ЗАГРУЖАТЬ на GitHub:

**ВСЕ эти папки и файлы:**
- ✅ `webapp/` - ВСЯ папка (это ваше приложение)
- ✅ `api/` - папка с backend
- ✅ `infra/` - папка с миграциями SQL
- ✅ `n8n/` - папка с workflow
- ✅ `README.md` - описание проекта
- ✅ Все `.md` файлы (инструкции)

### ❌ ЧТО НЕ ЗАГРУЖАТЬ:

**НЕ загружайте:**
- ❌ `node_modules/` - папка с зависимостями (создается автоматически)
- ❌ `.env` - файлы с ключами (секретные данные!)
- ❌ `dist/` - папка со сборкой (создается автоматически)
- ❌ `.git/` - служебная папка Git
- ❌ `*.log` - файлы логов

**Но это не страшно!** Git автоматически игнорирует эти файлы благодаря `.gitignore`.

---

## 🎯 ПОШАГОВАЯ ИНСТРУКЦИЯ

### ШАГ 1: Подготовка проекта (на вашем компьютере)

#### 1.1. Установите Node.js (если еще не установлен)

1. Откройте https://nodejs.org/
2. Скачайте LTS версию
3. Установите (просто "Далее" везде)
4. Проверьте: откройте терминал и выполните:
   ```bash
   node --version
   ```
   Должна показаться версия (например, v20.x.x)

#### 1.2. Соберите проект

Откройте терминал и выполните:

```bash
cd /Users/tarasovegor/tg-miniapp-fitness-starter/webapp
npm install
npm run build
```

После этого в папке `webapp/dist` будут готовые файлы.

---

### ШАГ 2: Создание GitHub репозитория

#### 2.1. Зарегистрируйтесь на GitHub

1. Откройте https://github.com
2. Нажмите **"Sign up"**
3. Заполните форму (email, пароль, username)
4. Подтвердите email

#### 2.2. Создайте новый репозиторий

1. Нажмите **"+"** в правом верхнем углу
2. Выберите **"New repository"**
3. Заполните:
   - **Repository name**: `tg-miniapp-fitness` (любое имя)
   - **Description**: `Telegram Mini App для планов питания`
   - **Public** (или Private - как хотите)
   - ❌ НЕ ставьте галочки (не создавайте README, .gitignore, license)
4. Нажмите **"Create repository"**

#### 2.3. Загрузите файлы через веб-интерфейс (САМЫЙ ПРОСТОЙ СПОСОБ!)

**Вариант A: Через веб-интерфейс GitHub (для чайников)**

1. На странице репозитория нажмите **"uploading an existing file"**
2. Откройте папку проекта на вашем компьютере
3. Перетащите ВСЕ папки и файлы (кроме `node_modules`, `.env`, `dist`):
   - Перетащите `webapp/`
   - Перетащите `api/`
   - Перетащите `infra/`
   - Перетащите `n8n/`
   - Перетащите все `.md` файлы
   - Перетащите `.gitignore` (если есть)
4. Внизу страницы введите: **"Initial commit"**
5. Нажмите **"Commit changes"**

✅ Готово! Файлы загружены на GitHub.

**Вариант B: Через терминал (если установлен Git)**

```bash
cd /Users/tarasovegor/tg-miniapp-fitness-starter
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ВАШ_USERNAME/tg-miniapp-fitness.git
git push -u origin main
```

Замените `ВАШ_USERNAME` на ваш GitHub username!

---

### ШАГ 3: Развертывание на Vercel

#### 3.1. Зарегистрируйтесь на Vercel

1. Откройте https://vercel.com
2. Нажмите **"Sign Up"**
3. Выберите **"Continue with GitHub"**
4. Разрешите доступ к GitHub

#### 3.2. Импортируйте проект

1. Нажмите **"Add New..."** → **"Project"**
2. Найдите ваш репозиторий `tg-miniapp-fitness`
3. Нажмите **"Import"**

#### 3.3. Настройте проект

**ВАЖНО! Заполните эти настройки:**

1. **Framework Preset**: выберите **"Vite"**
2. **Root Directory**: введите `webapp` (важно!)
3. **Build Command**: оставьте `npm run build` (по умолчанию)
4. **Output Directory**: введите `dist` (по умолчанию)

#### 3.4. Добавьте переменные окружения

1. Нажмите **"Environment Variables"**
2. Добавьте каждую переменную (кнопка "Add"):

   ```
   Имя: VITE_SUPABASE_URL
   Значение: https://ваш-project.supabase.co
   ```

   ```
   Имя: VITE_SUPABASE_ANON_KEY
   Значение: ваш-anon-ключ-из-supabase
   ```

   ```
   Имя: VITE_WEBHOOK_URL
   Значение: https://ваш-n8n-instance.com/webhook
   ```
   (Пока можете оставить пустым, добавите после настройки n8n)

   ```
   Имя: VITE_MEAL_PLAN_PRICE
   Значение: 1990
   ```

3. Для каждой переменной выберите **"Production"**, **"Preview"**, **"Development"** (все три)

#### 3.5. Задеплойте

1. Нажмите **"Deploy"**
2. Подождите 2-3 минуты
3. Когда увидите **"Ready"** - нажмите на ссылку
4. Скопируйте URL (например: `https://tg-miniapp-fitness.vercel.app`)

✅ Ваш сайт работает!

---

### ШАГ 4: Настройка Telegram Bot

1. Откройте Telegram
2. Найдите [@BotFather](https://t.me/BotFather)
3. Отправьте `/newbot`
4. Введите имя бота
5. Введите username (должен заканчиваться на `bot`)
6. Скопируйте **токен** (длинная строка)

#### Настройка Mini App:

1. В BotFather отправьте `/newapp`
2. Выберите вашего бота
3. Введите название: `План питания`
4. Введите описание: `Персональный план питания`
5. Загрузите фото (опционально)
6. Введите **Web App URL**: вставьте URL из Vercel (из шага 3.5)
7. Нажмите **"Create"**

✅ Mini App настроен!

---

### ШАГ 5: Настройка Supabase

1. Откройте https://supabase.com
2. Sign up через GitHub
3. **New Project** → заполните → Create
4. Подождите 2-3 минуты
5. **Settings** → **API** → скопируйте:
   - Project URL
   - anon public ключ
   - service_role ключ
6. **SQL Editor** → **New query**
7. Откройте файл `infra/migrations/001_init.sql` из проекта
8. Скопируйте ВСЁ содержимое
9. Вставьте в SQL Editor
10. Нажмите **"Run"**

✅ База данных готова!

---

### ШАГ 6: Обновление переменных в Vercel

1. Откройте Vercel
2. Выберите ваш проект
3. **Settings** → **Environment Variables**
4. Обновите `VITE_SUPABASE_URL` и `VITE_SUPABASE_ANON_KEY` на реальные значения из Supabase
5. Нажмите **"Redeploy"** (три точки → Redeploy)

---

## 📋 ЧЕКЛИСТ: Что должно быть готово

- [ ] GitHub репозиторий создан и файлы загружены
- [ ] Vercel проект создан и задеплоен
- [ ] URL из Vercel работает (открывается в браузере)
- [ ] Telegram бот создан
- [ ] Mini App настроен в BotFather
- [ ] Supabase проект создан
- [ ] Миграции SQL выполнены
- [ ] Переменные окружения в Vercel заполнены
- [ ] Mini App открывается в Telegram

---

## 🎯 КРАТКАЯ ШПАРГАЛКА

```
1. GitHub: создать репозиторий → загрузить файлы
2. Vercel: Import from GitHub → настроить (Root: webapp) → добавить переменные → Deploy
3. Supabase: создать проект → выполнить SQL → скопировать ключи
4. BotFather: создать бота → создать Mini App → указать URL из Vercel
5. Vercel: обновить переменные → Redeploy
```

---

## ❓ Частые вопросы

**Q: Где взять ключи Supabase?**  
A: Supabase → Settings → API → скопируйте URL и ключи

**Q: Что такое Root Directory?**  
A: Это папка `webapp` - там находится ваше приложение

**Q: Как обновить сайт после изменений?**  
A: Загрузите новые файлы на GitHub → Vercel автоматически обновит сайт

**Q: Где найти URL сайта?**  
A: В Vercel на странице проекта - там будет ссылка типа `https://xxx.vercel.app`

---

## 🎉 Готово!

Теперь ваш Mini App работает в интернете! Откройте бота в Telegram и протестируйте.

