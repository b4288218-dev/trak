# TRAK — игровой сайт

Готовый стартовый full-stack проект: Next.js + Supabase Auth + PostgreSQL.

## Возможности
- Адаптивная тёмная игровая главная страница с анимациями.
- Регистрация по email и паролю, вход и выход.
- Личный кабинет с именем, email, статусом и датой регистрации.
- Профили пользователей в PostgreSQL с Row Level Security.
- Счётчик зарегистрированных профилей на главной.

## Требования
Node.js 20.9+ и аккаунт Supabase.

## Запуск локально
1. Распакуйте архив и откройте папку проекта в терминале.
2. Установите зависимости: `npm install`
3. Создайте проект в Supabase: https://supabase.com/
4. В Supabase откройте SQL Editor и выполните содержимое `supabase/schema.sql`.
5. В настройках Supabase найдите Project URL и anon/public key.
6. Скопируйте `.env.example` в `.env.local` и заполните значения:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```
7. В Supabase → Authentication → URL Configuration добавьте локальный URL `http://localhost:3000`.
8. Запустите сайт: `npm run dev`
9. Откройте http://localhost:3000

## Публикация
- Загрузите проект в свой GitHub-репозиторий.
- Импортируйте репозиторий в Vercel.
- В Vercel добавьте обе переменные окружения из `.env.local`.
- В Supabase → Authentication → URL Configuration укажите домен опубликованного сайта в Site URL и Redirect URLs.
- Выполните `npm run build` перед публикацией или проверьте сборку на Vercel.

## Важно перед публичным запуском
- Используйте только anon/public key в браузере. Никогда не добавляйте `service_role` key в `NEXT_PUBLIC_*` или клиентский код.
- Настройте SMTP в Supabase для надёжной отправки писем подтверждения.
- Добавьте страницы политики конфиденциальности и пользовательского соглашения, контакт поддержки и правила модерации.
- Для production проверьте rate limits, CAPTCHA/anti-bot в Supabase Auth, восстановление пароля и сценарии подтверждения email.
- Не храните пароли самостоятельно: ими управляет Supabase Auth.
- Публичные профили сейчас доступны для чтения всем; в таблице не храните приватные данные.

## Структура
- `app/` — страницы и интерфейс.
- `lib/supabase/` — клиент Supabase.
- `supabase/schema.sql` — таблица профилей, RLS и trigger.
- `.env.example` — шаблон настроек окружения.
