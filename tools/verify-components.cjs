const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const dirs=fs.readdirSync(root,{withFileTypes:true}).filter(e=>e.isDirectory()&&fs.existsSync(path.join(root,e.name,'verify.cjs'))).map(e=>e.name).sort();
if(!dirs.length)throw Error('No components found');
for(const folder of dirs){console.log('Testing',folder);execFileSync(process.execPath,[path.join(root,folder,'verify.cjs')],{stdio:'inherit'});}
