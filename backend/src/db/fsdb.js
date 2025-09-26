import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, 'data');

const usersPath = path.join(dataDir, 'users.json');
const ideasPath = path.join(dataDir, 'ideas.json');

function ensureFiles() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(usersPath)) fs.writeFileSync(usersPath, JSON.stringify([], null, 2));
  if (!fs.existsSync(ideasPath)) fs.writeFileSync(ideasPath, JSON.stringify([], null, 2));
}

export function readUsers() {
  ensureFiles();
  return JSON.parse(fs.readFileSync(usersPath, 'utf-8'));
}

export function writeUsers(users) {
  ensureFiles();
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
}

export function readIdeas() {
  ensureFiles();
  return JSON.parse(fs.readFileSync(ideasPath, 'utf-8'));
}

export function writeIdeas(ideas) {
  ensureFiles();
  fs.writeFileSync(ideasPath, JSON.stringify(ideas, null, 2));
}
