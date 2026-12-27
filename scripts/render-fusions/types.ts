/** What page.ts gives to main.ts. Node has no types for canvases. */
export interface PageScript {
	/** Renders one of the pictures that main.ts lists. Returns canvases by file name. */
	render(picture: string): Promise<Record<string, {toDataURL(type: string): string}>>;
}
