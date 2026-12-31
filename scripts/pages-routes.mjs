// GitHub Pages has no rewrites: give each route its own copy of the app, so it loads with a 200.
// Pages serves /contact from contact.html, and the old /contact.html address is tidied to /contact.
import { readFileSync, writeFileSync } from 'node:fs';
const routes = ['projects', 'contact', 'contact-thanks', 'tufts-magazine', 'tufts-university-web-standard', 'boston-college-redesign'];
const tidy = "<script>if(location.pathname.endsWith('.html'))history.replaceState(null,'',location.pathname.slice(0,-5)+location.search)</script>";
const page = readFileSync('build/index.html', 'utf8').replace('<head>', '<head>' + tidy);
for (const r of routes) writeFileSync(`build/${r}.html`, page);
