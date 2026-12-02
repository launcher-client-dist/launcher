// Publishes dist/ to the gh-pages branch of origin (GitHub Pages serves that branch).
//
// The push replaces gh-pages, so it refuses to run unless this checkout already holds whatever is live:
//  - the working tree is clean and HEAD is exactly origin/site (pushed, and nothing newer there), so the next
//    person deploys from the same source;
//  - the live gh-pages tip is a "Deploy site <sha>" commit whose <sha> is in HEAD's history. A deploy made from a
//    source that was never pushed, or a commit made straight on gh-pages, stops here instead of being wiped.
// SITE_DEPLOY_OVER=<live gh-pages sha> lets one deploy replace that exact tip anyway, once you have checked what it
// held (`git diff <tip> -- ...` against your dist/).
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const rootGit = (...args) => execFileSync('git', args, { cwd: root }).toString().trim();
const tryGit = (...args) => {
  try {
    return rootGit(...args);
  } catch {
    return null;
  }
};
const stop = (msg) => {
  console.error(`\nDeploy stopped: ${msg}\n`);
  process.exit(1);
};
const remote = rootGit('remote', 'get-url', 'origin');

if (rootGit('status', '--porcelain')) stop('the working tree has changes. Commit and push them to site first.');
execFileSync('git', ['fetch', '-q', 'origin', 'site', 'gh-pages'], { cwd: root, stdio: 'inherit' });
const head = rootGit('rev-parse', 'HEAD');
const site = rootGit('rev-parse', 'origin/site');
if (head !== site) {
  const behind = tryGit('merge-base', '--is-ancestor', site, head) === null;
  stop(behind
    ? `origin/site (${site.slice(0, 7)}) has commits this checkout lacks. Pull site (merge) first.`
    : `HEAD (${head.slice(0, 7)}) is not pushed. Push it to site first, so the next deploy starts from it.`);
}

const live = rootGit('rev-parse', 'origin/gh-pages');
if (process.env.SITE_DEPLOY_OVER !== live) {
  const subject = rootGit('log', '-1', '--format=%s', live);
  const author = rootGit('log', '-1', '--format=%an, %ad', '--date=iso', live);
  const from = /^Deploy site ([0-9a-f]{7,40})$/.exec(subject)?.[1];
  const known = from && tryGit('rev-parse', '--verify', '-q', `${from}^{commit}`);
  if (!from || !known || tryGit('merge-base', '--is-ancestor', known, head) === null) {
    stop([
      `the live site (gh-pages ${live.slice(0, 7)}: "${subject}", ${author}) was not built from this history.`,
      from && !known ? `Its source ${from} is not on site: ask its author to push it to site, then pull.` : null,
      !from ? 'It is not a deploy commit (an edit made straight on gh-pages): bring that change into src/.' : null,
      `Only after checking what it holds: SITE_DEPLOY_OVER=${live} npm run deploy`,
    ].filter(Boolean).join('\n'));
  }
}

// dist/ is a fresh repo, so its commit would take the global git identity: author it as this repo's commits are.
const identity = (key) => {
  try {
    return rootGit('config', key);
  } catch {
    throw new Error(`No ${key} for this repo: set it with \`git config ${key} ...\` before deploying.`);
  }
};
const user = ['-c', `user.name=${identity('user.name')}`, '-c', `user.email=${identity('user.email')}`];
const git = (...args) => execFileSync('git', [...user, ...args], { cwd: dist, stdio: 'inherit' });

writeFileSync(path.join(dist, '.nojekyll'), '');
writeFileSync(path.join(dist, 'CNAME'), 'opengea.tech\n');
git('init', '-q', '-b', 'gh-pages');
git('add', '-A');
git('commit', '-q', '-m', `Deploy site ${head.slice(0, 7)}`);
// Lease on the tip checked above: if someone deploys meanwhile, this push fails instead of replacing theirs.
git('push', `--force-with-lease=gh-pages:${live}`, remote, 'gh-pages');
