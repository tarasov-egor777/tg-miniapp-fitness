# 🎯 ИНСТРУКЦИЯ БЕЗ Node.js и Git

## ⚠️ Важно понять

Это React приложение - его **нужно собрать** перед использованием. Но **хорошая новость**: Vercel сделает это автоматически! Вам не нужно устанавливать Node.js на компьютер.

---

## ✅ ЧТО НУЖНО СДЕЛАТЬ (БЕЗ Node.js и Git)

### Вариант 1: Через веб-интерфейс GitHub (САМЫЙ ПРОСТОЙ!)

#### Шаг 1: Загрузите файлы на GitHub

1. Откройте https://github.com
2. Создайте аккаунт (если нет)
3. Создайте новый репозиторий (New Repository)
4. На странице репозитория нажмите **"uploading an existing file"**
5. Перетащите папки:
   - `webapp/` (ВСЯ папка)
   - `api/` (ВСЯ папка)
   - `infra/` (ВСЯ папка)
   - `n8n/` (ВСЯ папка)
   - Все `.md` файлы
   - Файл `.gitignore`
6. Внизу введите "Initial commit" → **"Commit changes"**

✅ Файлы на GitHub!

#### Шаг 2: Разверните на Vercel (Vercel сам соберет проект!)

1. Откройте https://vercel.com
2. Sign up через GitHub
3. **"Add New..."** → **"Project"**
4. Выберите ваш репозиторий
5. **ВАЖНО! Настройте:**
   - **Root Directory**: `webapp` ← ВАЖНО!
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build` (по умолчанию)
   - **Output Directory**: `dist` (по умолчанию)
6. **Environment Variables** → добавьте:
   ```
   VITE_SUPABASE_URL=ваш-url
   VITE_SUPABASE_ANON_KEY=ваш-ключ
   VITE_WEBHOOK_URL=ваш-webhook
   VITE_MEAL_PLAN_PRICE=1990
   ```
7. Нажмите **"Deploy"**
8. Подождите 2-3 минуты
9. **Vercel автоматически:**
   - Установит Node.js (на своих серверах)
   - Выполнит `npm install`
   - Выполнит `npm run build`
   - Задеплоит сайт

✅ Готово! Скопируйте URL.

---

### Вариант 2: Прямая загрузка на Netlify (ЕЩЕ ПРОЩЕ!)

#### Шаг 1: Соберите проект (нужен Node.js, но можно попросить друга)

Попросите кого-то с Node.js выполнить:
```bash
cd webapp
npm install
npm run build
```

После этого в папке `webapp/dist` будут готовые файлы.

#### Шаг 2: Загрузите на Netlify

1. Откройте https://netlify.com
2. Sign up
3. **"Add new site"** → **"Deploy manually"**
4. Перетащите ВСЮ папку `webapp/dist` в окно
5. Готово! Получите URL

---

## 🎯 РЕКОМЕНДУЮ: Вариант 1 (Vercel)

**Почему:**
- ✅ Не нужен Node.js на вашем компьютере
- ✅ Не нужен Git
- ✅ Vercel сам все соберет
- ✅ Автоматическое обновление при изменении кода
- ✅ Бесплатно

---

## 📋 ЧТО ЗАГРУЖАТЬ НА GITHUB

### ✅ ЗАГРУЖАЙТЕ:

```
✅ webapp/          ← ВСЯ папка (с src/, package.json и т.д.)
✅ api/             ← ВСЯ папка
✅ infra/           ← ВСЯ папка
✅ n8n/             ← ВСЯ папка
✅ README.md
✅ Все .md файлы
✅ .gitignore
```

### ❌ НЕ ЗАГРУЖАЙТЕ:

```
❌ node_modules/    ← Создается автоматически
❌ .env             ← Секретные файлы
❌ dist/            ← Создается при сборке
```

---

## 🚀 ПОШАГОВАЯ ИНСТРУКЦИЯ (БЕЗ Node.js)

### 1. GitHub (5 минут)

1. https://github.com → Sign up
2. New Repository → создайте
3. "uploading an existing file" → перетащите папки
4. Commit changes

### 2. Vercel (10 минут)

1. https://vercel.com → Sign up через GitHub
2. Add New Project → выберите репозиторий
3. **Root Directory**: `webapp` ← ВАЖНО!
4. Добавьте Environment Variables
5. Deploy

### 3. Telegram (3 минуты)

1. [@BotFather](https://t.me/BotFather) → `/newbot`
2. `/newapp` → укажите URL из Vercel

### 4. Supabase (5 минут)

1. https://supabase.com → New Project
2. SQL Editor → выполните миграции
3. Settings → API → скопируйте ключи

### 5. Обновите Vercel (2 минуты)

1. Settings → Environment Variables
2. Добавьте ключи Supabase
3. Redeploy

✅ Готово!

---

## 💡 ГЛАВНОЕ

**Вам НЕ нужен Node.js на компьютере!**

Vercel сам:
- Установит Node.js на своих серверах
- Выполнит `npm install`
- Выполнит `npm run build`
- Задеплоит сайт

Вы просто загружаете файлы на GitHub, а Vercel делает всё остальное!

---

## 📞 Если нужна помощь

Следуйте инструкции в **ЗАГРУЗКА_НА_GITHUB_И_VERCEL.md** - там всё пошагово!

