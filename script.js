if (typeof document === 'undefined') {
  // Running in Node.js (no DOM). Skip browser-only initialization.
  console.log(
    'script.js loaded in non-browser environment; DOM operations skipped.'
  );
} else {
  document.addEventListener('DOMContentLoaded', function () {
    console.log('Web app is ready!');
    const heading = document.querySelector('h1');
    heading.textContent += ' 🚀';

    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const resultsContainer = document.getElementById('resultsContainer');

    function clearResults() {
      resultsContainer.innerHTML = '';
    }

    function showMessage(text, className = 'results-empty') {
      clearResults();
      const p = document.createElement('p');
      p.className = className;
      p.textContent = text;
      resultsContainer.appendChild(p);
    }

    function renderResults(entries) {
      clearResults();
      if (!entries || entries.length === 0) {
        showMessage('No results found. Try another query.');
        return;
      }

      entries.slice(0, 10).forEach((entry) => {
        const item = document.createElement('div');
        item.className = 'results-item';

        const title = document.createElement('strong');
        title.textContent = entry.API || 'Unnamed API';
        item.appendChild(title);

        const desc = document.createElement('p');
        desc.textContent = entry.Description || 'No description provided.';
        item.appendChild(desc);

        const linkP = document.createElement('p');
        const anchor = document.createElement('a');
        anchor.href = entry.Link || '#';
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.textContent = 'Visit API';
        linkP.appendChild(anchor);
        item.appendChild(linkP);

        resultsContainer.appendChild(item);
      });
    }

    function fetchApiData(query) {
      const remoteUrl = `https://api.publicapis.org/entries?title=${encodeURIComponent(query)}`;

      // Prefer a same-origin proxy when running locally to avoid CORS issues.
      // If the page is served from localhost, request the local `/api/entries` proxy.
      let endpoint = remoteUrl;
      try {
        if (
          location &&
          (location.hostname === '127.0.0.1' || location.hostname === 'localhost')
        ) {
          endpoint = `/api/entries?title=${encodeURIComponent(query)}`;
        }
      } catch (e) {
        // ignore (non-browser environment)
      }

      resultsContainer.innerHTML = '<p class="results-empty">Loading results...</p>';

      fetch(endpoint)
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
          }
          return response.json();
        })
        .then((data) => {
          renderResults(data.entries);
        })
        .catch((error) => {
          resultsContainer.innerHTML = `<p class="results-empty">Error loading data: ${error.message}</p>`;
          console.error('Fetch error:', error);
        });
    }

    searchButton.addEventListener('click', function () {
      const query = searchInput.value.trim();
      if (!query) {
        resultsContainer.innerHTML =
          '<p class="results-empty">Please enter a search term.</p>';
        return;
      }
      fetchApiData(query);
    });

    searchInput.addEventListener('keyup', function (event) {
      if (event.key === 'Enter') {
        searchButton.click();
      }
    });
  });
}
