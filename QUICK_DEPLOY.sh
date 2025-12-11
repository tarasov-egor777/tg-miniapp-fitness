#!/bin/bash

# Скрипт для быстрой подготовки проекта к деплою
# Запустите: bash QUICK_DEPLOY.sh

echo "🚀 Подготовка проекта к деплою..."

# Проверка Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не установлен! Установите с https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js установлен: $(node --version)"

# Проверка npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm не установлен!"
    exit 1
fi

echo "✅ npm установлен: $(npm --version)"

# Установка зависимостей для webapp
echo "📦 Установка зависимостей для webapp..."
cd webapp
if [ ! -d "node_modules" ]; then
    npm install
    echo "✅ Зависимости webapp установлены"
else
    echo "✅ Зависимости webapp уже установлены"
fi
cd ..

# Установка зависимостей для api
echo "📦 Установка зависимостей для api..."
cd api
if [ ! -d "node_modules" ]; then
    npm install
    echo "✅ Зависимости api установлены"
else
    echo "✅ Зависимости api уже установлены"
fi
cd ..

# Создание .env.example файлов если их нет
if [ ! -f "webapp/.env" ]; then
    echo "📝 Создание webapp/.env.example..."
    cat > webapp/.env.example << EOF
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
VITE_WEBHOOK_URL=https://your-n8n-instance.com/webhook
VITE_MEAL_PLAN_PRICE=1990
EOF
    echo "✅ Создан webapp/.env.example - скопируйте его в .env и заполните значения"
fi

if [ ! -f "api/.env" ]; then
    echo "📝 Создание api/.env.example..."
    cat > api/.env.example << EOF
SUPABASE_URL=your_supabase_url_here
SUPABASE_SERVICE_KEY=your_supabase_service_key_here
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here
PORT=3001
EOF
    echo "✅ Создан api/.env.example - скопируйте его в .env и заполните значения"
fi

# Проверка структуры проекта
echo "📁 Проверка структуры проекта..."
required_files=(
    "webapp/package.json"
    "webapp/src/App.jsx"
    "api/package.json"
    "api/src/calculator.ts"
    "infra/migrations/001_init.sql"
    "n8n/workflow-complete.json"
)

missing_files=()
for file in "${required_files[@]}"; do
    if [ ! -f "$file" ]; then
        missing_files+=("$file")
    fi
done

if [ ${#missing_files[@]} -eq 0 ]; then
    echo "✅ Все необходимые файлы на месте"
else
    echo "⚠️  Отсутствуют файлы:"
    for file in "${missing_files[@]}"; do
        echo "   - $file"
    fi
fi

echo ""
echo "🎉 Подготовка завершена!"
echo ""
echo "📋 Следующие шаги:"
echo "1. Заполните webapp/.env с вашими ключами Supabase"
echo "2. Следуйте инструкции в DEPLOY_GUIDE.md"
echo "3. Или используйте краткую инструкцию в DEPLOY_SIMPLE.md"
echo ""

