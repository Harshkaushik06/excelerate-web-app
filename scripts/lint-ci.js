const { execSync } = require('child_process');
const fs = require('fs');

try {
  fs.mkdirSync('test-results', { recursive: true });
} catch (err) {
  // ignore
}

try {
  const out = execSync('npx eslint "**/*.js"', { encoding: 'utf8' });
  fs.writeFileSync('test-results/eslint.txt', out, 'utf8');
  console.log('ESLint finished, output written to test-results/eslint.txt');
  process.exit(0);
} catch (err) {
  const stdout = err.stdout ? err.stdout.toString() : '';
  const stderr = err.stderr ? err.stderr.toString() : '';
  fs.writeFileSync('test-results/eslint.txt', stdout + stderr, 'utf8');
  console.error(
    'ESLint reported errors; output written to test-results/eslint.txt'
  );
  process.exit(0);
}
