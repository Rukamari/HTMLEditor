import { cssEditor, jsEditor, cssHighlight, jsHighlight } from './dom.js';
import { state } from './state.js';
import { updateCodeHighlight } from './highlight.js';
import { showToast } from './utils.js';

// Toggle dark mode.
export function toggleDarkMode() {
    document.body.classList.toggle('dark-theme');
    state.isDarkMode = document.body.classList.contains('dark-theme');
    localStorage.setItem('htmleditor-dark-mode', state.isDarkMode);
    updateCodeHighlight(cssEditor, cssHighlight);
    updateCodeHighlight(jsEditor, jsHighlight);
    showToast(state.isDarkMode ? 'Dark mode activated' : 'Light mode activated');
}
