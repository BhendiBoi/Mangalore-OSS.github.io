// Checks data/rti-tracker and says what is due. node scripts/rti-tracker/check.mjs
import { existsSync, readFileSync } from 'node:fs';
const DIR = new URL('../../data/rti-tracker/', import.meta.url), DAY = 864e5, faults = [];
const COLUMNS = 'request_id,title,why,office,status,received_by_office,answered_on,answer_reference,result,may_be_published,data,issue'.split(',');
const STATUS = ['draft', 'filed', 'answered', 'partly', 'refused', 'appealed', 'closed'];
const cells = (line) => [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1]?.replaceAll('""', '"') ?? m[2]).trim());
const date = (s) => /^\d{4}-\d\d-\d\d$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s) ? Date.parse(s) : NaN;
const day = (t) => new Date(t).toISOString().slice(0, 10), now = Date.parse(day(Date.now()));
const personal = (text, where) => { if (/[\w.+-]+@[\w-]+\.\w/.test(text)) faults.push(`${where}: an email address`); if (/(?:\+91[ -]?)?\b[6-9]\d{4}[ -]?\d{5}\b/.test(text.replace(/https?:\S+/g, ''))) faults.push(`${where}: a phone number`); };

const table = readFileSync(new URL('requests.csv', DIR), 'utf8'), [head, ...lines] = table.trim().split(/\r?\n/), seen = new Set();
if (head !== COLUMNS.join(',')) faults.push('requests.csv: the columns are not the ones in the README');
personal(table, 'requests.csv');
for (const line of lines) {
  const c = cells(line), r = Object.fromEntries(COLUMNS.map((k, i) => [k, c[i] ?? ''])), id = r.request_id, bad = (t) => faults.push(`${id}: ${t}`);
  if (c.length !== COLUMNS.length) bad(`${c.length} cells instead of ${COLUMNS.length}`);
  if (!/^\d{3}$/.test(id) || seen.has(id)) bad('the number is wrong or used twice'); seen.add(id);
  if (!STATUS.includes(r.status)) bad(`the status "${r.status}" is not known`);
  for (const k of ['title', 'why', 'office']) if (!r[k]) bad(`${k} is empty`);
  for (const k of ['received_by_office', 'answered_on']) if (r[k] && Number.isNaN(date(r[k]))) bad(`${k} is not a date like 2027-01-31`);
  if (r.status !== 'draft' && !r.received_by_office) bad('received_by_office is empty');
  if (['answered', 'partly'].includes(r.status) && !(r.answered_on && r.result && r.may_be_published)) bad('answered_on, result or may_be_published is empty');
  if (r.may_be_published && !['yes', 'no', 'not said'].includes(r.may_be_published)) bad('may_be_published is yes, no or not said');
  const file = new URL(`requests/${id}.md`, DIR);
  if (!existsSync(file)) bad('its text is missing'); else {
    const text = readFileSync(file, 'utf8'), body = text.split('## Text to copy')[1]?.trim(), words = body?.split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
    personal(text, `requests/${id}.md`);
    if (!body) bad('no part "Text to copy"'); else if (words > 150) bad(`${words} words, at most 150`); else console.log(`${id} ${r.title}: ${r.status}, ${words} words`);
  }
  const got = date(r.received_by_office);
  if (r.status === 'filed' && !Number.isNaN(got)) { const due = got + 30 * DAY, left = Math.round((due - now) / DAY); console.log(left >= 0 ? `    answer due by ${day(due)}, ${left} days left` : `    LATE by ${-left} days; first appeal by ${day(due + 30 * DAY)}`); }
}
for (const f of faults) console.log('FAULT', f);
console.log(faults.length ? `${faults.length} faults` : 'the RTI tracker is in order');
process.exit(faults.length ? 1 : 0);
