// Tells the daily workflow whether an article with a future date is due today.
// It also looks at yesterday, in case GitHub skipped a run.
import { appendFileSync, readdirSync, readFileSync } from 'node:fs';

const day = (offset) => new Date(Date.now() + offset * 864e5).toISOString().slice(0, 10);
const recent = [day(-1), day(0)];
const field = (matter, name) => matter.match(new RegExp(`^${name}:\\s*['"]?([^'"\\s]+)`, 'm'))?.[1];

const due = readdirSync('src/content/blog').filter((file) => {
  if (!file.endsWith('.md')) return false;
  const matter = readFileSync(`src/content/blog/${file}`, 'utf8').split(/^---\s*$/m)[1] ?? '';
  return field(matter, 'draft') === 'false' && recent.includes(field(matter, 'published')?.slice(0, 10));
});
console.log(due.length ? `Due: ${due.join(', ')}` : 'Nothing is due.');
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `due=${due.length > 0}\n`);
