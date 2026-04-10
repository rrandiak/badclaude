#!/usr/bin/env node
const path = require('path');
const { spawn } = require('child_process');

let electronBinary;
try {
  electronBinary = require('electron');
} catch (e) {
  console.error('Could not load Electron. Try: npm install -g badclaude');
  process.exit(1);
}

const appPath = path.resolve(__dirname, '..');

const extraArgs = process.platform === 'linux' ? ['--enable-transparent-visuals'] : [];
const child = spawn(electronBinary, [...extraArgs, appPath], {
  stdio: 'ignore',
  windowsHide: true,
});

child.on('error', (err) => {
  console.error('Failed to start badclaude:', err.message);
  process.exit(1);
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
