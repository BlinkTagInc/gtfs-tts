import { execFileSync } from 'node:child_process';

export function pack(destination) {
  const windows = process.platform === 'win32';
  return JSON.parse(
    execFileSync(
      windows ? 'pnpm.cmd' : 'pnpm',
      [
        'pack',
        '--ignore-scripts',
        '--json',
        '--pack-destination',
        windows ? `"${destination}"` : destination,
      ],
      { encoding: 'utf8', shell: windows, timeout: 60000 },
    ),
  );
}
