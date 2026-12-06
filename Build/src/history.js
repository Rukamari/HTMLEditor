import { canvas, cssEditor, jsEditor, cssHighlight, jsHighlight } from './dom.js';
import { state } from './state.js';
import { showToast } from './utils.js';
import { updateCodeHighlight } from './highlight.js';
import { addResizeHandles, deselectElement } from './elements.js';
import { updatePreview } from './preview.js';

function clearRuntimeMarkup(container) {
    container.querySelectorAll('[data-interact-initialized]').forEach((element) => {
        element.removeAttribute('data-interact-initialized');
    });
    container.querySelectorAll('.element.selected').forEach((element) => {
        element.classList.remove('selected');
        element.querySelectorAll('.resize-handle').forEach((handle) => {
            handle.style.display = 'none';
        });
    });
}

function createSnapshot() {
    const copy = canvas.cloneNode(true);
    clearRuntimeMarkup(copy);
    return { canvas: copy.innerHTML, css: state.cssCode, js: state.jsCode };
}

function restoreSnapshot(snapshot) {
    canvas.innerHTML = snapshot.canvas;
    clearRuntimeMarkup(canvas);
    state.cssCode = snapshot.css;
    state.jsCode = snapshot.js;
    cssEditor.value = state.cssCode;
    jsEditor.value = state.jsCode;
    updateCodeHighlight(cssEditor, cssHighlight);
    updateCodeHighlight(jsEditor, jsHighlight);
    deselectElement();
    canvas.querySelectorAll('.element').forEach(addResizeHandles);
    updatePreview();
}

// Save project.
export function saveProject({ autosave = false } = {}) {
    try {
        localStorage.setItem('htmlEditorProject', JSON.stringify(createSnapshot()));
        updatePreview();
        showToast(autosave ? 'Auto-saved project' : 'Project saved successfully');
        document.querySelector('.autosave-indicator').textContent =
            `Last auto-saved: ${new Date().toLocaleTimeString()}`;
    } catch (error) {
        console.error('Error saving project:', error);
        showToast('Error saving project');
    }
}

// Load project.
export function loadProject({ startup = false } = {}) {
    try {
        const savedProject = localStorage.getItem('htmlEditorProject');
        if (savedProject === null) {
            if (!startup) showToast('No saved project found');
            return true;
        }

        const projectData = JSON.parse(savedProject);
        if (
            typeof projectData?.canvas !== 'string' ||
            typeof projectData.css !== 'string' ||
            typeof projectData.js !== 'string'
        ) {
            throw new Error('Invalid project data');
        }
        restoreSnapshot(projectData);
        state.history = [];
        state.historyIndex = -1;
        addToHistory();
        if (!startup) showToast('Project loaded successfully');
        return true;
    } catch (error) {
        console.error('Error loading project:', error);
        showToast('Error loading project');
        return false;
    }
}

// Update undo/redo buttons.
export function updateUndoRedoButtons() {
    document.getElementById('undoBtn').disabled = state.historyIndex < 1;
    document.getElementById('redoBtn').disabled = state.historyIndex >= state.history.length - 1;
    document.getElementById('deleteBtn').disabled = !state.selectedElement;
}

// Undo.
export function undo() {
    if (state.historyIndex <= 0) return;
    state.historyIndex--;
    applyHistoryState(state.history[state.historyIndex]);
}

// Redo.
export function redo() {
    if (state.historyIndex >= state.history.length - 1) return;
    state.historyIndex++;
    applyHistoryState(state.history[state.historyIndex]);
}

// Apply history state.
export function applyHistoryState(historyState) {
    try {
        restoreSnapshot(historyState);
        updateUndoRedoButtons();
    } catch (error) {
        console.error('Error applying history state:', error);
        showToast('Error applying history state');
    }
}

// Add to history.
export function addToHistory() {
    const snapshot = createSnapshot();
    const active = state.history[state.historyIndex];

    if (
        !active ||
        active.canvas !== snapshot.canvas ||
        active.css !== snapshot.css ||
        active.js !== snapshot.js
    ) {
        state.history = state.history.slice(0, state.historyIndex + 1);
        state.history.push(snapshot);
        state.historyIndex = state.history.length - 1;
        if (state.history.length > 50) {
            state.history.shift();
            state.historyIndex--;
        }
        updateUndoRedoButtons();
    }
}
