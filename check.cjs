const assert = require('node:assert/strict')
const fs = require('node:fs')
const elements = {}
class Element {
  children = []
  style = {}
  append(el){this.children.push(el)}
  replaceChildren(){this.children=[]}
  setAttribute(k,v){this[k]=v}
  focus(){}
  scrollIntoView(){}
  click(){elements.download=this.href}
}
const document = {getElementById:id=>elements[id]??=new Element(), createElement:()=>new Element()}
const window = {addEventListener(){}}
const data = new Map()
const localStorage = {setItem:(k,v)=>data.set(k,String(v)),getItem:k=>data.get(k),removeItem:k=>data.delete(k)}
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+ `
for (const [y,n] of [[1900,365],[2000,366],[2027,365],[2028,366],[2100,365]]) {
 selected = new Date(y,0,1)
 render()
 const cells=$('grid').children.flatMap(m=>m.children.slice(8))
 assert.equal(cells.length,n)
 assert.equal(new Set(cells.map(c=>c.title)).size,n)
 if(y===2100) assert(cells.every(c=>c.disabled))
}
selected = new Date(2000,1,29)
render()
for (let i=1;i<=10;i++) {
 $('scale').children[i-1].onclick()
 assert.equal(rows[0][1],i)
 assert.equal($('grid').children[1].children.at(-1).style.background,colours[i-1])
}
$('export').onclick()
assert(decodeURIComponent(elements.download).includes('2000-02-29,10'))
$('prev').onclick()
assert.equal(rows.length,0)
$('next').onclick()
$('grid').children[1].children.at(-1).onclick()
$('clear').onclick()
assert.equal(data.size,0)
console.log('Daygrid checks passed')
`)
