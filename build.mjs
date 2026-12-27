import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
const html=readFileSync('index.html','utf8').replace('const hosted=false','const hosted=true')
mkdirSync('dist/server',{recursive:true})
writeFileSync('dist/server/index.js','const HTML='+JSON.stringify(html)+';\n'+readFileSync('worker.mjs','utf8'))
