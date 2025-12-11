# 🚀 Развертывание на Яндекс.Хостинге

## Вариант 1: Яндекс.Хостинг (простой способ)

### Шаг 1: Подготовка файлов

1. Откройте терминал в папке проекта:
   ```bash
   cd /Users/tarasovegor/tg-miniapp-fitness-starter/webapp
   ```

2. Создайте файл `.env` с вашими ключами:
   ```env
   VITE_SUPABASE_URL=https://ваш-project.supabase.co
   VITE_SUPABASE_ANON_KEY=ваш-anon-ключ
   VITE_WEBHOOK_URL=https://ваш-n8n.com/webhook
   VITE_MEAL_PLAN_PRICE=1990
   ```

3. Соберите проект:
   ```bash
   npm install
   npm run build
   ```

4. После сборки в папке `webapp/dist` будут готовые файлы.

### Шаг 2: Загрузка на Яндекс.Хостинг

1. Зайдите на https://www.yandex.ru/services/hosting/
2. Войдите в аккаунт (или создайте)
3. Создайте новый сайт
4. Выберите тип: **Статический сайт**
5. Загрузите ВСЕ файлы из папки `webapp/dist`:
   - `index.html`
   - папка `assets/`
   - все остальные файлы
6. Нажмите "Опубликовать"

### Шаг 3: Настройка домена

1. В настройках сайта найдите "Домен"
2. Скопируйте URL (например: `https://ваш-сайт.narod.ru`)
3. Этот URL используйте в BotFather для Mini App

---

## Вариант 2: GitHub Pages (БЕСПЛАТНО и проще!)

### Шаг 1: Создайте GitHub репозиторий

1. Зайдите на https://github.com
2. Создайте новый репозиторий (New Repository)
3. Назовите его `tg-miniapp-fitness`

### Шаг 2: Загрузите код

В терминале:

```bash
cd /Users/tarasovegor/tg-miniapp-fitness-starter
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ВАШ_USERNAME/tg-miniapp-fitness.git
git push -u origin main
```

### Шаг 3: Настройте GitHub Pages

1. В репозитории откройте **Settings**
2. Найдите **Pages** в меню слева
3. **Source**: выберите `main` branch
4. **Folder**: выберите `/webapp/dist`
5. Нажмите **Save**
6. Подождите 2-3 минуты
7. Скопируйте URL (например: `https://ВАШ_USERNAME.github.io/tg-miniapp-fitness`)

### Шаг 4: Настройте Vite для GitHub Pages

Создайте файл `webapp/vite.config.js` (если его нет):

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/tg-miniapp-fitness/', // замените на имя вашего репозитория
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})
```

Пересоберите:
```bash
cd webapp
npm run build
git add .
git commit -m "Build for GitHub Pages"
git push
```

---

## Вариант 3: Netlify (БЕСПЛАТНО, очень просто!)

### Шаг 1: Подготовка

1. Соберите проект:
   ```bash
   cd webapp
   npm install
   npm run build
   ```

2. Загрузите код на GitHub (см. Вариант 2, Шаг 1-2)

### Шаг 2: Развертывание на Netlify

1. Зайдите на https://www.netlify.com
2. Sign up через GitHub
3. Нажмите **"Add new site"** → **"Import an existing project"**
4. Выберите ваш GitHub репозиторий
5. Настройки:
   - **Base directory**: `webapp`
   - **Build command**: `npm run build`
   - **Publish directory**: `webapp/dist`
6. Нажмите **"Deploy site"**
7. Подождите 2 минуты
8. Скопируйте URL (например: `https://tg-miniapp-fitness.netlify.app`)

### Шаг 3: Настройка переменных окружения

1. В Netlify откройте ваш сайт
2. **Site settings** → **Environment variables**
3. Добавьте:
   - `VITE_SUPABASE_URL` = ваш URL
   - `VITE_SUPABASE_ANON_KEY` = ваш ключ
   - `VITE_WEBHOOK_URL` = ваш n8n webhook
   - `VITE_MEAL_PLAN_PRICE` = 1990
4. **Deploys** → **Trigger deploy** → **Clear cache and deploy site**

---

## Вариант 4: Vercel (РЕКОМЕНДУЕТСЯ, бесплатно!)

См. инструкцию в `DEPLOY_GUIDE.md` - это самый простой способ.

---

## ⚠️ Важно для всех вариантов!

После развертывания:

1. Скопируйте URL вашего сайта
2. Откройте [@BotFather](https://t.me/BotFather)
3. `/myapps` → выберите ваше приложение
4. **Edit** → **Web App URL** → вставьте ваш URL
5. **Save**

---

## 🎯 Какой вариант выбрать?

- **GitHub Pages** - если у вас уже есть GitHub
- **Netlify** - самый простой, автоматический деплой
- **Vercel** - лучший для React приложений
- **Яндекс.Хостинг** - если хотите российский хостинг

**Рекомендую Netlify или Vercel** - они бесплатные и автоматически обновляют сайт при изменении кода!

