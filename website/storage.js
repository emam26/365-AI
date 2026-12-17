/* Browser-local storage. No progress data is sent to a server. */
const storage = (() => {
  const legacyKey = "ai365-v1";
  const database = "ai-engineer-365";
  const store = "progress";
  const key = "workspace";
  let db = null;
  let mode = "initializing";
  let queue = Promise.resolve();
  function open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(database, 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(store)) request.result.createObjectStore(store);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error("IndexedDB is blocked by another tab."));
    });
  }
  function read() {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, "readonly");
      const request = tx.objectStore(store).get(key);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      tx.onabort = () => reject(tx.error);
    });
  }
  function write(value) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, "readwrite");
      tx.objectStore(store).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  }
  function legacy() {
    try {
      const value = JSON.parse(localStorage.getItem(legacyKey) || "null");
      return value && typeof value === "object" && !Array.isArray(value) ? value : null;
    } catch { return null; }
  }
  async function initialize(defaults) {
    try {
      db = await open();
      db.onversionchange = () => { db.close(); };
      let value = await read();
      if (!value) {
        value = { ...defaults, ...legacy() };
        await write(value); // Preserve legacy data until the new transaction commits.
      }
      try { localStorage.removeItem(legacyKey); } catch {}
      mode = "indexeddb";
      return { ...defaults, ...value };
    } catch {
      mode = "localstorage";
      return { ...defaults, ...legacy() };
    }
  }
  function save(state) {
    const snapshot = JSON.parse(JSON.stringify(state));
    if (mode === "indexeddb") {
      // Serialize writes so a later snapshot cannot be overwritten by an earlier save.
      const writeTask = queue.catch(() => {}).then(() => write(snapshot));
      queue = writeTask;
      return writeTask;
    }
    if (mode === "localstorage") {
      try { localStorage.setItem(legacyKey, JSON.stringify(snapshot)); return Promise.resolve(); }
      catch (err) { return Promise.reject(err); }
    }
    return Promise.reject(new Error("Storage is not initialized."));
  }
  return { initialize, save, get mode() { return mode; } };
})();
