#!/usr/bin/env node
import { fileURLToPath, pathToFileURL } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log("Starting Ruvector...");

// Resolve the path to dist/index.cjs
const entryPoint = resolve(__dirname, '../dist/index.cjs');

// Import it
import(pathToFileURL(entryPoint).href).catch(err => {
  console.error("Failed to start Ruvector:", err);
  console.error("Make sure you have run 'npm run build' first.");
  process.exit(1);
});
