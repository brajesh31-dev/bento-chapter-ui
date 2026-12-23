const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files']});try{
for(const width of [930,390,320])for(const reducedMotion of ['no-preference','reduce']){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href);await page.waitForFunction(()=>customElements.get('bento-box-reveal'));
 assert.equal(await page.locator('img').evaluateAll(async a=>{await Promise.all(a.map(i=>i.decode()));return a.every(i=>i.naturalWidth>1000)}),true);
 const button=page.getByRole('button',{name:'Reveal lunch details'});const root=page.locator('bento-box-reveal');
 await page.evaluate(()=>{window.events=[];document.querySelector('bento-box-reveal').addEventListener('bento-change',e=>events.push(e.detail.open));});
 assert.equal(await root.evaluate(el=>el.open),false);assert.equal(await page.locator('#box-contents').isVisible(),false);
 await button.focus();await page.keyboard.press('Space');assert.equal(await root.evaluate(el=>el.open),true);assert.equal(await page.locator('#box-contents').isVisible(),true);
 await page.getByRole('button',{name:'Hide lunch details'}).click();assert.equal(await root.evaluate(el=>el.open),false);
 await button.click();await page.keyboard.press('Escape');assert.equal(await root.evaluate(el=>el.open),false);assert.equal(await button.evaluate(el=>document.activeElement===el),true);
 assert.deepEqual(await page.evaluate(()=>events),[true,false,true,false]);assert.equal(await root.evaluate(el=>el.setOpen(false)),false);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);
 if(width===930&&reducedMotion==='no-preference'){await button.click();await page.waitForTimeout(750);await page.screenshot({path:'/tmp/bento-box-open.png',fullPage:true});await page.keyboard.press('Escape');await page.waitForTimeout(750);await page.screenshot({path:'/tmp/bento-box-closed.png',fullPage:true});}
 await page.close();console.log('PASS',width,reducedMotion);
}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
