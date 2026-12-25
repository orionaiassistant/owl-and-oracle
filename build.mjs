/* Makes www/ from app/: a copy that needs no internet. Fonts and the astronomy library are put inside the app.
   It stops with an error if any outside address is still loaded. */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const root = path.dirname(new URL(import.meta.url).pathname), A = p => path.join(root, p), need = p => { if (!fs.existsSync(A(p))) { console.error(`Missing ${p}. Run "npm install" first.`); process.exit(1); } return A(p); };
fs.rmSync(A('www'), { recursive: true, force: true }); fs.cpSync(A('app'), A('www'), { recursive: true }); fs.rmSync(A('www/sw.js'), { force: true });
fs.mkdirSync(A('www/vendor/files'), { recursive: true });
fs.copyFileSync(need('node_modules/astronomy-engine/astronomy.browser.min.js'), A('www/vendor/astronomy.js'));
fs.copyFileSync(need('node_modules/@capacitor/core/dist/capacitor.js'), A('www/vendor/capacitor.js'));
let fonts = ''; for (const [f, W] of [['fredoka', [500, 600]], ['nunito', [500, 700, 800, 900]]]) for (const w of W) { const t = fs.readFileSync(need(`node_modules/@fontsource/${f}/${w}.css`), 'utf8'); for (const [, n] of t.matchAll(/url\(\.\/files\/([^)'"]+\.woff2)\)/g)) fs.copyFileSync(need(`node_modules/@fontsource/${f}/files/${n}`), A('www/vendor/files/' + n)); fonts += t.replace(/,\s*url\([^)]*\.woff\)\s*format\(['"]woff['"]\)/g, '') + '\n'; }
fs.writeFileSync(A('www/vendor/fonts.css'), fonts);
fs.writeFileSync(A('www/vendor/native.js'), "window.NATIVE = Object.fromEntries(['Preferences', 'Filesystem', 'Share', 'LocalNotifications'].map(n => [n, Capacitor.registerPlugin(n)]));\n");
let h = fs.readFileSync(A('www/index.html'), 'utf8');
h = h.replace(/<meta name="claude:search"[^>]*>\n?/, '').replace(/<link rel="preconnect"[^>]*>\n?/g, '').replace(/<link rel="stylesheet" href="https:\/\/fonts[^>]*>/, '<link rel="stylesheet" href="vendor/fonts.css">').replace(/<script defer src="https:\/\/cdn[^>]*><\/script>/, '<script defer src="vendor/capacitor.js"></script><script defer src="vendor/native.js"></script><script defer src="vendor/astronomy.js"></script>');
/* the app's own files are started by boot.js, which can also start a newer copy that was fetched later */
const V = +/oracle-(\d+)/.exec(fs.readFileSync(A('app/sw.js'), 'utf8'))[1], NATIVE = 1, own = [...h.matchAll(/<script defer src="(js\/[\w-]+\.js)"><\/script>/g)].map(m => m[1]), css = ['css/app.css'], sum = p => crypto.createHash('sha256').update(fs.readFileSync(A('www/' + p))).digest('hex'), all = [...new Set([...css, ...own, 'js/es.js'])];
h = h.replace(/<script defer src="js\/[\w-]+\.js"><\/script>/g, '').replace('<link rel="stylesheet" href="css/app.css">', '');
fs.writeFileSync(A('www/boot-data.js'), `window.BOOT = ${JSON.stringify({ v: V, n: NATIVE, home: 'https://owl-oracle-community.appclaudebuilding.workers.dev', css, js: own, h: Object.fromEntries(all.map(p => [p, sum(p)])) })};\n`); fs.copyFileSync(A('native/boot.js'), A('www/boot.js'));
h = h.replace('</body>', '<script defer src="boot-data.js"></script><script defer src="boot.js"></script></body>');
fs.writeFileSync(A('www/index.html'), h);
if (/(src|href)="https?:/.test(h)) { console.error('An outside address is still loaded in index.html.'); process.exit(1); }
if (JSON.parse(fs.readFileSync(A('capacitor.config.json'), 'utf8')).appId === 'com.example.oracle') console.warn('Remember to change appId in capacitor.config.json before adding iOS.');
console.log('www is ready and works without internet.');
