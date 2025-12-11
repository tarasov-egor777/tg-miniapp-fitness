# 🚀 САМАЯ ПРОСТАЯ ИНСТРУКЦИЯ: Запуск за 30 минут

Если вы не хотите читать длинную инструкцию, вот краткая версия.

## Что нужно сделать (по порядку)

### 1️⃣ Supabase (5 минут)

1. Зайдите на https://supabase.com → Sign up через GitHub
2. New Project → заполните → Create
3. Settings → API → скопируйте:
   - Project URL
   - anon public ключ
   - service_role ключ
4. SQL Editor → New query → вставьте содержимое `infra/migrations/001_init.sql` → Run

### 2️⃣ Vercel (10 минут)

1. Зайдите на https://vercel.com → Sign up через GitHub
2. Add New Project → выберите GitHub репозиторий (или создайте новый)
3. Настройки:
   - Root Directory: `webapp`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Environment Variables → добавьте:
   ```
   VITE_SUPABASE_URL=ваш-url-из-supabase
   VITE_SUPABASE_ANON_KEY=ваш-anon-ключ
   VITE_WEBHOOK_URL=пока-оставьте-пустым
   VITE_MEAL_PLAN_PRICE=1990
   ```
5. Deploy → ждите 2 минуты → скопируйте URL

### 3️⃣ Telegram Bot (3 минуты)

1. Откройте [@BotFather](https://t.me/BotFather) в Telegram
2. `/newbot` → имя → username → скопируйте токен
3. `/newapp` → выберите бота → название → описание → Web App URL (вставьте URL из Vercel)

### 4️⃣ n8n (10 минут)

**Вариант 1: n8n Cloud (проще)**

1. https://n8n.io → Sign up → Add workflow
2. Import from File → выберите `n8n/workflow-complete.json`
3. Settings → Credentials → добавьте Supabase (URL + Service Role ключ)
4. Settings → Environment Variables → добавьте:
   ```
   SUPABASE_URL=ваш-url
   SUPABASE_SERVICE_KEY=ваш-service-ключ
   TELEGRAM_BOT_TOKEN=токен-бота
   ```
5. Активируйте workflow (переключите Active)
6. Скопируйте Production URL webhook'а

**Вариант 2: n8n Self-hosted (бесплатно, но сложнее)**

```bash
# Установите Docker Desktop, затем:
docker run -it --rm --name n8n -p 5678:5678 n8nio/n8n
# Откройте http://localhost:5678
# Для публичного доступа: ngrok http 5678
```

### 5️⃣ Обновление (2 минуты)

1. Vercel → Settings → Environment Variables → обновите `VITE_WEBHOOK_URL` на n8n webhook URL
2. Redeploy

### 6️⃣ Тест

1. Откройте вашего бота в Telegram
2. Нажмите кнопку Mini App или `/start`
3. Заполните анкету → Отправить
4. Проверьте в n8n (Executions) и Supabase (Table Editor → profiles)

---

## ✅ Готово!

Если что-то не работает - смотрите полную инструкцию в `DEPLOY_GUIDE.md`

