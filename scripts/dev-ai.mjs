// Cross-platform launcher for the FastAPI service (Windows + macOS/Linux).
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const aiDir = path.join(root, 'services', 'ai');
const python =
  process.platform === 'win32'
    ? path.join(aiDir, '.venv', 'Scripts', 'python.exe')
    : path.join(aiDir, '.venv', 'bin', 'python');

if (!existsSync(python)) {
  console.error('AI virtual environment not found. Run: pnpm setup:ai');
  process.exit(1);
}

const port = process.env.AI_PORT ?? '8000';
const host = process.env.AI_HOST ?? '0.0.0.0';
const args = ['-m', 'uvicorn', 'app.main:app', '--host', host, '--port', port];
if (process.env.AI_RELOAD !== '0') args.push('--reload');

const child = spawn(python, args, { cwd: aiDir, stdio: 'inherit', env: process.env });
child.on('exit', (code) => process.exit(code ?? 0));
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal));
}
