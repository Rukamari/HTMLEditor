import { canvas, preview } from './dom.js';
import { state } from './state.js';
import { debounce, downloadFile, showToast, stripEditorChrome } from './utils.js';

// Update preview.
export const updatePreview = debounce(() => {
    try {
        const htmlContent = stripEditorChrome(canvas.innerHTML);

        const fullHtml = `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Preview</title>
            <style>
              body { margin: 0; padding: 0; }
              ${state.cssCode}
            </style>
          </head>
          <body>
            ${htmlContent}
            ${state.jsCode ? `<script>${state.jsCode}</script>` : ''}
          </body>
          </html>`;

        const doc = preview.contentDocument || preview.contentWindow.document;
        doc.open();
        doc.write(fullHtml);
        doc.close();
    } catch (error) {
        console.error('Error updating preview:', error);
        showToast('Error updating preview');
    }
}, 100);

// Export project.
export function exportProject() {
    try {
        const htmlContent = `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Exported Project</title>
            <link rel="stylesheet" href="styles.css">
          </head>
          <body>
            ${stripEditorChrome(canvas.innerHTML)}
            <script src="script.js"></script>
          </body>
          </html>`;

        const htmlBlob = new Blob([htmlContent], { type: 'text/html' });
        downloadFile(URL.createObjectURL(htmlBlob), 'index.html');

        if (state.cssCode.trim()) {
            const cssBlob = new Blob([state.cssCode], { type: 'text/css' });
            downloadFile(URL.createObjectURL(cssBlob), 'styles.css');
        }

        if (state.jsCode.trim()) {
            const jsBlob = new Blob([state.jsCode], { type: 'text/javascript' });
            downloadFile(URL.createObjectURL(jsBlob), 'script.js');
        }

        showToast('Project exported successfully');
    } catch (error) {
        console.error('Error exporting project:', error);
        showToast('Error exporting project');
    }
}
