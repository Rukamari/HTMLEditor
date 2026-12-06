import { canvas, cssEditor, jsEditor, cssHighlight, jsHighlight } from './dom.js';
import { state } from './state.js';
import { showToast } from './utils.js';
import { updateCodeHighlight } from './highlight.js';
import { addResizeHandles, deselectElement } from './elements.js';
import { updatePreview } from './preview.js';

// Save project.
export function saveProject() {
    try {
        const snapshot = {
            canvas: canvas.innerHTML,
            css: state.cssCode,
            js: state.jsCode,
        };
        localStorage.setItem('htmlEditorProject', JSON.stringify(snapshot));
        updatePreview();
        showToast('Project saved successfully');
        document.querySelector('.autosave-indicator').textContent =
            `Last auto-saved: ${new Date().toLocaleTimeString()}`;
    } catch (error) {
        console.error('Error saving project:', error);
        showToast('Error saving project');
    }
}

// Load project.
export function loadProject() {
    try {
        const savedProject = localStorage.getItem('htmlEditorProject');
        if (savedProject) {
            const projectData = JSON.parse(savedProject);
            canvas.innerHTML = projectData.canvas;
            state.cssCode = projectData.css;
            state.jsCode = projectData.js;
            cssEditor.value = state.cssCode;
            jsEditor.value = state.jsCode;
            updateCodeHighlight(cssEditor, cssHighlight);
            updateCodeHighlight(jsEditor, jsHighlight);
            state.history = [];
            state.historyIndex = -1;
            addToHistory();
            document.querySelectorAll('.element').forEach(addResizeHandles);
            updatePreview();
            showToast('Project loaded successfully');
        } else {
            showToast('No saved project found');
        }
    } catch (error) {
        console.error('Error loading project:', error);
        showToast('Error loading project');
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
        canvas.innerHTML = historyState.canvas;
        state.cssCode = historyState.css;
        state.jsCode = historyState.js;
        cssEditor.value = state.cssCode;
        jsEditor.value = state.jsCode;
        updateCodeHighlight(cssEditor, cssHighlight);
        updateCodeHighlight(jsEditor, jsHighlight);
        deselectElement();
        document.querySelectorAll('.element').forEach(addResizeHandles);
        updatePreview();
        updateUndoRedoButtons();
    } catch (error) {
        console.error('Error applying history state:', error);
        showToast('Error applying history state');
    }
}

// Add to history.
export function addToHistory() {
    const snapshot = {
        canvas: canvas.innerHTML,
        css: state.cssCode,
        js: state.jsCode,
    };

    if (
        state.history.length === 0 ||
        state.history[state.history.length - 1].canvas !== snapshot.canvas ||
        state.history[state.history.length - 1].css !== snapshot.css ||
        state.history[state.history.length - 1].js !== snapshot.js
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
