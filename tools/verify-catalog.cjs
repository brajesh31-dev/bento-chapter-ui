const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),catalog=fs.readFileSync(path.join(root,'index.html'),'utf8');
const folders=fs.readdirSync(root,{withFileTypes:true}).filter(e=>e.isDirectory()&&fs.existsSync(path.join(root,e.name,'package.json'))).map(e=>e.name);
assert(folders.length>0);
for(const slug of folders){const d=path.join(root,slug); const json=require(path.join(d,'package.json')); assert.equal(json.name,'@brajesh31-dev/bento-'+slug);for(const f of ['index.html','README.md','LICENSE','NOTICE.md',slug+'.css',slug+'.js','verify.cjs'])assert(fs.existsSync(path.join(d,f)),slug+'/'+f);const assets=fs.readdirSync(d).filter(n=>n.endsWith('.webp'));assert(assets.length>0);for(const a of assets){const b=fs.readFileSync(path.join(d,a));assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');}assert(catalog.includes(slug+'/index.html'));execFileSync(process.execPath,['--check',path.join(d,slug+'.js')]);}
console.log('Catalog validation:',folders.length,'components');
