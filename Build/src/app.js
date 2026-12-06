import { canvas, cssEditor, jsEditor, cssHighlight, jsHighlight } from './dom.js';
import { state } from './state.js';
import { addToHistory, loadProject, redo, saveProject, undo } from './history.js';
import { exportProject, updatePreview } from './preview.js';
import {
    createNewElement,
    deleteSelectedElement,
    deselectElement,
    selectElement,
} from './elements.js';
import { togglePropertiesPanel, updateSelectedElementProperties } from './properties.js';
import { toggleDarkMode } from './theme.js';
import { handleKeyboardShortcuts, toggleShortcutsPanel } from './shortcuts.js';
import { updateCodeHighlight } from './highlight.js';
import { setupInteractJS } from './interaction.js';
import { showToast } from './utils.js';

// Initialize event listeners.
export function initializeEventListeners() {
    // Toolbar buttons
    document.getElementById('undoBtn').addEventListener('click', undo);
    document.getElementById('redoBtn').addEventListener('click', redo);
    document.getElementById('saveBtn').addEventListener('click', saveProject);
    document.getElementById('loadBtn').addEventListener('click', loadProject);
    document.getElementById('exportBtn').addEventListener('click', exportProject);
    document.getElementById('deleteBtn').addEventListener('click', deleteSelectedElement);
    document.getElementById('togglePropertiesBtn').addEventListener('click', togglePropertiesPanel);
    document.getElementById('themeToggle').addEventListener('change', toggleDarkMode);
    document.getElementById('showShortcutsBtn').addEventListener('click', toggleShortcutsPanel);
    document.getElementById('closeShortcuts').addEventListener('click', toggleShortcutsPanel);

    // Tab switching
    document.querySelectorAll('.editor-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.editor-tab').forEach((t) => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach((c) => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(`${tab.dataset.tab}Tab`).classList.add('active');
            document.querySelector('.editor-info').textContent =
                tab.dataset.tab.toUpperCase() + ' Editor';
        });
    });

    // Element creation
    document.querySelectorAll('.element-button').forEach((button) => {
        button.addEventListener('click', () => createNewElement(button.dataset.element));
    });

    // Canvas events
    canvas.addEventListener('mousedown', (e) => {
        const target = e.target.closest('.element');
        if (target) {
            selectElement(target);
        } else {
            deselectElement();
        }
    });

    // Property inputs
    document.querySelectorAll('.property-input').forEach((input) => {
        input.addEventListener('change', updateSelectedElementProperties);
    });

    // Code editors
    cssEditor.addEventListener('input', () => {
        state.cssCode = cssEditor.value;
        updateCodeHighlight(cssEditor, cssHighlight);
        addToHistory();
        updatePreview();
    });

    jsEditor.addEventListener('input', () => {
        state.jsCode = jsEditor.value;
        updateCodeHighlight(jsEditor, jsHighlight);
        addToHistory();
        updatePreview();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);

    // Prevent text selection during drag/resize
    document.addEventListener('selectstart', (e) => {
        if (state.isDragging || state.isResizing) e.preventDefault();
    });
}

// Main initialization.
export function bootstrap() {
    // Initialize theme
    const savedTheme = localStorage.getItem('htmleditor-dark-mode');
    if (savedTheme === 'true' || window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.classList.add('dark-theme');
        state.isDarkMode = true;
        document.getElementById('themeToggle').checked = true;
    }

    // Initialize code highlighting
    updateCodeHighlight(cssEditor, cssHighlight);
    updateCodeHighlight(jsEditor, jsHighlight);

    // Initialize event listeners
    initializeEventListeners();

    // Initialize interact.js
    setupInteractJS();

    // Setup observer for new elements
    const observer = new MutationObserver(() => {
        setupInteractJS();
    });
    observer.observe(canvas, { childList: true, subtree: true });

    // Initialize history
    addToHistory();

    // Auto-save
    setInterval(() => {
        saveProject();
        showToast('Auto-saved project');
    }, 30000);

    // Initial preview
    updatePreview();
}
