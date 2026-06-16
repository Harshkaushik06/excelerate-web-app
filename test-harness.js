const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const indexPath = path.join(__dirname, 'index.html');
const html = fs.readFileSync(indexPath, 'utf8');

const mockData = {
  count: 2,
  entries: [
    {
      API: 'Cat Facts',
      Description: 'Random cat facts and info',
      Auth: '',
      HTTPS: true,
      Cors: 'no',
      Link: 'https://cat-fact.herokuapp.com',
    },
    {
      API: 'Example API',
      Description: 'A sample API entry used for tests',
      Auth: '',
      HTTPS: true,
      Cors: 'yes',
      Link: 'https://example.com',
    },
  ],
};

const dom = new JSDOM(html, {
  url: `file://${indexPath}`,
  runScripts: 'dangerously',
  resources: 'usable',
  beforeParse(window) {
    // Provide a fetch implementation that returns mockData
    window.fetch = (url) => {
      console.log('[test-harness] fetch called with', url);
      return Promise.resolve({
        ok: true,
        status: 200,
        json: async () => mockData,
      });
    };
    // forward console to Node console
    window.console = console;
  },
});

// Wait for the window 'load' so external scripts have run
dom.window.addEventListener('load', () => {
  const { document } = dom.window;
  console.log('[test-harness] DOM loaded');

  const input = document.getElementById('searchInput');
  const button = document.getElementById('searchButton');
  const results = document.getElementById('resultsContainer');

  if (!input || !button || !results) {
    console.error('[test-harness] Required DOM elements not found');
    process.exit(2);
  }

  // Simulate a user entering a query and clicking Search
  input.value = 'cat';
  console.log('[test-harness] Triggering search for "cat"');
  button.click();

  // Poll the results container until updated or timeout
  const checkInterval = 100;
  let waited = 0;
  const maxWait = 5000;

  const intervalId = setInterval(() => {
    waited += checkInterval;
    const inner = results.textContent.trim();
    if (inner && !inner.includes('Loading')) {
      clearInterval(intervalId);
      console.log('[test-harness] Results updated:');
      console.log(results.innerHTML);
      process.exit(0);
    }
    if (waited >= maxWait) {
      clearInterval(intervalId);
      console.error(
        '[test-harness] Timeout waiting for results. Container content:'
      );
      console.error(results.innerHTML);
      process.exit(3);
    }
  }, checkInterval);
});
