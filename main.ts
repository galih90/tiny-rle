import fs from"fs"
fs.readdirSync("/input").map(f=>fs.writeFileSync(`/output/${f.slice(0,-2)}out`,fs.readFileSync("/input/"+f,"utf8").replace(/.*\n/,"").replace(/(.)\1*/g,(m,c)=>m.length+c)))