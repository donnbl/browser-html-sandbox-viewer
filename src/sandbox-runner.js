/**
 * Build a sandboxed srcdoc HTML document with a live console/error postMessage bridge.
 * Live production demo: https://dprime.org/tools/html-editor/
 */
export function buildPreviewDocument({ html = '', css = '', js = '', cdns = [] } = {}) {
  const safeJs = String(js).replace(/<\/script/gi, '<\\/script');
  const cdnTags = cdns.map((tag) => String(tag).trim()).join('\n  ');
  const bridge = `<script>
  (function () {
    const send = (level, args) => {
      try {
        parent.postMessage({
          source: 'dp-sandbox',
          level,
          message: args.map((a) => {
            if (a instanceof Error) return a.stack || a.message;
            if (typeof a === 'object') {
              try { return JSON.stringify(a, null, 2); } catch { return String(a); }
            }
            return String(a);
          }).join(' ')
        }, '*');
      } catch (_) {}
    };
    ['log', 'info', 'warn', 'error'].forEach((lvl) => {
      const orig = console[lvl].bind(console);
      console[lvl] = (...args) => { send(lvl, args); orig(...args); };
    });
    window.addEventListener('error', (e) => send('error', [e.message + ' (line ' + e.lineno + ')']));
    window.addEventListener('unhandledrejection', (e) => send('error', ['Unhandled Promise:', e.reason]));
  })();
  <\/script>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  ${cdnTags}
  <style>${css}</style>
  ${bridge}
</head>
<body>
  ${html}
  <script>${safeJs}<\/script>
</body>
</html>`;
}

export function extractPartsFromHtml(rawHtml) {
  const doc = new DOMParser().parseFromString(String(rawHtml), 'text/html');
  const css = [...doc.querySelectorAll('style')].map((el) => el.textContent.trim()).join('\n\n');
  const js = [...doc.querySelectorAll('script:not([src])')].map((el) => el.textContent.trim()).join('\n\n');
  doc.querySelectorAll('style, script:not([src])').forEach((el) => el.remove());
  return { html: doc.body ? doc.body.innerHTML.trim() : '', css, js };
}
