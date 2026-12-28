import { addEntry } from '../features/entries.js';
import { renderEntries } from './render.js';

export function initializeForm(): void {
	//hämta form, namn, message
	const formSection =
		document.querySelector<HTMLFormElement>('#guestbook-form');
	const nameInput = document.querySelector<HTMLInputElement>('#name');
	const messageInput = document.querySelector<HTMLTextAreaElement>('#message');

	//om de finns
	if (formSection && nameInput && messageInput) {
		formSection.addEventListener('submit', (event) => {
			event.preventDefault();

			// clear error message

			// skapa entry = addEntry
			const name = nameInput.value.trim();
			const message = messageInput.value.trim();

			//validera

			const entry = addEntry(name, message);

			// om entry ej kunde skapas = meddelande
			if (!entry) {
				//lägg till funktion som visar felmeddelande för användaren
				console.log('Could not create entry');
				return;
			}

			// rendera om sidan
			renderEntries();
		});
	}
}
