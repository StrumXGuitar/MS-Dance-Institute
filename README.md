# MS Dance Institute

A Next.js (App Router) starter for MS Dance Institute with:
- Landing page + courses + store preview
- Student/Teacher sign-up flow with admin approvals
- Sign-in + reset-password request flow
- Admin/Student/Teacher dashboard mock panels
- Course purchase + UPI deep link + payment proof submission
- Turso database bootstrap utility (schema for users, courses, payments, store, notices, chats)

## Admin Login
- Username: `MS@Patna`
- Password: `ManojKumar`

## Local setup
```bash
npm install
npm run dev
```

## Deploy on Vercel
1. Push this repo to GitHub.
2. Import project in Vercel.
3. Add environment variables from `.env.example`.
4. Deploy.

## Turso setup
1. Create a Turso DB.
2. Add `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` to Vercel.
3. Call `bootstrapSchema()` from `lib/db.ts` in a server action or script once to initialize tables.

## Notes
- API routes currently keep records in memory for demo UX.
- Replace in-memory handlers with Turso writes for production.
