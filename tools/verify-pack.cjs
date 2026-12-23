const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{execFileSync}=require('node:child_process'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),temp=fs.mkdtempSync(path.join(os.tmpdir(),'bento-pack-'));
const dirs=fs.readdirSync(root,{withFileTypes:true}).filter(e=>e.isDirectory()&&fs.existsSync(path.join(root,e.name,'verify.cjs'))).map(e=>e.name).sort();
try{const env={...process.env,npm_config_cache:path.join(temp,'cache')};const archives=[];
for(const d of dirs){const dir=path.join(root,d);const [packed]=JSON.parse(execFileSync('npm',['pack','--offline','--ignore-scripts','--json','--pack-destination',temp],{cwd:dir,env,encoding:'utf8'}));const manifest=require(path.join(dir,'package.json'));assert.equal(packed.name,manifest.name);assert.equal(packed.version,manifest.version);for(const f of manifest.files)assert(packed.files.some(x=>x.path===f),d+'/'+f);archives.push(path.join(temp,packed.filename));}
execFileSync('npm',['install','--prefix',path.join(temp,'consumer'),'--offline','--ignore-scripts','--no-audit','--no-fund',...archives],{env,stdio:'inherit'});
for(const d of dirs){const dir=path.join(root,d),m=require(path.join(dir,'package.json'));const installed=path.join(temp,'consumer','node_modules',m.name);for(const f of m.files)assert.deepEqual(fs.readFileSync(path.join(installed,f)),fs.readFileSync(path.join(dir,f)),d+'/'+f);}console.log('Verified byte-identical clean installs:',dirs.length);
}finally{fs.rmSync(temp,{recursive:true,force:true})}
