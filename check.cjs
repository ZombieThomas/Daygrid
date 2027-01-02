// Run with Node 18+ from the repository root. No network or browser required.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync('index.html','utf8')
const elements = new Map()
const data = new Map()
let downloadBlob, denied = false
class Element {
  children = []
  style = {}
  value = ''
  classList = {toggle() {}}
  set id(id) {elements.set(id,this)}
  append(child) {this.children.push(child)}
  replaceChildren() {this.children=[]}
  setAttribute(k,v) {this[k]=v}
  focus() {}
  scrollIntoView() {}
  click() {return this.onclick?.()}
}
for (const [,id,attributes] of html.matchAll(/ id="([^"]+)"([^>]*)>/g)) {
  const el = new Element()
  el.hidden = attributes.includes('hidden')
  el.id = id
}
const env = {
  document: {getElementById:id=>elements.get(id), createElement:()=>new Element()},
  window: {addEventListener() {}},
  localStorage: {
    setItem(k,v) {if (denied) throw Error('full'); data.set(k,String(v))},
    getItem:k=>data.get(k)??null,
    removeItem:k=>data.delete(k)
  },
  URL: {createObjectURL(blob) {downloadBlob=blob;return 'blob:example'}},
  Blob, setInterval() {}, setTimeout() {}, confirm:()=>true
}
vm.createContext(env)
const run = source=>vm.runInContext(source,env)
const el = id=>elements.get(id)
const rate = score=>el('scale').children[score-1].click()
const select = id=>run("select('"+id+"')")
const storage = id=>'daygrid:'+id
async function test() {
  run(html.split('<script>')[1].split('</script>')[0])
  assert.equal(el('scale').children.length,10)
  assert(el('extras').hidden && el('review').hidden)
  for (const [year,n] of [[1900,365],[2000,366],[2027,365],[2028,366],[2100,365]]) {
    run("selected='"+year+"-01-01'; render()")
    const cells=el('grid').children.flatMap(m=>m.children.slice(8))
    assert.equal(cells.length,n)
    assert.equal(new Set(cells.map(c=>c.title)).size,n)
    assert(cells.filter(c=>c.title.slice(0,10)>run('today()')).every(c=>c.disabled))
  }
  data.set(storage('2000-02-28'),'6')
  select('2000-02-29')
  for (let score=1;score<=10;score++) {
    rate(score)
    assert.equal(JSON.parse(data.get(storage('2000-02-29'))).score,score)
    assert.equal(el('day-2000-02-29').style.background,run('colours['+(score-1)+']'))
  }
  assert(!el('extras').hidden && el('journal').hidden)
  el('write').click()
  el('note').value='<hello> & café'
  el('note').oninput()
  el('tags').children[0].click()
  el('star').click()
  rate(8)
  el('prev').click()
  assert.equal(run('entries.length'),0)
  el('next').click()
  el('reviewButton').click()
  assert.equal(el('average').textContent,'7.0')
  assert.equal(el('high').textContent,1)
  assert.equal(el('stars').textContent,1)
  assert.equal(el('moment').textContent,'29 February · 8/10')
  assert.equal(el('quote').textContent,'<hello> & café\nFriends')
  assert(el('forward').disabled)
  assert.equal(el('months').children.length,12)
  assert.equal(el('distribution').children.length,10)
  el('search').value='CAFÉ'
  el('search').oninput()
  assert.equal(el('memories').children.length,1)
  el('memories').children[0].click()
  assert.equal(el('note').value,'<hello> & café')
  assert.equal(run('current.tags[0]'),'Friends')
  el('export').click()
  assert.equal(await downloadBlob.text(),'date,rating\r\n2000-02-28,6\r\n2000-02-29,8')
  el('backup').click()
  const backup=await downloadBlob.text()
  const restore=async text=>{
    el('file').files=[new Blob([text])]
    await el('file').onchange()
  }
  el('clear').click()
  assert(!data.has(storage('2000-02-29')))
  data.set(storage('2000-02-28'),'9')
  for (const bad of [{id:'2000-02-30'},{score:0},{score:11},{tags:['bad']},{note:3},{id:'2000-02-28'}]) {
    const copy=JSON.parse(backup)
    Object.assign(copy.entries[1],bad)
    await restore(JSON.stringify(copy))
    assert.match(el('status').textContent,/Invalid/)
    assert.equal(data.size,1)
  }
  await restore(backup)
  assert.equal(data.get(storage('2000-02-28')),'9')
  assert.equal(run('current.star'),true)
  denied=true
  rate(1)
  assert(!el('error').hidden)
  assert.equal(run('current.score'),8)
  denied=false
  data.set(storage('2000-02-29'),'3')
  rate(7)
  assert.equal(data.get(storage('2000-02-29')),'3')
  console.log('Daygrid checks passed')
}
test().catch(error=>{console.error(error);process.exitCode=1})
