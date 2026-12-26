/** What render-fusions-page.ts gives to render-fusions.ts. Node has no types for canvases. */
export interface PageScript {
	/** Renders one of the pictures that render-fusions.ts lists. Returns canvases by file name. */
	render(picture: string): Promise<Record<string, {toDataURL(type: string): string}>>;
}
