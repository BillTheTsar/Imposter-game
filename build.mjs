import {copyFile, lstat, mkdir, realpath, rm} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

// Publish only the browser's assets, never the repository, rules, or local files.
const assets = ['index.html', 'styles.css', 'app.js', 'game-core.js', 'questions.js', 'firebase-config.js', 'vendor/qrcode.js'];
const root = await realpath(dirname(fileURLToPath(import.meta.url)));
const output = resolve(root, 'dist');
if (dirname(output) !== root) throw new Error('The build output must stay inside this project.');
const existing = await lstat(output).catch(error => { if (error.code !== 'ENOENT') throw error; });
if (existing?.isSymbolicLink()) throw new Error('Refusing to replace a linked dist directory.');
// The resolved target above is exactly this project's generated dist directory.
await rm(output, {recursive:true, force:true});
await mkdir(join(output, 'vendor'), {recursive:true});
await Promise.all(assets.map(file => copyFile(join(root, file), join(output, file))));
console.log(`Built ${assets.length} public assets in ${output}`);
