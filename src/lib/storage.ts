// localStorage without the errors. It throws if the browser blocks site data, even on just reading the
// `localStorage` variable, and when it is full. Values are then not kept.

export function loadItem(key: string): string | null {
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
}

export function saveItem(key: string, value: string): void {
	try {
		localStorage.setItem(key, value);
	} catch {
		// Not kept.
	}
}

export function removeItem(key: string): void {
	try {
		localStorage.removeItem(key);
	} catch {
		// Nothing to remove.
	}
}
