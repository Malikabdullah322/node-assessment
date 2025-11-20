## Node Fundamentals Assessment

This repo demonstrates core Node.js concepts (modules, path utilities, async file handling, CLI output, validation, and configuration management). It is intentionally small so you can review each pattern quickly.

### 1. Setup
- Install Node.js 18+ (ES modules, fs/promises, and `node:` specifier support are required).
- Run `npm install` to pull the dependencies listed in `package.json`.
- Duplicate the sample env file: `cp .env.example .env` (or create the file manually and fill in real values).
- Update `.env` with any production secrets; keep `.env.example` committed for reference.

### 2. Running the project
- `npm start` or `node index.js`: boots `app.mjs`, creates sample users, and prints validation info.
- `node main.js`: runs calculator/math/path utility demos.
- `node asyncFileHandler.js`: exercises callback, Promise, and async/await flows while transforming `input.txt`.
- `node fileManager.js`: creates logs/directories using the filesystem (CommonJS demo).
- `node styledOutput.js`: shows chalk-based CLI formatting.
- `node eventLoopDemo.js`: prints the ordering of synchronous vs async operations.

### 3. File inventory
- `package.json` / `package-lock.json` – dependency manifest and lockfile.
- `.env.example` – template for runtime configuration values.
- `.gitignore` – git hygiene (ignores `node_modules`, `.env`, build artifacts).
- `README.md` – project overview (this file).
- `index.js` – simple bootstrapper that dynamically imports `app.mjs`.
- `app.mjs` – user creation plus validation summary output.
- `user.mjs` – `User` class and factory helper.
- `validator.mjs` – reusable validation helpers for name/email/age.
- `main.js` – calculator, math utility, and path utility demonstrations.
- `calculator.js` – arithmetic helpers (`add`, `subtract`, `multiply`, `divide`, `calculate`).
- `mathUtils.js` – parity and power helpers (`isEven`, `isOdd`, `square`, `cube`).
- `pathUtils.js` – wrappers around Node’s `path` module (extension, join, absolute, parse).
- `asyncFileHandler.js` – callback vs Promise vs async/await example with file IO.
- `fileManager.js` – synchronous + asynchronous filesystem operations (logs, directory creation).
- `eventLoopDemo.js` – illustrates execution order in the Node event loop.
- `styledOutput.js` – CLI helper that prints colored/styled text using `chalk`.
- `Welcome.js` – introductory script showing runtime metadata.
- `activity.log`, `input.txt`, `input-processed.txt`, `data/` – sample runtime artifacts.
- `DEPENDENCIES.md`, `EVENT_LOOP_EXPLANATION.md` – supporting documentation notes.

### 4. Assumptions
- Node 18+ or higher is available (for native ESM, `node:` imports, and top-level `await` compatibility).
- No production database or API is connected; data is mocked inline.
- Running scripts that touch the filesystem is allowed in the current directory.

### 5. Challenges faced
- Aligning every module with ESM (`type: module`) while keeping older demos (e.g., `fileManager.js`) functional required carefully deciding where to keep CommonJS.
- Demonstrating multiple async styles in `asyncFileHandler.js` while keeping the code readable demanded shared helper utilities and error handling patterns.
- Creating reusable path utilities that validate inputs while still feeling lightweight for demo purposes.

