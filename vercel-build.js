const { execSync } = require('child_process');

console.log('Running custom build script...');
execSync('npm install && npm run build', { stdio: 'inherit' });
