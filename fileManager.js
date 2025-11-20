import fs from 'fs';
import fsPromises from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url'; // Needed for ES Modules

// Fix for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// File and directory paths
const logFilePath = path.join(__dirname, 'activity.log');
const dataDirPath = path.join(__dirname, 'data');

function getTimestamp() {
  return new Date().toISOString();
}

function createLogFile() {
  try {
    const message = `Assessment started at ${getTimestamp()}\n`;
    fs.writeFileSync(logFilePath, message, 'utf8');
    console.log(`Created log file at ${logFilePath}`);
  } catch (error) {
    console.error('Failed to create log file:', error.message);
  }
}

async function appendLog(message) {
  try {
    const entry = `[${getTimestamp()}] ${message}\n`;
    await fsPromises.appendFile(logFilePath, entry, 'utf8');
    console.log('Appended log:', entry.trim());
  } catch (error) {
    console.error('Failed to append log:', error.message);
  }
}

async function readLogs() {
  try {
    const content = await fsPromises.readFile(logFilePath, 'utf8');
    console.log('Current logs:\n', content.trim() || '(no entries)');
  } catch (error) {
    console.error('Failed to read logs:', error.message);
  }
}

function createDirectory() {
  try {
    if (!fs.existsSync(dataDirPath)) {
      fs.mkdirSync(dataDirPath);
      console.log(`Directory created at ${dataDirPath}`);
    } else {
      console.log('Directory already exists:', dataDirPath);
    }
  } catch (error) {
    console.error('Failed to create directory:', error.message);
  }
}

async function listFiles() {
  try {
    const files = await fsPromises.readdir(__dirname);
    console.log('Files in current directory:', files);
  } catch (error) {
    console.error('Failed to list files:', error.message);
  }
}

async function runDemo() {
  createLogFile();
  await appendLog('First log entry');
  await appendLog('Second log entry');
  await readLogs();
  createDirectory();
  await listFiles();
}

runDemo().catch((error) => {
  console.error('Unexpected error during demo:', error.message);
});
