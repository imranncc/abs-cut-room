const prefix = 'cut-room:sample:v1:';
const key = name => prefix + encodeURIComponent(name.trim().normalize('NFKC').toLowerCase());

export function demoStore(storage) {
  const read = k => JSON.parse(storage.getItem(k) || 'null');
  const keys = () => Array.from({length: storage.length}, (_, i) => storage.key(i))
    .filter(k => k?.startsWith(prefix));
  return {
    clear() { keys().forEach(k => storage.removeItem(k)); },
    open: name => read(key(name)),
    save: data => storage.setItem(key(data.name), JSON.stringify(data)),
    reviews: () => keys().map(read).filter(Boolean)
  };
}
