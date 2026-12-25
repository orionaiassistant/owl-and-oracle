/* Makes the update file that the admin page takes: node update.mjs "What changed" */
import fs from 'node:fs'; import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname), A = p => path.join(root, 'app', p), h = fs.readFileSync(A('index.html'), 'utf8'), v = +/oracle-(\d+)/.exec(fs.readFileSync(A('sw.js'), 'utf8'))[1], js = [...h.matchAll(/<script defer src="(js\/[\w-]+\.js)">/g)].map(m => m[1]), css = ['css/app.css'], files = {};
for (const p of new Set([...css, ...js, 'js/es.js'])) files[p] = fs.readFileSync(A(p), 'utf8');
/* the lesson list for the admin page, read from the lessons themselves */
const lessons = JSON.parse(fs.readFileSync(path.join(root, 'community', 'lessons.json'), 'utf8')), admin = fs.readFileSync(path.join(root, 'community', 'page.html'), 'utf8');
const f = `owl-update-${v}.json`; fs.writeFileSync(path.join(root, f), JSON.stringify({ app: 'owl-live', v, n: 1, name: process.argv[2] || 'Improvements', js, css, files, lessons, admin })); console.log(f, Object.keys(files).length, 'files');
