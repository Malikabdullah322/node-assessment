import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const processedFilePath = (filename) => {
  const parsed = path.parse(filename);
  return path.join(parsed.dir, `${parsed.name}-processed${parsed.ext}`);
};

function processFileCallback(filename, callback) {
  fs.readFile(filename, 'utf8', (readErr, data) => {
    if (readErr) {
      callback(`Read error: ${readErr.message}`);
      return;
    }

    const upper = data.toUpperCase();
    const target = processedFilePath(filename);

    fs.writeFile(target, upper, 'utf8', (writeErr) => {
      if (writeErr) {
        callback(`Write error: ${writeErr.message}`);
        return;
      }
      callback(null, `Callback: processed file written to ${target}`);
    });
  });
}

function processFilePromise(filename) {
  const target = processedFilePath(filename);
  return fs.promises
    .readFile(filename, 'utf8')
    .then((data) => fs.promises.writeFile(target, data.toUpperCase(), 'utf8'))
    .then(() => `Promise: processed file written to ${target}`)
    .catch((error) => {
      throw new Error(`Promise processing failed: ${error.message}`);
    });
}

async function processFileAsync(filename) {
  const target = processedFilePath(filename);
  try {
    const data = await fs.promises.readFile(filename, 'utf8');
    await fs.promises.writeFile(target, data.toUpperCase(), 'utf8');
    return `Async/Await: processed file written to ${target}`;
  } catch (error) {
    throw new Error(`Async processing failed: ${error.message}`);
  }
}

function ensureTestFile(filePath) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, 'Node.js async patterns are powerful.', 'utf8');
  }
}

async function runDemonstration() {
  const inputFile = path.join(__dirname, 'input.txt');
  ensureTestFile(inputFile);

  await new Promise((resolve) => {
    processFileCallback(inputFile, (err, message) => {
      if (err) {
        console.error(err);
      } else {
        console.log(message);
      }
      resolve();
    });
  });

  try {
    const promiseResult = await processFilePromise(inputFile);
    console.log(promiseResult);
  } catch (error) {
    console.error(error.message);
  }

  try {
    const asyncResult = await processFileAsync(inputFile);
    console.log(asyncResult);
  } catch (error) {
    console.error(error.message);
  }

  console.log(
    '\nPreference: Async/Await offers linear, readable flow while retaining promise-based error handling.'
  );
}

const isDirectRun =
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url;

if (isDirectRun) {
  runDemonstration().catch((error) => console.error(error));
}

export { processFileCallback, processFilePromise, processFileAsync };

