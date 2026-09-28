import {demoStore} from './demo-store.js';

const store = demoStore(localStorage);
async function load(file) {
  const response = await fetch(file);
  if (!response.ok) throw new Error('Could not load the practice material.');
  return response.json();
}

window.ABS = {
  loadSketch: () => load('activities.json'),
  loadEssays: () => load('responses.json'),
  cloud: () => false,
  open: store.open,
  draft: store.save,
  save(data) {
    store.save(data);
    return {local: true};
  },
  close() { location.replace(location.pathname); }
};
await import('./app.js');
