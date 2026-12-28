import type { Entry } from '../models/types.js';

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

	console.log(`Message added by: ${name}`);

	return entry;
}
