import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url); // Full file path
const __dirname = path.dirname(__filename);       // Directory path

console.log("Welcome to Node.js Assessment!");
console.log("node version", process.version);
console.log("check directory", __dirname);
