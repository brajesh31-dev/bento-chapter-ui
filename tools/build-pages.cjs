const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=path.join(root,'_site');fs.mkdirSync(out);
for(const file of ['index.html','gallery.js','gallery.css'])fs.copyFileSync(path.join(root,file),path.join(out,file));
for(const d of fs.readdirSync(root,{withFileTypes:true}).filter(e=>e.isDirectory()&&fs.existsSync(path.join(root,e.name,'verify.cjs')))){
 const dir=path.join(root,d.name),dest=path.join(out,d.name);fs.mkdirSync(dest);
 const manifest=require(path.join(dir,'package.json'));
 for(const f of manifest.files)fs.copyFileSync(path.join(dir,f),path.join(dest,f));
}
