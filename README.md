This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## API Routes (`app/api/`)

Communication to Supabase is done via the code in the `app/api` directory

API routes in the `app/api` directory abstract Supabase code and response logic away from the form component where they are called.

All api routes are called in client form components so the Supabase `createClientComponentClient()` function is invoked in each file to create a Supabase client.

In Supabase we activate RLS so only authenticated users can fetch data. In addition, RLS policies are in place so users may only fetch/manipulate data that belongs to them.

#### `addDog.tsx`

- add a dog to the database

#### `deleteDog.tsx`

- delete a dog from the database

#### `getDogs.tsx`

- get all dogs from the database

#### `addPoop.tsx`

- add a poop to the database

#### `getPoops.tsx`

- get all poops for the selected dog from the database

#### `registerUser.tsx`

- add a new user to the database

#### `updateUser.tsx`

- update a user

#### `loginUser.tsx`

- log a user in

#### `logoutUser.tsx`

- log a user out

#### `sendLoginLinkEmail.tsx`

sends a one time login link to a user provided email
