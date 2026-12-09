# 06 — NoteHub (Next.js)

🔗 [Live demo](https://react-nextjs-06-notehub-nextjs.vercel.app)

A note-taking app: browse your notes, search them, create new ones, delete the
ones you no longer need, and open a page with the details of a single note.
Notes are stored on a remote backend.

My first Next.js app: the NoteHub from the previous module rebuilt with the App
Router, several pages, server-side prefetching, and a shared layout.

## Features

- Pages: home (`/`), notes list (`/notes`), and note details (`/notes/[id]`)
- Shared header and footer on every page
- Notes list prefetched on the server and hydrated on the client
- Debounced search and pagination (shown only when there is more than one page)
- Modal with a form to create a note, with validation: title (3–50 characters,
  required), content (up to 500 characters), tag (one of five values, required)
- Delete a note with an instant refresh of the list
- Loading and error states for the routes

## Tech stack

- Next.js (App Router) + TypeScript
- TanStack Query
- Formik + Yup
- React Paginate
- use-debounce
- Axios
- CSS Modules
- modern-normalize

## Project structure

```text
app/
├── layout.tsx
├── loading.tsx
├── page.tsx
└── notes/
    ├── Notes.client.tsx
    ├── error.tsx
    ├── page.tsx
    └── [id]/
        ├── NoteDetails.client.tsx
        ├── error.tsx
        └── page.tsx
components/
├── ApiError/
├── EmptyState/
├── Footer/
├── Header/
├── Loader/
├── Modal/
├── NoteForm/
├── NoteList/
├── Pagination/
├── SearchBox/
└── TanStackProvider/
lib/
└── api.ts
types/
└── note.ts
```

Each component folder contains the component (`.tsx`) and its styles
(`.module.css`). The shared `Note` and `NoteTag` types live in `types/note.ts`.
The HTTP functions and their response types live in `lib/api.ts`.

## Getting started

Get an access token in the
[NoteHub API docs](https://notehub-public.goit.study/api/docs) and put it in a
local `.env` file (never commit it):

```bash
cp .env.example .env   # then set NEXT_PUBLIC_NOTEHUB_TOKEN
npm install
npm run dev
```

## Concepts covered

| Concept                       | Where                                        |
| ----------------------------- | -------------------------------------------- |
| App Router and layouts        | `app/layout.tsx`, `Header`, `Footer`         |
| Dynamic routes                | `app/notes/[id]`                             |
| Server prefetch and hydration | `page.tsx` with `HydrationBoundary`          |
| Client components             | `Notes.client.tsx`, `NoteDetails.client.tsx` |
| Loading and error states      | `loading.tsx`, `error.tsx`                   |
| Server state and caching      | TanStack Query, `TanStackProvider`           |
| Forms and validation          | Formik and Yup in `NoteForm`                 |
| Debounced input               | `use-debounce` in `Notes.client.tsx`         |
| Environment variables         | `NEXT_PUBLIC_NOTEHUB_TOKEN`                  |
| Typed HTTP requests           | `lib/api.ts`                                 |
