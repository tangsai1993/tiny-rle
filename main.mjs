import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs';for(let f of R('/input'))if(f.endsWith('.in'))W('/output/'+f.slice(0,-2)+'out',F('/input/'+f,'utf8').trim().split(/\s+/).slice(1).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'))

