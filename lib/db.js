import fs from 'fs';
import path from 'path';

const dbFile = path.join(process.cwd(), 'data', 'pastes.json');

// Ensure data directory exists
function ensureDbDir() {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Get all pastes
export function getAllPastes() {
  ensureDbDir();
  if (!fs.existsSync(dbFile)) {
    return {};
  }
  const data = fs.readFileSync(dbFile, 'utf-8');
  return JSON.parse(data || '{}');
}

// Get a single paste by ID
export function getPaste(id) {
  const pastes = getAllPastes();
  return pastes[id] || null;
}

// Create a new paste
export function createPaste(content, language = 'text') {
  ensureDbDir();
  const id = generateId();
  const pastes = getAllPastes();
  
  pastes[id] = {
    id,
    content,
    language,
    createdAt: new Date().toISOString(),
    expiresAt: null,
  };
  
  fs.writeFileSync(dbFile, JSON.stringify(pastes, null, 2));
  return pastes[id];
}

// Delete a paste
export function deletePaste(id) {
  const pastes = getAllPastes();
  delete pastes[id];
  fs.writeFileSync(dbFile, JSON.stringify(pastes, null, 2));
}

// Generate a unique ID
function generateId() {
  return Math.random().toString(36).substring(2, 10) + 
         Math.random().toString(36).substring(2, 10);
}
