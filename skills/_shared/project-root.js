const { execFileSync } = require('child_process');
const path = require('path');

// Resolve the repository the caller is working in, not the toolkit checkout that
// contains the skill. Global skill installs must still review and verify the
// active project, so scripts anchor their writes and checks to this root.
function resolveProjectRoot(cwd = process.cwd(), execFile = execFileSync) {
  const base = path.resolve(cwd);
  try {
    const root = String(execFile('git', ['rev-parse', '--show-toplevel'], {
      cwd: base,
      encoding: 'utf8',
      windowsHide: true,
    })).trim();
    return root || base;
  } catch {
    return base;
  }
}

module.exports = { resolveProjectRoot };
