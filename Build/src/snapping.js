import { state } from './state.js';

// Snapping.
export function handleElementSnapping(element, x, y, currentWidth, currentHeight) {
    const result = { snapX: x, snapY: y };
    if (!state.snapEnabled) return result;

    const elements = document.querySelectorAll('.element');
    let snappedX = false;
    let snappedY = false;

    elements.forEach((el) => {
        if (el === element) return;

        const elLeft = parseInt(el.style.left) || 0;
        const elTop = parseInt(el.style.top) || 0;
        const elWidth = parseInt(el.style.width) || 100;
        const elHeight = parseInt(el.style.height) || 100;

        if (Math.abs(x - elLeft) < state.snapDistance) {
            result.snapX = elLeft;
            snappedX = true;
            showSnapLine('vertical', elLeft);
        } else if (Math.abs(x + currentWidth - (elLeft + elWidth)) < state.snapDistance) {
            result.snapX = elLeft + elWidth - currentWidth;
            snappedX = true;
            showSnapLine('vertical', elLeft + elWidth);
        }
        if (Math.abs(y - elTop) < state.snapDistance) {
            result.snapY = elTop;
            snappedY = true;
            showSnapLine('horizontal', elTop);
        } else if (Math.abs(y + currentHeight - (elTop + elHeight)) < state.snapDistance) {
            result.snapY = elTop + elHeight - currentHeight;
            snappedY = true;
            showSnapLine('horizontal', elTop + elHeight);
        }
    });

    if (!snappedX) hideSnapLine('vertical');
    if (!snappedY) hideSnapLine('horizontal');

    return result;
}

// Show snap line.
export function showSnapLine(direction, position) {
    const snapLine = document.querySelector(`.snap-line.${direction}`);
    if (snapLine) {
        snapLine.style.display = 'block';
        if (direction === 'horizontal') {
            snapLine.style.top = `${position}px`;
        } else {
            snapLine.style.left = `${position}px`;
        }
    }
}

// Hide snap line.
export function hideSnapLine(direction) {
    const snapLine = document.querySelector(`.snap-line.${direction}`);
    if (snapLine) snapLine.style.display = 'none';
}
