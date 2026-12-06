import hljs from 'highlight.js/lib/core';
import css from 'highlight.js/lib/languages/css';
import javascript from 'highlight.js/lib/languages/javascript';
import xml from 'highlight.js/lib/languages/xml';
import 'highlight.js/styles/default.css';

hljs.registerLanguage('css', css);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('xml', xml);

export function updateCodeHighlight(editor, highlightElement) {
    // Highlight.js skips elements that are already marked as highlighted.
    highlightElement.removeAttribute('data-highlighted');
    highlightElement.textContent = editor.value;
    hljs.highlightElement(highlightElement);
}
