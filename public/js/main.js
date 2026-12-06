(function () {
  'use strict';

  document.querySelectorAll('[data-fallback-img]').forEach((img) => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      if (img.nextElementSibling) {
        img.nextElementSibling.style.display = 'flex';
      }
    });
  });

  function createTokenSpan(className, text) {
    const span = document.createElement('span');
    if (className) span.className = className;
    span.textContent = text;
    return span;
  }

  function highlightJsonElement(el) {
    const text = el.textContent || '';
    const fragment = document.createDocumentFragment();
    const tokenRegex =
      /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false)\b|\bnull\b|-?\d+(?:\.\d+)?/g;

    let lastIndex = 0;
    let match;
    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        fragment.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }

      const [fullMatch, strLiteral, colonPart, boolLiteral] = match;
      if (strLiteral !== undefined) {
        if (colonPart) {
          fragment.appendChild(createTokenSpan('tok-key', strLiteral));
          fragment.appendChild(document.createTextNode(colonPart));
        } else {
          fragment.appendChild(createTokenSpan('tok-string', strLiteral));
        }
      } else if (boolLiteral !== undefined) {
        fragment.appendChild(createTokenSpan('tok-boolean', fullMatch));
      } else if (fullMatch === 'null') {
        fragment.appendChild(createTokenSpan('tok-null', fullMatch));
      } else {
        fragment.appendChild(createTokenSpan('tok-number', fullMatch));
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
    }

    el.textContent = '';
    el.appendChild(fragment);
  }

  function highlightJsElement(el) {
    const text = el.textContent || '';
    const fragment = document.createDocumentFragment();
    const tokenRegex =
      /('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|\b(const|let|var|await|async|return|try|catch|function)\b|\b(fetch|json|log)\b/g;

    let lastIndex = 0;
    let match;
    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        fragment.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }

      const [fullMatch, strLiteral, keyword, fnName] = match;
      if (strLiteral !== undefined) {
        fragment.appendChild(createTokenSpan('tok-string', strLiteral));
      } else if (keyword !== undefined) {
        fragment.appendChild(createTokenSpan('tok-keyword', keyword));
      } else if (fnName !== undefined) {
        fragment.appendChild(createTokenSpan('tok-func', fnName));
      } else {
        fragment.appendChild(document.createTextNode(fullMatch));
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
    }

    el.textContent = '';
    el.appendChild(fragment);
  }

  window.DummyJsonUI = {
    highlightJsonElement,
    highlightJsElement,
  };

  // Highlight initial static code blocks
  document.querySelectorAll('[data-highlight="json"]').forEach(highlightJsonElement);
  document.querySelectorAll('[data-highlight="js"]').forEach(highlightJsElement);

  // Copy-to-clipboard handler
  async function copyText(text, button) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    if (button) {
      const original = button.textContent;
      button.textContent = 'Copied!';
      setTimeout(() => {
        button.textContent = original;
      }, 1800);
    }
  }

  document.addEventListener('click', (event) => {
    const copyBtn = event.target.closest('.copy-btn');
    if (!copyBtn) return;

    const explicitText = copyBtn.getAttribute('data-copy-text');
    if (explicitText !== null) {
      copyText(explicitText, copyBtn);
      return;
    }

    const targetSelector = copyBtn.getAttribute('data-copy-target');
    if (targetSelector) {
      const targetEl = document.querySelector(targetSelector);
      if (targetEl) {
        copyText(targetEl.textContent.trim(), copyBtn);
      }
    }
  });

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileDrawer.hidden = isExpanded;
    });
  }

  // Home Quick Start Live Request Button
  const quickBtn = document.getElementById('runQuickDemoBtn');
  const quickOutput = document.getElementById('quickDemoOutput');
  const quickStatus = document.getElementById('quickDemoStatus');
  const quickTime = document.getElementById('quickDemoTime');
  const quickJson = document.getElementById('quickDemoJson');

  if (quickBtn && quickOutput && quickStatus && quickTime && quickJson) {
    quickBtn.addEventListener('click', async () => {
      quickBtn.disabled = true;
      quickBtn.textContent = 'Loading...';
      const started = performance.now();

      try {
        const res = await fetch('/api/posts?limit=3&skip=0');
        const elapsed = Math.round(performance.now() - started);
        const payload = await res.json();

        quickOutput.hidden = false;
        quickStatus.textContent = `${res.status} ${res.statusText || (res.ok ? 'OK' : 'Error')}`;
        quickStatus.classList.toggle('is-error', !res.ok);
        quickTime.textContent = `${elapsed} ms`;
        quickJson.textContent = JSON.stringify(payload, null, 2);
        highlightJsonElement(quickJson);
      } catch (err) {
        quickOutput.hidden = false;
        quickStatus.textContent = 'Network Error';
        quickStatus.classList.add('is-error');
        quickTime.textContent = '0 ms';
        quickJson.textContent = JSON.stringify({ message: err.message }, null, 2);
        highlightJsonElement(quickJson);
      } finally {
        quickBtn.disabled = false;
        quickBtn.textContent = 'Run Live Request';
      }
    });
  }

  // Live API Health Status Modal
  const healthModal = document.getElementById('healthModal');
  const healthBody = document.getElementById('healthModalBody');
  const closeHealthBtn = document.getElementById('closeHealthModal');
  const refreshHealthBtn = document.getElementById('refreshHealthBtn');

  function renderHealthRows(data, httpStatus, clientLatency) {
    if (!healthBody) return;
    healthBody.textContent = '';

    const container = document.createElement('div');
    container.className = 'health-rows';

    const rows = [
      ['HTTP Status', `${httpStatus} ${httpStatus === 200 ? 'OK' : 'Unavailable'}`],
      ['API Status', data.status || 'unknown'],
      ['MongoDB Connection', data.database || 'unknown'],
      ['Database Name', data.dbName || 'dummyjson_clone'],
      ['DB Ping Latency', `${data.latencyMs ?? 0} ms`],
      ['Round-Trip Time', `${clientLatency} ms`],
    ];

    rows.forEach(([label, val]) => {
      const row = document.createElement('div');
      row.className = 'health-row';

      const labelEl = document.createElement('span');
      labelEl.className = 'health-row-label';
      labelEl.textContent = label;

      const valEl = document.createElement('span');
      valEl.className = 'health-row-value tabular-nums';
      valEl.textContent = String(val);

      row.appendChild(labelEl);
      row.appendChild(valEl);
      container.appendChild(row);
    });

    healthBody.appendChild(container);
  }

  async function fetchHealthStatus() {
    if (!healthBody) return;
    healthBody.textContent = 'Checking live MongoDB connectivity...';
    const started = performance.now();

    try {
      const res = await fetch('/api/health');
      const clientLatency = Math.round(performance.now() - started);
      const data = await res.json();
      renderHealthRows(data, res.status, clientLatency);
    } catch (err) {
      renderHealthRows(
        { status: 'error', database: 'unreachable', dbName: 'dummyjson_clone', latencyMs: 0 },
        503,
        0
      );
    }
  }

  function openHealthModal() {
    if (!healthModal) return;
    healthModal.hidden = false;
    healthModal.setAttribute('aria-hidden', 'false');
    if (mobileDrawer && menuToggle) {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    }
    fetchHealthStatus();
  }

  function closeHealthModal() {
    if (!healthModal) return;
    healthModal.hidden = true;
    healthModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-open-health-modal]').forEach((btn) => {
    btn.addEventListener('click', openHealthModal);
  });

  if (closeHealthBtn) {
    closeHealthBtn.addEventListener('click', closeHealthModal);
  }

  if (refreshHealthBtn) {
    refreshHealthBtn.addEventListener('click', fetchHealthStatus);
  }

  if (healthModal) {
    healthModal.addEventListener('click', (event) => {
      if (event.target === healthModal) {
        closeHealthModal();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !healthModal.hidden) {
        closeHealthModal();
      }
    });
  }
})();
