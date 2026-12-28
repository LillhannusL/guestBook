import type { Message } from '../models/types.js';

export const messages: Message[] = [
	{
		id: '1a',
		name: 'Lisa',
		message: 'Hello, This is a message',
		createdAt: new Date().toISOString(),
	},
	{
		id: '2a',
		name: 'Lisa',
		message: 'Hello, This is a message',
		createdAt: new Date().toISOString(),
	},
	{
		id: '3a',
		name: 'Lisa',
		message: 'Hello, This is a message',
		createdAt: new Date().toISOString(),
	},
	{
		id: '4a',
		name: 'Lisa',
		message: 'Hello, This is a message',
		createdAt: new Date().toISOString(),
	},
];

function createEntryCard(entry: Message): HTMLElement {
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
		console.log('click');
	});

	entryHeader.append(deleteButton);

	//Message Entry
	const message = document.createElement('p');
	message.classList.add('entry-message');
	message.textContent = entry.message;

	entryCard.append(message);

	return entryCard;
}

export function renderEntries(entryList: Message[] = messages): void {
	const entryListElement = document.querySelector('#entry-list');

	if (!entryListElement) {
		return;
	}

	entryListElement.replaceChildren();

	//render entryCards
	entryList.forEach((entry) => {
		const entryCard = createEntryCard(entry);
		entryListElement.append(entryCard);
	});
}
