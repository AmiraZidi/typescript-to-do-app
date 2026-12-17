# TypeScript To-Do App ✅

A small to-do app built to practise **React with TypeScript**: typed props, typed state with `useState<T>`, and a shared `Todo` interface between components.

🌐 **Live demo:** [typescript-to-do-app-bay.vercel.app](https://typescript-to-do-app-bay.vercel.app/)

## What it shows

- `React.FC` components with typed `Props` interfaces
- State typed as `useState<string>` and `useState<Todo[]>`
- State setters passed down with `React.Dispatch<React.SetStateAction<T>>`
- A `Todo` interface (`id`, `todo`) exported from `App.tsx` and reused in `InputField` and `ToDoList`

## Stack

React 19 · TypeScript · Create React App · Vercel

## Run it locally

```bash
git clone https://github.com/AmiraZidi/typescript-to-do-app.git
cd typescript-to-do-app
npm install
npm start    # http://localhost:3000
```

## Author

**Amira Zidi**, full stack JavaScript / TypeScript developer.
[Portfolio](https://portfolio-amira-zidi.vercel.app/) · [GitHub](https://github.com/AmiraZidi)
