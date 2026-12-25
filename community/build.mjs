/* page.html becomes page.js, so the server can carry it */
import fs from 'node:fs'; const d = new URL('.', import.meta.url); fs.writeFileSync(new URL('page.js', d), 'export default ' + JSON.stringify(fs.readFileSync(new URL('page.html', d), 'utf8')) + ';\n');
