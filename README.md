# PollUp

A small polling app. Sign up, create a poll and see how people vote.

## Features

- Sign up and sign in with Supabase
- Create polls
- Browse polls and vote
- See the results of each poll

## Stack

Next.js 15, TypeScript, Tailwind CSS, shadcn/ui and Supabase.

## Run it locally

```bash
git clone https://github.com/Issmuth/pollup.git
cd pollup
npm install
```

Add a `.env.local` with your Supabase project's details:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Then start it:

```bash
npm run dev      # http://localhost:3000
```
