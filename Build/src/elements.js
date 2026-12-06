import { canvas } from './dom.js';
import { state } from './state.js';
import { showToast } from './utils.js';
import { updatePropertiesPanel } from './properties.js';
import { addToHistory, updateUndoRedoButtons } from './history.js';
import { updatePreview } from './preview.js';

// Generate unique ID.
export function generateId() {
    return `element-${state.nextId++}`;
}

// Select element.
export function selectElement(element) {
    if (state.selectedElement) {
        const current = document.getElementById(state.selectedElement);
        if (current) {
            current.classList.remove('selected');
            current.querySelectorAll('.resize-handle').forEach((h) => (h.style.display = 'none'));
        }
    }
    element.classList.add('selected');
    element.querySelectorAll('.resize-handle').forEach((h) => (h.style.display = 'block'));
    state.selectedElement = element.id;
    updatePropertiesPanel();
    updateUndoRedoButtons();
}

// Deselect element.
export function deselectElement() {
    if (state.selectedElement) {
        const current = document.getElementById(state.selectedElement);
        if (current) {
            current.classList.remove('selected');
            current.querySelectorAll('.resize-handle').forEach((h) => (h.style.display = 'none'));
        }
    }
    state.selectedElement = null;
    updatePropertiesPanel();
    updateUndoRedoButtons();
}

// Create new element.
export function createNewElement(type) {
    const id = generateId();
    let html = '';
    const styles = {
        left: '50px',
        top: '50px',
        position: 'absolute',
    };

    switch (type) {
        case 'div':
            html = '<div>Container</div>';
            styles.width = '100px';
            styles.height = '100px';
            styles.backgroundColor = '#f1f1f1';
            break;
        case 'text':
            html = '<p>Text Content</p>';
            styles.width = '150px';
            break;
        case 'button':
            html = '<button>Button</button>';
            styles.padding = '8px 15px';
            break;
        case 'image':
            html = '<img src="/placeholder-150x100.svg" alt="placeholder">';
            styles.width = '152px';
            styles.height = '102px';
            break;
        case 'input':
            html = '<input type="text" placeholder="Input field">';
            styles.width = '150px';
            break;
        case 'textarea':
            html = '<textarea placeholder="Text area"></textarea>';
            styles.width = '150px';
            styles.height = '80px';
            break;
        case 'select':
            html = '<select><option>Option 1</option><option>Option 2</option></select>';
            styles.width = '150px';
            break;
        case 'checkbox':
            html = '<label><input type="checkbox"> Checkbox</label>';
            break;
        case 'flexbox':
            html = '<div><div>Item 1</div><div>Item 2</div><div>Item 3</div></div>';
            styles.width = '300px';
            styles.height = '100px';
            styles.display = 'flex';
            styles.justifyContent = 'space-between';
            styles.backgroundColor = '#eef5ff';
            styles.padding = '10px';
            break;
        case 'grid':
            html =
                '<div><div>Item 1</div><div>Item 2</div><div>Item 3</div><div>Item 4</div></div>';
            styles.width = '200px';
            styles.height = '200px';
            styles.display = 'grid';
            styles.gridTemplateColumns = '1fr 1fr';
            styles.gridGap = '10px';
            styles.backgroundColor = '#f9f1ff';
            styles.padding = '10px';
            break;
        case 'card':
            html = '<div><h3>Card Title</h3><p>Card content goes here</p></div>';
            styles.width = '200px';
            styles.padding = '15px';
            styles.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
            styles.backgroundColor = 'white';
            styles.borderRadius = '4px';
            break;
    }

    const styleStr = Object.entries(styles)
        .map(([key, value]) => `${key}: ${value};`)
        .join(' ');

    const element = document.createElement('div');
    element.className = 'element';
    element.id = id;
    element.dataset.type = type;
    element.innerHTML = html;
    element.setAttribute('style', styleStr);
    element.setAttribute('data-x', parseInt(styles.left) || 0);
    element.setAttribute('data-y', parseInt(styles.top) || 0);

    canvas.appendChild(element);
    state.elements.push({ id, type, html, styles });
    addResizeHandles(element);
    selectElement(element);
    addToHistory();
    updatePreview();
    showToast(`${type} element added`);
}

// Add resize handles.
export function addResizeHandles(element) {
    const handlePositions = ['tl', 'tm', 'tr', 'ml', 'mr', 'bl', 'bm', 'br'];
    handlePositions.forEach((pos) => {
        if (!element.querySelector(`.resize-handle.${pos}`)) {
            const handle = document.createElement('div');
            handle.className = `resize-handle ${pos}`;
            handle.dataset.handle = pos;
            handle.style.display = element.classList.contains('selected') ? 'block' : 'none';
            element.appendChild(handle);
        }
    });
}

// Delete selected element.
export function deleteSelectedElement() {
    if (!state.selectedElement) return;

    const element = document.getElementById(state.selectedElement);
    if (element) {
        element.remove();
        state.elements = state.elements.filter((el) => el.id !== state.selectedElement);
        deselectElement();
        addToHistory();
        updatePreview();
        showToast('Element deleted');
    }
}
