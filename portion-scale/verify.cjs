const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files']});try{
for(const width of [930,390,320])for(const reducedMotion of ['no-preference','reduce']){
const page=await browser.newPage({viewport:{width,height:900},reducedMotion,hasTouch:width<500});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href);await page.waitForFunction(()=>customElements.get('bento-portion-scale'));
assert.equal(await page.locator('img').evaluate(async i=>{await i.decode();return i.naturalWidth>1000}),true);
const root=page.locator('bento-portion-scale'),range=page.getByRole('slider',{name:/Number of servings/}),plus=page.getByRole('button',{name:'One more serving'}),minus=page.getByRole('button',{name:'One fewer serving'});
await page.evaluate(()=>{window.results=[];document.querySelector('bento-portion-scale').addEventListener('bento-change',e=>results.push(e.detail.servings));});
const check=async n=>{assert.equal(await root.evaluate(el=>el.servings),n);assert.deepEqual(await root.evaluate(el=>el.ingredients),{rice:n*80,mushroom:n*50,scallion:n*10});assert.equal(await range.inputValue(),String(n));assert.equal(await page.locator('form').evaluate(f=>new FormData(f).get('servings')),String(n));assert.equal(await page.locator('[data-ingredient=rice]').textContent(),n*80+' g');};
await check(2);await plus.click();await check(3);await range.focus();await page.keyboard.press('End');await check(8);assert(await plus.isDisabled());await page.keyboard.press('Home');await check(1);assert(await minus.isDisabled());await plus.click();await check(2);await plus.click();await check(3);await page.getByRole('button',{name:'Reset recipe'}).click();await check(2);
assert.deepEqual(await page.evaluate(()=>results),[3,8,1,2,3,2]);assert.equal(await root.evaluate(el=>el.setServings(NaN)),false);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);
await page.close();console.log('PASS',width,reducedMotion);}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
