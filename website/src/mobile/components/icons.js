const line = path => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;

export const icons = {
 repertoire:line('<path d="M3 6h18v4a2 2 0 1 0 0 4v4H3v-4a2 2 0 1 0 0-4zM15 6v2m0 3v2m0 3v2"/>'),
 company:line('<circle cx="12" cy="8" r="3"/><path d="M5 20v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2z"/>'),
 'audience-guide':line('<path d="M12 6v14M3 5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 2-3-3-6-3-9-2z"/>'),
 'box-office':line('<path d="M3 4h18v16H3zM3 15h18M8 20v-5m8 5v-5M8 11h8M10 8h4"/>'),
};
