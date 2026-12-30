import type { Entry } from '../models/types.js';
import { saveEntries } from '../services/storage.js';

const entries: Entry[] = [];

export function getEntries(): Entry[] {
	return entries;
}

export function addEntry(name: string, message: string): Entry | undefined {
	//Validate

	//Create entry
	const entry: Entry = {
		id: crypto.randomUUID(),
		name: name.trim(),
		message: message.trim(),
		createdAt: new Date().toISOString(),
	};

	entries.push(entry);

	saveEntries(entries);

	console.log(`Message added by: ${name}`);

	return entry;
}

export function removeEntry(id: string): void {
	const index = entries.findIndex((entry) => entry.id === id);

	if (index === -1) {
		console.log('Could not find entry');
		return;
	}

	entries.splice(index, 1);

	saveEntries(entries);

	console.log('Removed entry');
}

export function getListLength(list: Entry[] = entries): number {
	return list.length;
}

export function initializeEntries(initialEntries: Entry[]): void {
	entries.length = 0;
	entries.push(...initialEntries);
}
