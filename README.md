# React TypeScript Components

A collection of small, reusable components built with React JS and TypeScript, focused on practicing prop typing patterns and a couple of React hooks.

It specifically covers the following concept:

- **Typing props with `interface`** — the core pattern used across every component (e.g. `interface ButtonProps { label: string; onClick: () => void; disabled?: boolean; }`)
- **Optional props with default values** — `Badge`'s `variant` prop falls back to a default if not provided
- **Union types constraining prop values** — `Badge`'s `variant?: "success" | "warning" | "error"` restricts the prop to a specific, defined set of strings, rather than accepting any string
- **Typing `children`** — `Card` and `Modal` both accept `children: React.ReactNode`, the broad type for anything React can render
- **Typing event handlers** — `Input` uses `React.ChangeEvent<HTMLInputElement>` to type its `onChange` handler
- **`useRef` + `useEffect`** — `Modal` uses `useRef<HTMLDialogElement>` to get a direct reference to the `<dialog>` element, and `useEffect` to imperatively call `.showModal()` / `.close()` in response to an `isOpen` prop change

## Components

### 1. Button

Typed with a required `label` and `onClick`, plus an optional `disabled` prop.

<img src="src/assets/button-screenshot.png" alt="button component screenshot" width="500">

### 2. Card

Accepts a `title` and `children`.

<img src="src/assets/card-screenshot.png" alt="card component screenshot" width="500">

### 3. Input

A controlled input component where `value` and `onChange` are passed in from a parent's state, keeping this component itself stateless.

<img src="src/assets/input-screenshot.png" alt="input component screenshot" width="500">

### 4. Badge

Demonstrates an optional prop with a default value, and a union type restricting `variant` to three specific strings (`"success" | "warning" | "error"`) rather than any arbitrary string.

<img src="src/assets/badge-screenshot.png" alt="badge component screenshot" width="1000">

### 5. Modal

Uses `useRef` to get a direct handle on the `<dialog>` element, and `useEffect` to call its imperative `.showModal()`/`.close()` methods in response to prop changes.

<img src="src/assets/modal-screenshot.png" alt="modal component screenshot" width="300">

## Tech / Tools

- React.js + TypeScript
- Vite
- Node JS
- CSS

## Setup

```
git clone git@github.com:jagonosalexandra/react-typescript-components.git
cd react-typescript-components
npm install
```

## Usage

```bash
npm run dev
```

Open the local URL shown in your terminal in your browser.
