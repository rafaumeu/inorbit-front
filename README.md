# InOrbit Front

Frontend for a weekly goal tracker built with React, Vite, and Radix UI.

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | 18.x | UI library |
| **Vite** | 6.x | Build tool |
| **Tailwind CSS** | 3.x | Styling |
| **Radix UI** | — | Accessible primitives (Dialog, Progress, Radio Group) |
| **TanStack Query** | 5.x | Server state management |
| **React Hook Form** | 7.x | Form handling with Zod validation |
| **Lucide React** | — | Icon library |
| **TypeScript** | 5.x | Type safety |

## Features

- **Weekly Goal Dashboard** — View pending goals and weekly progress
- **Goal Creation** — Add goals with desired weekly frequency
- **Goal Completion** — Mark goals as done for the day
- **Summary View** — Track weekly completion percentage

## Getting Started

```bash
git clone https://github.com/rafaumeu/inorbit-front.git
cd inorbit-front
npm install
npm run dev
```

The app runs on `http://localhost:5173`.

> Requires the [InOrbit API](https://github.com/rafaumeu/inorbit-api) running on `http://localhost:3000`.

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI primitives (Button, Dialog, Input, etc.)
│   ├── create-goal.tsx
│   ├── empty-goals.tsx
│   ├── pending-goals.tsx
│   └── summary.tsx
├── http/             # API client functions
├── App.tsx
└── main.tsx
```

## License

ISC
