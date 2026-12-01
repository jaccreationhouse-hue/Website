const { spawn } = require('child_process');
const path = require('path');

console.log('\x1b[36m%s\x1b[0m', '================================================');
console.log('\x1b[36m%s\x1b[0m', '   Starting JAC MediaLand IT Solutions Website   ');
console.log('\x1b[36m%s\x1b[0m', '================================================');
console.log('• Backend Server: http://localhost:5000');
console.log('• Frontend Client: http://localhost:5173');
console.log('• Admin Console:  http://localhost:5174\n');

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

// Start Backend Server
const server = spawn(npmCmd, ['--prefix', 'backend', 'run', 'dev'], {
  stdio: 'pipe',
  shell: true,
});

server.stdout.on('data', (data) => {
  process.stdout.write(`\x1b[33m[Backend]\x1b[0m ${data}`);
});

server.stderr.on('data', (data) => {
  process.stderr.write(`\x1b[31m[Backend Error]\x1b[0m ${data}`);
});

// Start Frontend Client
const client = spawn(npmCmd, ['--prefix', 'frontend', 'run', 'dev'], {
  stdio: 'pipe',
  shell: true,
});

client.stdout.on('data', (data) => {
  process.stdout.write(`\x1b[32m[Frontend]\x1b[0m ${data}`);
});

client.stderr.on('data', (data) => {
  process.stderr.write(`\x1b[31m[Frontend Error]\x1b[0m ${data}`);
});

// Start Admin Console
const admin = spawn(npmCmd, ['--prefix', 'admin', 'run', 'dev'], {
  stdio: 'pipe',
  shell: true,
});

admin.stdout.on('data', (data) => {
  process.stdout.write(`\x1b[35m[Admin]\x1b[0m ${data}`);
});

admin.stderr.on('data', (data) => {
  process.stderr.write(`\x1b[31m[Admin Error]\x1b[0m ${data}`);
});

function cleanup() {
  console.log('\nShutting down dev servers...');
  server.kill();
  client.kill();
  admin.kill();
  process.exit();
}

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
process.on('exit', () => {
  server.kill();
  client.kill();
  admin.kill();
});
