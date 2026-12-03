const path = require('path');
const { resolveProjectRoot } = require('../skills/_shared/project-root.js');

describe('project root resolution', () => {
  test('uses the active git repository root', () => {
    const execFile = jest.fn(() => '  /repo/root  \n');
    expect(resolveProjectRoot('/repo/root/subdir', execFile)).toBe('/repo/root');
    expect(execFile).toHaveBeenCalledWith(
      'git',
      ['rev-parse', '--show-toplevel'],
      expect.objectContaining({ cwd: path.resolve('/repo/root/subdir') })
    );
  });

  test('falls back to the resolved cwd outside a git repository', () => {
    const execFile = jest.fn(() => {
      throw new Error('not a git repository');
    });
    expect(resolveProjectRoot('/tmp/not-a-repo', execFile)).toBe(path.resolve('/tmp/not-a-repo'));
  });
});
