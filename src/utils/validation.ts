export function validateEntry(name: string, message: string): string | null {
	if (name.trim() === '') {
		return 'Name cannot be empty';
	}

	if (message.trim() === '' || message.trim().length > 300) {
		return 'Message cannot be empty or cannot be longer than 300 characters.';
	}

	return null;
}
