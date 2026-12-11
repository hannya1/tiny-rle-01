const f=require('fs'),d='/input/',n=f.readdirSync(d)[0];
f.writeFileSync('/output/'+n.slice(0,-2)+'out',(''+f.readFileSync(d+n)).replace(/.*\n/,'').replace(/([A-Z])\1*/g,s=>s.length+s[0]))
