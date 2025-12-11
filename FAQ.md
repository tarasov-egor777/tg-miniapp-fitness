# ❓ Часто задаваемые вопросы

## Почему белый экран при открытии index.html?

**Ответ:** Это React приложение, которое нужно запускать через dev-сервер или собрать для продакшена.

**Решение:**
```bash
cd webapp
npm install
npm run dev
```
Затем откройте http://localhost:5173

---

## Как развернуть на Яндекс.Хостинге?

**Ответ:** См. `DEPLOY_YANDEX.md` - там 4 варианта, включая Яндекс.Хостинг.

**Кратко:**
1. Выполните `npm run build` в папке `webapp`
2. Загрузите файлы из `webapp/dist` на Яндекс.Хостинг
3. Используйте полученный URL в BotFather

---

## Какой хостинг выбрать? (бесплатно)

**Рекомендации:**
1. **Vercel** - лучший для React (см. `DEPLOY_GUIDE.md`)
2. **Netlify** - очень простой (см. `DEPLOY_YANDEX.md`)
3. **GitHub Pages** - если есть GitHub (см. `DEPLOY_YANDEX.md`)
4. **Яндекс.Хостинг** - российский хостинг

Все бесплатные!

---

## Где взять ключи Supabase?

1. Зайдите на https://supabase.com
2. Создайте проект
3. Settings → API
4. Скопируйте:
   - Project URL
   - anon public ключ
   - service_role ключ (НЕ показывайте никому!)

---

## Как настроить Telegram бота?

1. Найдите [@BotFather](https://t.me/BotFather) в Telegram
2. `/newbot` → имя → username
3. Скопируйте токен
4. `/newapp` → выберите бота → введите Web App URL

---

## Как настроить n8n?

**Вариант 1: n8n Cloud (проще)**
- https://n8n.io → Sign up → Import workflow

**Вариант 2: Self-hosted (бесплатно)**
```bash
docker run -it --rm --name n8n -p 5678:5678 n8nio/n8n
```

---

## Ошибка "Cannot find module"

**Решение:**
```bash
cd webapp
npm install
```

---

## Ошибка "VITE_WEBHOOK_URL is not defined"

**Решение:** Создайте файл `webapp/.env`:
```env
VITE_WEBHOOK_URL=https://ваш-n8n.com/webhook
```

---

## Как проверить что все работает?

1. Запустите локально: `npm run dev` → http://localhost:5173
2. Заполните анкету
3. Проверьте в n8n (Executions)
4. Проверьте в Supabase (Table Editor → profiles)

---

## Нужна помощь?

1. Проверьте логи в терминале
2. Проверьте логи в Vercel/Netlify (если используете)
3. Проверьте логи в n8n (Executions)
4. Проверьте логи в Supabase (Logs)

