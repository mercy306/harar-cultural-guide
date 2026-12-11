/**
 * Persistent storage for real human voice recordings.
 *
 * On the web the audio blobs live in IndexedDB, so a recording survives reloads
 * and browser restarts. The Voice Studio can export everything as a JSON pack;
 * `npm run import-voices -- <pack.json>` turns that pack into bundled files
 * under `assets/audio/`, which every visitor then hears.
 */

const DB_NAME = 'harar-voice-book';
const DB_VERSION = 1;
const STORE = 'recordings';

function hasIndexedDb() {
  return typeof indexedDB !== 'undefined';
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!hasIndexedDb()) {
      resolve(null);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'key' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * @param {{
 *   key: string,
 *   language: string,
 *   text: string,
 *   english?: string,
 *   blob: Blob,
 *   mimeType?: string,
 * }} record
 */
export async function saveRecording(record) {
  const db = await openDatabase();
  if (!db) return false;

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, 'readwrite');
    transaction.objectStore(STORE).put({
      ...record,
      updatedAt: record.updatedAt || Date.now(),
    });
    transaction.oncomplete = () => resolve(true);
    transaction.onerror = () => reject(transaction.error);
  });
}

export async function loadRecordings() {
  const db = await openDatabase();
  if (!db) return [];

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, 'readonly');
    const request = transaction.objectStore(STORE).getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

export async function removeRecording(key) {
  const db = await openDatabase();
  if (!db) return false;

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, 'readwrite');
    transaction.objectStore(STORE).delete(key);
    transaction.oncomplete = () => resolve(true);
    transaction.onerror = () => reject(transaction.error);
  });
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    if (typeof FileReader === 'undefined') {
      resolve('');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result || '');
      resolve(result.includes(',') ? result.split(',')[1] : result);
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

/**
 * Builds the JSON file downloaded from the Voice Studio. The import script
 * reads exactly this format.
 */
export async function buildVoicePack(records) {
  const recordings = [];

  for (const record of records) {
    if (!record || !record.blob) continue;
    recordings.push({
      key: record.key,
      language: record.language,
      text: record.text,
      english: record.english || '',
      mimeType: record.mimeType || record.blob.type || 'audio/webm',
      updatedAt: record.updatedAt || Date.now(),
      data: await blobToBase64(record.blob),
    });
  }

  return {
    format: 'harar-voice-pack',
    version: 1,
    createdAt: new Date().toISOString(),
    recordings,
  };
}
