import { propertiesPanel } from './dom.js';
import { state } from './state.js';
import { rgbToHex } from './utils.js';
import { addResizeHandles } from './elements.js';
import { addToHistory } from './history.js';
import { updatePreview } from './preview.js';
import DOMPurify from 'dompurify';

// Update properties panel.
export function updatePropertiesPanel() {
    const inputs = document.querySelectorAll('.property-input');
    inputs.forEach((input) => (input.value = ''));

    if (!state.selectedElement) return;

    const element = document.getElementById(state.selectedElement);
    if (!element) return;

    const style = window.getComputedStyle(element);
    document.getElementById('propLeft').value = parseInt(style.left) || 0;
    document.getElementById('propTop').value = parseInt(style.top) || 0;
    document.getElementById('propWidth').value = parseInt(style.width) || 0;
    document.getElementById('propHeight').value = parseInt(style.height) || 0;
    document.getElementById('propBgColor').value = rgbToHex(style.backgroundColor);
    document.getElementById('propTextColor').value = rgbToHex(style.color);
    document.getElementById('propFontSize').value = parseInt(style.fontSize) || 16;
    document.getElementById('propBorder').value = style.border;
    document.getElementById('propText').value = element.textContent.trim();
    document.getElementById('propHTML').value = element.innerHTML.trim();
}

// Update selected element properties.
export function updateSelectedElementProperties(e) {
    if (!state.selectedElement) return;

    const element = document.getElementById(state.selectedElement);
    if (!element) return;

    const input = e.target;
    const left = document.getElementById('propLeft').value;
    const top = document.getElementById('propTop').value;
    const width = document.getElementById('propWidth').value;
    const height = document.getElementById('propHeight').value;

    if (left) {
        element.style.left = `${left}px`;
        element.setAttribute('data-x', left);
    }
    if (top) {
        element.style.top = `${top}px`;
        element.setAttribute('data-y', top);
    }
    if (width) element.style.width = `${width}px`;
    if (height) element.style.height = `${height}px`;

    const bgColor = document.getElementById('propBgColor').value;
    const textColor = document.getElementById('propTextColor').value;
    const fontSize = document.getElementById('propFontSize').value;
    const border = document.getElementById('propBorder').value;

    if (bgColor) element.style.backgroundColor = bgColor;
    if (textColor) element.style.color = textColor;
    if (fontSize) element.style.fontSize = `${fontSize}px`;
    if (border) element.style.border = border;

    const text = document.getElementById('propText').value;
    const html = document.getElementById('propHTML').value;

    if (input.id === 'propText' && text !== element.textContent.trim()) {
        element.textContent = text;
    } else if (input.id === 'propHTML' && html !== element.innerHTML.trim()) {
        element.innerHTML = DOMPurify.sanitize(html);
        addResizeHandles(element);
    }

    addToHistory();
    updatePreview();
}

// Toggle properties panel.
export function togglePropertiesPanel() {
    propertiesPanel.classList.toggle('open');
}
