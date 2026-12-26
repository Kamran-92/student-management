// Create services/ai/.venv and install its requirements (Windows + macOS/Linux).
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const aiDir = path.join(root, 'services', 'ai');
const venvPython =
  process.platform === 'win32'
    ? path.join(aiDir, '.venv', 'Scripts', 'python.exe')
    : path.join(aiDir, '.venv', 'bin', 'python');
const systemPython = process.platform === 'win32' ? 'python' : 'python3';

function run(command, args) {
  const result = spawnSync(command, args, { cwd: aiDir, stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (!existsSync(venvPython)) run(systemPython, ['-m', 'venv', '.venv']);
run(venvPython, ['-m', 'pip', 'install', '--upgrade', 'pip']);
run(venvPython, ['-m', 'pip', 'install', '-r', 'requirements.txt']);
console.log('AI service environment ready. Start it with: pnpm dev:ai');
