import interact from 'interactjs';
import { canvas } from './dom.js';
import { state } from './state.js';
import { selectElement } from './elements.js';
import { handleElementSnapping, hideSnapLine } from './snapping.js';
import { updatePropertiesPanel } from './properties.js';
import { addToHistory } from './history.js';
import { updatePreview } from './preview.js';

// Interact.js setup.
export function setupInteractJS() {
    const elements = document.querySelectorAll('.element:not([data-interact-initialized])');
    elements.forEach((element) => {
        interact(element)
            .draggable({
                inertia: false,
                modifiers: [
                    interact.modifiers.restrictRect({
                        restriction: 'parent',
                        endOnly: true,
                    }),
                    interact.modifiers.snap({
                        targets: [
                            { x: 0, y: 0 },
                            ...Array.from(document.querySelectorAll('.element'))
                                .filter((el) => el !== element)
                                .flatMap((el) => {
                                    const rect = el.getBoundingClientRect();
                                    const canvasRect = canvas.getBoundingClientRect();
                                    return [
                                        { x: rect.left - canvasRect.left },
                                        { x: rect.right - canvasRect.left },
                                        { y: rect.top - canvasRect.top },
                                        { y: rect.bottom - canvasRect.top },
                                    ];
                                }),
                        ],
                        range: state.snapDistance,
                    }),
                ],
                listeners: {
                    start(e) {
                        selectElement(e.target);
                        state.isDragging = true;
                        hideSnapLine('horizontal');
                        hideSnapLine('vertical');
                        e.target.classList.add('dragging');
                    },
                    move(e) {
                        const target = e.target;
                        let x = (parseFloat(target.getAttribute('data-x')) || 0) + e.dx;
                        let y = (parseFloat(target.getAttribute('data-y')) || 0) + e.dy;

                        const { snapX, snapY } = handleElementSnapping(
                            target,
                            x,
                            y,
                            target.offsetWidth,
                            target.offsetHeight
                        );
                        x = snapX;
                        y = snapY;

                        target.style.left = `${x}px`;
                        target.style.top = `${y}px`;
                        target.setAttribute('data-x', x);
                        target.setAttribute('data-y', y);

                        updatePropertiesPanel();
                    },
                    end(e) {
                        state.isDragging = false;
                        e.target.classList.remove('dragging');
                        hideSnapLine('horizontal');
                        hideSnapLine('vertical');
                        addToHistory();
                        updatePreview();
                    },
                },
            })
            .resizable({
                edges: { left: true, right: true, bottom: true, top: true },
                modifiers: [
                    interact.modifiers.restrictSize({
                        min: { width: 20, height: 20 },
                    }),
                ],
                listeners: {
                    move(e) {
                        const target = e.target;
                        target.style.width = `${e.rect.width}px`;
                        target.style.height = `${e.rect.height}px`;

                        const x =
                            (parseFloat(target.getAttribute('data-x')) || 0) + e.deltaRect.left;
                        const y =
                            (parseFloat(target.getAttribute('data-y')) || 0) + e.deltaRect.top;
                        target.style.left = `${x}px`;
                        target.style.top = `${y}px`;
                        target.setAttribute('data-x', x);
                        target.setAttribute('data-y', y);

                        updatePropertiesPanel();
                    },
                    end() {
                        addToHistory();
                        updatePreview();
                    },
                },
            });

        element.setAttribute('data-interact-initialized', 'true');
    });
}
