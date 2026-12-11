# React Calculator (DCIT 26 - Laboratory 1)

A responsive calculator website built with **React** (Vite) and **Tailwind CSS**.

## Features
- Calculator interface: display screen, number buttons 0-9, operators (+ - x /), decimal point, C (clear), backspace, and =
- Instructions / User Guide section (how to use, supported operations, keyboard shortcuts)
- Button click events update the display (React state)
- Dynamic calculation with the = button (follows the order of operations)
- Clear / reset and backspace
- Keyboard support
- Error handling (divide by zero, result too large)
- Button press animation (Tailwind `active:scale-95`)
- Responsive layout: stacked on phones, side by side on large screens

## Run it on your computer
Requires Node.js 18+.
```bash
npm install
npm run dev        # open the link shown (usually http://localhost:5173)
npm run build      # creates the production build in /dist
```

## Project structure
```
src/
  main.jsx                  entry point, renders <App />
  App.jsx                   page layout: header, Calculator, UserGuide, footer
  index.css                 Tailwind directives
  components/
    Calculator.jsx          holds the state (useState), handlers and keyboard support
    Display.jsx             display screen
    Keypad.jsx              grid of buttons
    Button.jsx              one reusable button
    UserGuide.jsx           instructions section
  utils/
    calculatorLogic.js      pure functions that decide how each button changes the state
    calculate.js            safe evaluator (no eval) with operator precedence
```

## How it works (for the demo)
1. **State:** `Calculator.jsx` keeps one state object with `useState`: `{ expression, preview, error, justEvaluated }`.
2. **Events:** every button has an `onClick`. The handler calls `setCalc(prev => logicFunction(prev, ...))`, React re-renders, and `Display` shows the new value.
3. **Calculation:** pressing `=` runs `evaluate()` in `calculate.js`. It splits the text into numbers and operators, does x and / first, then + and -. Dividing by zero returns `null`, which becomes the error message.
4. **Keyboard:** a `useEffect` adds a `keydown` listener and calls the same handlers as the buttons.
5. **Tailwind:** all styling is done with utility classes (`grid grid-cols-4`, `rounded-xl`, `lg:grid-cols-2`, ...).

## How this project was created
```bash
npm create vite@latest calculator-app -- --template react
cd calculator-app
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```
Then set `content` in `tailwind.config.js`, add the three `@tailwind` lines to `src/index.css`, and create the components above.

## Deploy
**Vercel:** push the project to GitHub, go to vercel.com > Add New > Project > import the repo > Deploy (Vite is detected automatically).
**Netlify:** netlify.com > Add new site > Import from Git > build command `npm run build`, publish directory `dist`.
Submit the public URL, e.g. `https://your-project.vercel.app`.
