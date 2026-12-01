/* db.js — camada de armazenamento local (IndexedDB) do Shelf Service
   Duas object stores: "cars" (coleção) e "wishlist" (quero ter).
   Tudo fica gravado só no aparelho do usuário. */

const DB_NAME = 'garagem-db';
const DB_VERSION = 1;
const STORES = ['cars', 'wishlist'];

let _dbPromise = null;

function openDB() {
  if (_dbPromise) return _dbPromise;
  _dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      STORES.forEach((name) => {
        if (!db.objectStoreNames.contains(name)) {
          const store = db.createObjectStore(name, { keyPath: 'id' });
          store.createIndex('updatedAt', 'updatedAt', { unique: false });
        }
      });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return _dbPromise;
}

function tx(storeName, mode) {
  return openDB().then((db) => db.transaction(storeName, mode).objectStore(storeName));
}

function uid() {
  return (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);
}

const DB = {
  uid,

  async getAll(storeName) {
    const store = await tx(storeName, 'readonly');
    return new Promise((resolve, reject) => {
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)));
      req.onerror = () => reject(req.error);
    });
  },

  async get(storeName, id) {
    const store = await tx(storeName, 'readonly');
    return new Promise((resolve, reject) => {
      const req = store.get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  },

  async put(storeName, item) {
    if (!item.id) item.id = uid();
    item.updatedAt = Date.now();
    if (!item.createdAt) item.createdAt = item.updatedAt;
    const store = await tx(storeName, 'readwrite');
    return new Promise((resolve, reject) => {
      const req = store.put(item);
      req.onsuccess = () => resolve(item);
      req.onerror = () => reject(req.error);
    });
  },

  async remove(storeName, id) {
    const store = await tx(storeName, 'readwrite');
    return new Promise((resolve, reject) => {
      const req = store.delete(id);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  },

  async clear(storeName) {
    const store = await tx(storeName, 'readwrite');
    return new Promise((resolve, reject) => {
      const req = store.clear();
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  },

  // Move um item da wishlist para a coleção, preservando os dados já preenchidos.
  async moveWishlistToCollection(id) {
    const item = await this.get('wishlist', id);
    if (!item) return null;
    const novo = { ...item };
    delete novo.id;
    delete novo.createdAt;
    delete novo.updatedAt;
    delete novo.purchaseLink;
    novo.miniature = novo.miniature || {};
    novo.miniature.acquisitionDate = novo.miniature.acquisitionDate || new Date().toISOString().slice(0, 10);
    const saved = await this.put('cars', novo);
    await this.remove('wishlist', id);
    return saved;
  },
};

// Configurações (idioma, cor, provedor de IA, chave, modelo) — ficam no
// localStorage, só no aparelho, nunca são exportadas junto com a coleção.
const SETTINGS_DEFAULTS = {
  provider: 'anthropic',
  apiKey: '',
  model: '',
  accent: '#f2b705',
  lang: 'pt',
  layout: 'grid',
};

const Settings = {
  KEY: 'garagem-settings-v1',
  get() {
    try {
      return { ...SETTINGS_DEFAULTS, ...(JSON.parse(localStorage.getItem(this.KEY)) || {}) };
    } catch {
      return { ...SETTINGS_DEFAULTS };
    }
  },
  set(patch) {
    const next = { ...this.get(), ...patch };
    localStorage.setItem(this.KEY, JSON.stringify(next));
    return next;
  },
};

const Theme = {
  DEFAULT_ACCENT: '#f2b705',
  isHex(hex) {
    return /^#[0-9a-fA-F]{6}$/.test(hex || '');
  },
  ink(hex) {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    const L = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    return L > 0.45 ? '#171a1d' : '#f2f0ea';
  },
  apply(hex) {
    const accent = this.isHex(hex) ? hex : this.DEFAULT_ACCENT;
    document.documentElement.style.setProperty('--accent', accent);
    document.documentElement.style.setProperty('--accent-ink', this.ink(accent));
    return accent;
  },
};
