// Runs the app's real CMS_QUERY (from index.html) against the seed content plus a few
// edge-case docs, and prints the result in Sanity's API shape. Used by browser_test.py.
import {parse, evaluate} from 'groq-js'
import fs from 'node:fs'
const here = new URL('.', import.meta.url).pathname
const htmlPath = process.argv[2] || here + '../index.html'
const seedPath = process.argv[3] || here + '../studio/seed/sample-content.ndjson'
const today = process.argv[4] || new Intl.DateTimeFormat('en-CA', {timeZone: 'America/Los_Angeles'}).format(new Date())
const html = fs.readFileSync(htmlPath, 'utf8')
const query = html.match(/const CMS_QUERY = `([\s\S]*?)`;/)[1]
const docs = fs.readFileSync(seedPath, 'utf8').trim().split('\n').map(l => JSON.parse(l))
// Extra test docs: a draft (must not appear on the public API, simulated by the _id), a past event, an injection attempt
docs.push({_id:'test-xss', _type:'story', title:'<img src=x onerror=alert(1)>Injected', category:'Bakery', isSample:false, consentConfirmed:true, publishedAt:'2026-12-02',
  body:[{_type:'block',_key:'a',style:'normal',markDefs:[],children:[{_type:'span',_key:'b',text:'Bold <script>x()</script>',marks:['strong']}]}]})
docs.push({_id:'test-past', _type:'event', title:'Past event', kind:'Tour', start:'2025-01-01T18:00:00Z', location:'X'})
docs.push({_id:'test-future-banner', _type:'announcement', headline:'Not yet', startDate:'2027-06-01', tone:'sage'})
const tree = parse(query, {params:{today}})
const result = await (await evaluate(tree, {dataset: docs, params:{today}})).get()
process.stdout.write(JSON.stringify({query:'', result}))
