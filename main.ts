f=require('fs');[g]=f.readdirSync('/input')
f.writeFileSync('/output/'+g.slice(0,-2)+'out',f.readFileSync('/input/'+g,'utf8').replace(/.*\n/,'').replace(/([A-Z])\1*/g,m=>m.length+m[0]))