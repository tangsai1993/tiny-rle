import*as fs from'node:fs'
for(const n of fs.readdirSync('/input'))n.endsWith('.in')&&fs.writeFileSync('/output/'+n.slice(0,-2)+'out',fs.readFileSync('/input/'+n,'utf8').trim().split(/\s+/).slice(1).map(w=>w.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'))
