import type { Entry } from '../models/types.js';
import { getEntries, removeEntry, getListLength } from '../features/entries.js';

const entries = getEntries();

function createEntryCard(entry: Entry): HTMLElement {
	const entryCard = document.createElement('li');
	entryCard.classList.add('entry');

	//header section

	const entryHeader = document.createElement('div');
	entryHeader.classList.add('entry-header');

	entryCard.append(entryHeader);

	//meta section

	const metaDiv = document.createElement('div');

	const author = document.createElement('h3');
	author.classList.add('entry-author');
	author.textContent = entry.name;

	const time = document.createElement('time');
	time.classList.add('entry-date');
	time.textContent = `Created: ${new Date(entry.createdAt).toLocaleDateString('sv-SE')}`;

	metaDiv.append(author, time);
	entryHeader.append(metaDiv);

	//Delete button
	const deleteButton = document.createElement('button');
	deleteButton.classList.add('button', 'button-danger');
	deleteButton.setAttribute('aria-label', `Delete message from: ${entry.name}`);
	deleteButton.textContent = 'Delete';

	deleteButton.addEventListener('click', () => {
		const confirmed = window.confirm(
			'Are you sure you want to delete the message?',
		);

		if (!confirmed) {
			return;
		}

		removeEntry(entry.id);
		renderApp();
	});

	entryHeader.append(deleteButton);

	//Message Entry
	const message = document.createElement('p');
	message.classList.add('entry-message');
	message.textContent = entry.message;

	entryCard.append(message);

	return entryCard;
}

export function renderEntries(entryList: Entry[] = entries): void {
	const entryListElement = document.querySelector('#entry-list');

	const emptyState = document.querySelector<HTMLElement>('#empty-state');
	const entryCount = document.querySelector<HTMLElement>('#entry-count');
	const form = document.querySelector<HTMLFormElement>('#guestbook-form');

	if (!entryListElement || !emptyState) {
		return;
	}

	entryListElement.replaceChildren();

	//Handle empty state
	emptyState.hidden = entryList.length !== 0;

	//render entryCards
	entryList.forEach((entry) => {
		const entryCard = createEntryCard(entry);
		entryListElement.append(entryCard);
	});

	//show number of messages
	const count = getListLength(entries);
	if (entryCount) {
		entryCount.textContent = String(count);
	}

	if (form) {
		form.reset();
	}
}

export function showFormError(message: string): void {
	const error = document.querySelector('#form-error');

	if (error) {
		error.textContent = message;
	}
}

export function renderApp(): void {
	renderEntries(entries);
}
