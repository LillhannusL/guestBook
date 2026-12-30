import { renderApp } from './ui/render.js';
import { initializeForm } from './ui/events.js';
import { initializeEntries } from './features/entries.js';
import { loadEntries } from './services/storage.js';

initializeEntries(loadEntries());

initializeForm();
renderApp();
