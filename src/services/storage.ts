import type { Entry } from '../models/types.js';

const STORAGE_KEY = 'guest-book-entries';

export function saveEntries(entries: Entry[]): boolean {
	try {
		const json = JSON.stringify(entries);

		localStorage.setItem(STORAGE_KEY, json);

		return true;
	} catch (error) {
		console.error('Could not save entry');
		return false;
	}
}

export function loadEntries(): Entry[] {
	try {
		const savedEntries = localStorage.getItem(STORAGE_KEY);

		if (savedEntries === null) {
			return [];
		}

		const parsed: unknown = JSON.parse(savedEntries);
		if (!Array.isArray(parsed)) {
			throw new Error('Stored entries must be an array');
		}

		return parsed;
	} catch (error) {
		console.error('Could not load entries');
		return [];
	}
}
