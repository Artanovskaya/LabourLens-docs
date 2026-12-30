import { execSync } from 'node:child_process';

function computeBuildStamp(): string {
  const envSha = (process.env.CF_PAGES_COMMIT_SHA || process.env.GITHUB_SHA || '').trim();
  let sha = envSha ? envSha.slice(0, 7) : 'dev';
  if (!envSha) {
    try {
      sha = execSync('git rev-parse --short HEAD', {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
    } catch {
      sha = 'dev';
    }
  }
  const utc = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
  return `Build: ${sha} · ${utc}`;
}

// Computed once per build process so all rendered pages share a single deterministic stamp
export const BUILD_STAMP = computeBuildStamp();
