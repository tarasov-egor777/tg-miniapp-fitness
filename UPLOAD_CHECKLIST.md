# ✅ ЧЕКЛИСТ: Что загружать на GitHub

## 📁 ФАЙЛЫ И ПАПКИ ДЛЯ ЗАГРУЗКИ

### ✅ ОБЯЗАТЕЛЬНО загрузить:

```
tg-miniapp-fitness-starter/
├── ✅ webapp/                    ← ВСЯ папка
│   ├── ✅ src/                   ← ВСЯ папка
│   ├── ✅ package.json
│   ├── ✅ vite.config.js
│   ├── ✅ index.html
│   └── ✅ (все файлы кроме node_modules и .env)
│
├── ✅ api/                       ← ВСЯ папка
│   ├── ✅ src/
│   ├── ✅ test/
│   ├── ✅ package.json
│   └── ✅ tsconfig.json
│
├── ✅ infra/                     ← ВСЯ папка
│   └── ✅ migrations/
│       ├── ✅ 001_init.sql
│       └── ✅ 002_vector_extension.sql
│
├── ✅ n8n/                       ← ВСЯ папка
│   ├── ✅ workflow-complete.json
│   ├── ✅ workflow-with-ai.json
│   └── ✅ (все .json и .md файлы)
│
├── ✅ README.md
├── ✅ .gitignore                 ← ВАЖНО! Этот файл
└── ✅ Все .md файлы (инструкции)
```

### ❌ НЕ загружать (игнорируются автоматически):

```
❌ node_modules/          ← Создается автоматически при npm install
❌ .env                   ← Секретные ключи!
❌ .env.local
❌ dist/                  ← Создается при npm run build
❌ build/
❌ .git/                  ← Служебная папка
❌ *.log                  ← Файлы логов
❌ .DS_Store              ← Служебные файлы Mac
❌ Thumbs.db              ← Служебные файлы Windows
```

---

## 🎯 БЫСТРАЯ ПРОВЕРКА

### Перед загрузкой на GitHub:

1. ✅ Убедитесь, что есть файл `.gitignore`
2. ✅ Убедитесь, что НЕТ папки `node_modules` в корне
3. ✅ Убедитесь, что НЕТ файлов `.env` (секретные данные!)
4. ✅ Убедитесь, что есть все папки: `webapp/`, `api/`, `infra/`, `n8n/`

### После загрузки на GitHub:

1. ✅ Откройте репозиторий на GitHub
2. ✅ Проверьте, что видны все папки
3. ✅ Проверьте, что НЕ видно `node_modules`
4. ✅ Проверьте, что НЕ видно `.env` файлов

---

## 📝 ЧТО ДЕЛАТЬ С .env ФАЙЛАМИ?

### ❌ НЕ загружайте .env на GitHub!

**Вместо этого:**

1. В Vercel добавьте переменные через **Environment Variables**
2. В n8n добавьте переменные через **Settings → Environment Variables**
3. Локально создайте `.env` файлы для разработки (они не загрузятся благодаря `.gitignore`)

### Пример .env файлов (для справки):

**webapp/.env** (НЕ загружать!):
```env
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxx
VITE_WEBHOOK_URL=https://xxx.com/webhook
VITE_MEAL_PLAN_PRICE=1990
```

**api/.env** (НЕ загружать!):
```env
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_SERVICE_KEY=xxx
TELEGRAM_BOT_TOKEN=xxx
```

---

## 🚀 ПОРЯДОК ДЕЙСТВИЙ

1. ✅ Проверьте `.gitignore` - он должен быть в корне проекта
2. ✅ Удалите папки `node_modules` и `dist` (если есть)
3. ✅ Убедитесь, что нет `.env` файлов
4. ✅ Загрузите на GitHub (через веб-интерфейс или Git)
5. ✅ Проверьте, что все загрузилось правильно
6. ✅ Настройте Vercel (см. `DEPLOY_FOR_DUMMIES.md`)

---

## ⚠️ ВАЖНО!

- **НЕ загружайте** файлы с ключами (`.env`)
- **НЕ загружайте** `node_modules` (слишком большой размер)
- **НЕ загружайте** `dist` (создается автоматически при сборке)
- **ЗАГРУЖАЙТЕ** `.gitignore` - он защитит от случайной загрузки секретов

---

## 📞 Если что-то пошло не так

1. Проверьте, что `.gitignore` на месте
2. Удалите репозиторий на GitHub и создайте заново
3. Или используйте веб-интерфейс GitHub для загрузки файлов

