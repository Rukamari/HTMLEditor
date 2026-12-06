import { state } from './state.js';
import { addToHistory, redo, saveProject, undo } from './history.js';
import { exportProject, updatePreview } from './preview.js';
import { togglePropertiesPanel, updatePropertiesPanel } from './properties.js';
import { deleteSelectedElement } from './elements.js';

const ARROW_KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];

// Keyboard shortcuts.
export function handleKeyboardShortcuts(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    const isArrow = ARROW_KEYS.includes(e.key);

    if ((e.ctrlKey || e.metaKey) && !isArrow) {
        switch (e.key.toLowerCase()) {
            case 'z':
                e.preventDefault();
                if (e.shiftKey) redo();
                else undo();
                break;
            case 'y':
                e.preventDefault();
                redo();
                break;
            case 's':
                e.preventDefault();
                saveProject();
                break;
            case 'e':
                e.preventDefault();
                exportProject();
                break;
            case 'd':
                e.preventDefault();
                document.getElementById('themeToggle').click();
                break;
            case 'p':
                e.preventDefault();
                togglePropertiesPanel();
                break;
        }
        return;
    }

    if (e.key === 'Delete' && state.selectedElement) {
        e.preventDefault();
        deleteSelectedElement();
    } else if (e.key === '?' || e.key === '/') {
        e.preventDefault();
        toggleShortcutsPanel();
    } else if (state.selectedElement && isArrow) {
        const element = document.getElementById(state.selectedElement);
        if (!element) return;

        const step = 1;
        let changed = false;

        if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            const currentTop = parseInt(element.style.top) || 0;
            const currentLeft = parseInt(element.style.left) || 0;

            switch (e.key) {
                case 'ArrowUp':
                    element.style.top = `${currentTop - step}px`;
                    element.setAttribute('data-y', currentTop - step);
                    break;
                case 'ArrowDown':
                    element.style.top = `${currentTop + step}px`;
                    element.setAttribute('data-y', currentTop + step);
                    break;
                case 'ArrowLeft':
                    element.style.left = `${currentLeft - step}px`;
                    element.setAttribute('data-x', currentLeft - step);
                    break;
                case 'ArrowRight':
                    element.style.left = `${currentLeft + step}px`;
                    element.setAttribute('data-x', currentLeft + step);
                    break;
            }
            changed = true;
        } else if (e.shiftKey) {
            e.preventDefault();
            const currentWidth = parseInt(element.style.width) || 100;
            const currentHeight = parseInt(element.style.height) || 100;

            switch (e.key) {
                case 'ArrowUp':
                    element.style.height = `${currentHeight - step}px`;
                    break;
                case 'ArrowDown':
                    element.style.height = `${currentHeight + step}px`;
                    break;
                case 'ArrowLeft':
                    element.style.width = `${currentWidth - step}px`;
                    break;
                case 'ArrowRight':
                    element.style.width = `${currentWidth + step}px`;
                    break;
            }
            changed = true;
        }

        if (changed) {
            updatePropertiesPanel();
            addToHistory();
            updatePreview();
        }
    }
}

// Toggle shortcuts panel.
export function toggleShortcutsPanel() {
    const panel = document.getElementById('keyboardShortcuts');
    panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
}
