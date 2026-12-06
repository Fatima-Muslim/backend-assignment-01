(function () {
  'use strict';

  // Mobile documentation sidebar toggle
  const sidebarToggle = document.getElementById('docsSidebarToggle');
  const sidebar = document.getElementById('docsSidebar');

  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('is-open');
      sidebarToggle.setAttribute('aria-expanded', String(isOpen));
      sidebarToggle.textContent = isOpen ? 'Close' : 'Menu';
    });

    sidebar.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 1024) {
          sidebar.classList.remove('is-open');
          sidebarToggle.setAttribute('aria-expanded', 'false');
          sidebarToggle.textContent = 'Menu';
        }
      });
    });
  }

  // Active section highlighting on scroll
  const sidebarLinks = Array.from(document.querySelectorAll('.docs-sidebar-nav a[data-section]'));
  const observedSections = sidebarLinks
    .map((link) => document.getElementById(link.getAttribute('data-section')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const activeId = visible[0].target.id;
          sidebarLinks.forEach((link) => {
            const isMatch = link.getAttribute('data-section') === activeId;
            link.classList.toggle('is-active', isMatch);
          });
        }
      },
      {
        rootMargin: '-90px 0px -65% 0px',
        threshold: 0.05,
      }
    );

    observedSections.forEach((section) => observer.observe(section));
  }

  // Expand / collapse endpoint cards
  document.querySelectorAll('[data-toggle-endpoint]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-endpoint');
      const bodyEl = document.getElementById(targetId);
      if (!bodyEl) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));
      btn.textContent = isExpanded ? 'Expand' : 'Collapse';
      bodyEl.hidden = isExpanded;
    });
  });

  // Interactive "Try It Yourself" API Playgrounds
  document.querySelectorAll('[data-playground]').forEach((box) => {
    const endpointType = box.getAttribute('data-endpoint-type');
    const basePath = box.getAttribute('data-base-path');
    const baseUrl = box.getAttribute('data-base-url') || '';

    const form = box.querySelector('[data-playground-form]');
    const resolvedUrlEl = box.querySelector('[data-resolved-url]');
    const sendBtn = box.querySelector('[data-send-btn]');
    const clearBtn = box.querySelector('[data-clear-btn]');
    const resultBox = box.querySelector('[data-result-box]');
    const statusBadge = box.querySelector('[data-status-badge]');
    const timeBadge = box.querySelector('[data-time-badge]');
    const resultJsonEl = box.querySelector('[data-result-json]');
    const copyResponseBtn = box.querySelector('[data-copy-response]');

    let latestRawResponse = '';

    function buildRequestPath() {
      if (endpointType === 'collection') {
        const limitInput = form.querySelector('input[name="limit"]');
        const skipInput = form.querySelector('input[name="skip"]');
        const params = new URLSearchParams();

        if (limitInput && limitInput.value.trim() !== '') {
          params.set('limit', limitInput.value.trim());
        }
        if (skipInput && skipInput.value.trim() !== '') {
          params.set('skip', skipInput.value.trim());
        }

        const qs = params.toString();
        return qs ? `${basePath}?${qs}` : basePath;
      }

      const idInput = form.querySelector('input[name="id"]');
      const rawId = idInput ? idInput.value.trim() : '';
      return rawId ? `${basePath}/${encodeURIComponent(rawId)}` : `${basePath}/`;
    }

    function syncPreviewUrl() {
      const relativePath = buildRequestPath();
      if (resolvedUrlEl) {
        resolvedUrlEl.textContent = `${baseUrl}${relativePath}`;
      }
    }

    form.querySelectorAll('input').forEach((input) => {
      input.addEventListener('input', syncPreviewUrl);
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const relativePath = buildRequestPath();

      sendBtn.disabled = true;
      sendBtn.textContent = 'Sending...';
      const startedAt = performance.now();

      try {
        const response = await fetch(relativePath, {
          headers: { Accept: 'application/json' },
        });
        const elapsedMs = Math.round(performance.now() - startedAt);
        const text = await response.text();

        let formatted = text;
        try {
          formatted = JSON.stringify(JSON.parse(text), null, 2);
        } catch {
          // Leave raw text if non-JSON response occurs
        }

        latestRawResponse = formatted;
        resultBox.hidden = false;

        const statusLabel = response.statusText || (response.ok ? 'OK' : 'Error');
        statusBadge.textContent = `${response.status} ${statusLabel}`;
        statusBadge.classList.toggle('is-error', !response.ok);

        timeBadge.textContent = `${elapsedMs} ms`;
        resultJsonEl.textContent = formatted;
        if (window.DummyJsonUI) {
          window.DummyJsonUI.highlightJsonElement(resultJsonEl);
        }

        copyResponseBtn.setAttribute('data-copy-text', latestRawResponse);
      } catch (err) {
        const elapsedMs = Math.round(performance.now() - startedAt);
        latestRawResponse = JSON.stringify(
          { message: err.message || 'Network request failed', status: 0 },
          null,
          2
        );
        resultBox.hidden = false;
        statusBadge.textContent = 'Network Error';
        statusBadge.classList.add('is-error');
        timeBadge.textContent = `${elapsedMs} ms`;
        resultJsonEl.textContent = latestRawResponse;
        if (window.DummyJsonUI) {
          window.DummyJsonUI.highlightJsonElement(resultJsonEl);
        }
        copyResponseBtn.setAttribute('data-copy-text', latestRawResponse);
      } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = 'Send Request';
      }
    });

    clearBtn.addEventListener('click', () => {
      resultBox.hidden = true;
      resultJsonEl.textContent = '';
      latestRawResponse = '';
      copyResponseBtn.setAttribute('data-copy-text', '');
    });
  });
})();
