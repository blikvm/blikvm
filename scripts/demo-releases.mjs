import fs from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {parseVersion} from './sync-update-index.mjs';

// Use the same stable assets as the device updater, including App-only releases.
export function demoReleases(index) {
  const releases = {};
  for (const target of ['bcm2711', 'sun50i']) {
    const stable = index.targets[target]?.stable;
    releases[target] = {};
    for (const track of ['app', 'system']) {
      const entry = stable?.[track];
      if (!entry?.version || !entry.releaseUrl || parseVersion(entry.version).pre.length) {
        throw new Error(`Missing stable demo release for ${target}/${track}`);
      }
      releases[target][track] = {version:entry.version, releaseUrl:entry.releaseUrl};
    }
  }
  return releases;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const index = JSON.parse(await fs.readFile('static/updates/index.json', 'utf8'));
  console.log(JSON.stringify(demoReleases(index)));
}
