# Aarez Global Lead Inbox

Laravel 12 application for viewing website consultation and eligibility assessment enquiries. Both forms use the Next.js server proxy, which forwards to the Laravel intake endpoint. The inbox has separate lists and dashboard counts, with no public signup.

## Local setup

1. Run `composer install` and copy `.env.example` to `.env`.
2. Create a MySQL database and set the `DB_*` values. Set `APP_URL` to the inbox URL.
3. Run `php artisan key:generate`, `php artisan migrate` and `php artisan admin:create your-admin-email`. The last command prompts for a password without echoing it.
4. Set a random `LEADS_API_TOKEN` in Laravel and the same server-only variable in Next.js. Set Next.js `LEADS_API_URL` to the Laravel URL ending in `/api/leads`. Restart Next.js after setting these values.
5. Run `php artisan serve` and open `/login`.

## Hostinger

Deploy the backend as a PHP application with the document root pointing to `backend/public`. Use a MySQL database dedicated to this app. Set production environment values including `APP_ENV=production`, `APP_DEBUG=false`, the HTTPS `APP_URL`, and `SESSION_SECURE_COOKIE=true`. Install production dependencies, run `php artisan migrate --force`, create the admin and then run `php artisan optimize`. Keep `.env` outside the document root. Set the matching server-side token and HTTPS intake URL in the Next.js app.

The configured sender is `no-reply@aarezglobal.com`. Receipts are off by default. To enable them, configure authenticated SMTP authorised for that address, set `LEADS_SEND_RECEIPT=true` and refresh Laravel's config cache. A mail failure does not undo a saved enquiry.

Before launch, confirm the approved receipt wording, run a test for each form type and confirm that MySQL backups and restoration work.
