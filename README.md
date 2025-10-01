## calc-app (Expo React Native Calculator)

A simple calculator built with Expo and React Native. Includes a headless calculation engine with Jest tests and a touch UI.

### Requirements

- Node.js 18+ and npm
- Expo CLI (optional, `npm i -g expo`)

### Install

```bash
npm install
```

### Run

- Start (Expo Dev):

```bash
npm start
```

- Platform targets:

```bash
npm run web
npm run android
npm run ios
```

### Test

```bash
npm test
```

### Lint & Format

```bash
npm run lint
npm run format
```

### Project Structure

```text
calc-app/
  App.js                # Calculator UI and state
  calculator.js         # Pure calculation engine (tested)
  __tests__/            # Jest tests for engine
  index.js              # Expo entry point
  app.json              # Expo config
  babel.config.js       # Babel config
  jest.config.js        # Jest config
  .eslintrc.js          # ESLint config
  .prettierrc.json      # Prettier config
```

### Notes

- The UI currently implements basic operations (+, -, ×, ÷), percent, sign toggle, and decimals.
- The calculation engine (`calculator.js`) supports operator precedence and divide-by-zero handling (returns `"Error"`).
- Consider wiring `App.js` to call the engine for a single source of truth.


