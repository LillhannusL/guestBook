import { addEntry } from '../features/entries.js';
import { renderEntries, showFormError } from './render.js';
import { validateEntry } from '../utils/validation.js';

export function initializeForm(): void {
	const formSection =
		document.querySelector<HTMLFormElement>('#guestbook-form');
	const nameInput = document.querySelector<HTMLInputElement>('#name');
	const messageInput = document.querySelector<HTMLTextAreaElement>('#message');

	if (formSection && nameInput && messageInput) {
		formSection.addEventListener('submit', (event) => {
			event.preventDefault();

			showFormError('');

			const name = nameInput.value.trim();
			const message = messageInput.value.trim();

			//validera
			const validationError = validateEntry(name, message);
			if (validationError !== null) {
				showFormError(validationError);
				return;
			}

			const entry = addEntry(name, message);

			if (!entry) {
				showFormError('Could not create entry');
				return;
			}

			renderEntries();
		});
	}
}
