/** Saves a file through the browser's downloads. */
export function downloadFile(file: Blob, name: string): void {
	const url = URL.createObjectURL(file);
	const link = document.createElement("a");
	link.href = url;
	link.download = name;
	link.click();
	// Some browsers read the file only after the click returns.
	setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
