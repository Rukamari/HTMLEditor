import { cssEditor, jsEditor, cssHighlight, jsHighlight } from './dom.js';
import { state } from './state.js';
import { updateCodeHighlight } from './highlight.js';
import { showToast } from './utils.js';

export function prefersDarkMode() {
    try {
        const savedTheme = localStorage.getItem('htmleditor-dark-mode');
        return savedTheme === null
            ? window.matchMedia('(prefers-color-scheme: dark)').matches
            : savedTheme === 'true';
    } catch (error) {
        console.warn('Unable to read the saved theme preference:', error);
        return false;
    }
}

// Toggle dark mode.
export function toggleDarkMode() {
    document.body.classList.toggle('dark-theme');
    state.isDarkMode = document.body.classList.contains('dark-theme');
    updateCodeHighlight(cssEditor, cssHighlight);
    updateCodeHighlight(jsEditor, jsHighlight);
    try {
        localStorage.setItem('htmleditor-dark-mode', state.isDarkMode);
        showToast(state.isDarkMode ? 'Dark mode activated' : 'Light mode activated');
    } catch (error) {
        console.warn('Unable to save the theme preference:', error);
        showToast('Theme changed, but the preference could not be saved');
    }
}
