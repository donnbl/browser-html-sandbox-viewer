# Browser HTML Sandbox Viewer

Zero-dependency client-side HTML/CSS/JS sandbox previewer with a live `postMessage` console capture bridge, `.html` file part extraction, and URL-hash sharing — no backend server or signup required.

**Live Production Version:** [dprime.org/tools/html-editor/](https://dprime.org/tools/html-editor/)

## Features
- Opaque-origin preview using `<iframe sandbox="allow-scripts allow-modals allow-forms" srcdoc="...">`
- Captures `console.log`, `info`, `warn`, `error`, runtime exceptions, and unhandled promise rejections
- Safe `</script>` escaping so user JavaScript never breaks the injected document parser
- Split-file extraction (`DOMParser`) for single-file `.html` AI artifacts
- Lossless UTF-8 safe URL-fragment sharing (`#s=...`) with zero database storage

## Usage
```js
import { buildPreviewDocument, extractPartsFromHtml } from './src/sandbox-runner.js';
import { encodeStateToHash, decodeStateFromHash } from './src/url-share.js';

const doc = buildPreviewDocument({
  html: '<h1>Hello World</h1>',
  css: 'h1 { font-family: system-ui; color: #2563eb; }',
  js: 'console.log("Running inside isolated srcdoc");',
});
iframe.srcdoc = doc;
```

## Full Suite of Free Privacy-First Browser Tools
Explore the full production tools at **[dprime.org/tools/](https://dprime.org/tools/)**:
- [Online HTML, CSS & JS Editor & AI Artifact Viewer](https://dprime.org/tools/html-editor/)
- [Offline PDF to JPG Converter (Zero Upload)](https://dprime.org/tools/pdf-to-jpg-offline/)
- [2027 Printable Calendar (PDF / A4 / US Letter)](https://dprime.org/tools/2027-printable-calendar/)
- [Ramadan 2027 (1448 AH) Countdown & Key Dates](https://dprime.org/tools/ramadan-2027-countdown/)

## License
MIT © Diamond Prime Ltd
