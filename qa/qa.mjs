import { chromium } from 'playwright'
import fs from 'fs'
const axeSrc = fs.readFileSync('node_modules/axe-core/axe.min.js','utf8')
const out='/tmp/tisethor-qa-shots'; fs.mkdirSync(out,{recursive:true})
const U='http://localhost:4173/tisethor-demo'
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox']})
const res=[]; const ok=(n,c,x='')=>{res.push([c?'PASS':'FAIL',n,x]);}
const errs=[]
const W=[[1440,900],[768,1024],[390,844]]
async function newPage(w,h,opts={}){const c=await b.newContext({viewport:{width:w,height:h},...opts});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));await p.addInitScript(()=>sessionStorage.setItem('tisethor-intro-seen','1'));return p}
// ---- flow test + screenshots per width
for (const [w,h] of W){
  const p=await newPage(w,h)
  const shot=async(n)=>{await p.waitForTimeout(150);await p.screenshot({path:`${out}/${n}-${w}.png`,fullPage:true})}
  await p.goto(U+'/shop'); await shot('shop')
  ok(`${w} shop: 3 cards`, await p.locator('.card').count()===3)
  await p.goto(U+'/bag'); await shot('bag-empty')
  ok(`${w} bag empty state`, (await p.textContent('h1')).includes('empty'))
  await p.goto(U+'/checkout'); await p.waitForSelector('h1'); ok(`${w} checkout empty -> /bag`, p.url().endsWith('/bag'))
  await p.goto(U+'/order-confirmation'); await shot('confirmation-none')
  await p.goto(U+'/products/lip-crayon'); await shot('product')
  ok(`${w} lip crayon gallery: 2 photos, 2 thumbs, 2 arrows`, await p.locator('.thumb').count()===2 && await p.locator('.g-btn').count()===2)
  ok(`${w} one gallery stage image area (no duplicate product)`, await p.locator('.gallery-stage').count()===1)
  await p.locator('.g-btn').last().click(); await p.waitForTimeout(250)
  ok(`${w} next arrow selects 2nd thumb`, await p.locator('.thumb').nth(1).getAttribute('aria-pressed')==='true')
  await p.locator('.thumb').first().click(); ok(`${w} thumb selects 1st photo`, await p.locator('.thumb').first().getAttribute('aria-pressed')==='true')
  await p.goto(U+'/products/eyeliner-pencil'); ok(`${w} eyeliner gallery: 3 thumbs`, await p.locator('.thumb').count()===3)
  await p.goto(U+'/products/lip-crayon')
  // qty min
  ok(`${w} decrement disabled at 1`, await p.locator('[aria-label="Decrease quantity"]').isDisabled())
  await p.click('[aria-label="Increase quantity"]'); await p.click('.btn-dark')
  ok(`${w} toast text`, (await p.textContent('.toast')).includes('2 × Lip Crayon'))
  ok(`${w} bag count 2`, (await p.textContent('.bag-link')).includes('(2)'))
  await p.evaluate(()=>{const b=document.querySelector('.buy .btn');b.click();b.click()}) // rapid clicks while locked
  ok(`${w} rapid add prevented`, (await p.textContent('.bag-link')).includes('(2)'))
  await p.waitForTimeout(1300)
  // second product
  await p.goto(U+'/products/lash-mascara'); await p.click('.btn-dark')
  ok(`${w} bag count persists across route (3)`, (await p.textContent('.bag-link')).includes('(3)'))
  await p.reload(); ok(`${w} bag persists after refresh`, (await p.textContent('.bag-link')).includes('(3)'))
  await p.goto(U+'/bag'); await shot('bag-populated')
  ok(`${w} total 2x22+20=64`, (await p.textContent('.summary')).includes('$64.00'))
  await p.locator('.bag-item').first().locator('[aria-label="Increase quantity"]').click()
  ok(`${w} total recalc 86`, (await p.textContent('.summary')).includes('$86.00'))
  for(let k=0;k<6;k++) await p.evaluate(()=>document.querySelector('.bag-item [aria-label="Decrease quantity"]').click())
  ok(`${w} qty never below 1`, (await p.locator('.bag-item').first().locator('output').textContent())==='1')
  await p.locator('.bag-item').nth(1).getByRole('button',{name:/REMOVE/}).click(); await p.waitForTimeout(900)
  ok(`${w} remove works`, await p.locator('.bag-item').count()===1)
  await p.getByRole('link',{name:'PROCEED TO CHECKOUT'}).click()
  // validation
  await p.click('button[type=submit]'); await shot('checkout-errors')
  ok(`${w} error summary shown+focused`, await p.evaluate(()=>document.activeElement?.className==='err-summary'))
  ok(`${w} 5 inline errors`, await p.locator('.msg-err').count()===5)
  await p.fill('#f-email','bad'); await p.locator('#f-email').blur()
  ok(`${w} bad email message`, (await p.textContent('#d-email')).includes('name@example.com'))
  ok(`${w} no card fields`, await p.locator('input[type=tel],input[name*=card i],input[autocomplete*=cc]').count()===0)
  await p.fill('#f-email','a@example.com');await p.fill('#f-name','Sample Name');await p.fill('#f-address','1 Sample St');await p.fill('#f-city','Cairo');await p.fill('#f-postal','12345')
  await shot('checkout-filled')
  await p.click('button[type=submit]'); await p.waitForURL('**/order-confirmation')
  await shot('confirmation')
  ok(`${w} confirmation says no real order`, (await p.textContent('main')).includes('No real order was placed'))
  ok(`${w} bag cleared after order`, (await p.textContent('.bag-link')).includes('(0)'))
  await p.goto(U+'/'); await shot('home'); await p.goto(U+'/our-story'); await shot('story')
  for (const r of ['/','/shop','/products/eyeliner-pencil','/our-story','/bag','/nope']){await p.goto(U+r); if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) ok(`${w} overflow ${r}`,false)}
  ok(`${w} no horizontal overflow on all routes`, !res.some(r=>r[1].includes(`${w} overflow`)))
  await p.context().close()
}
// ---- axe on each route (desktop + mobile)
for (const [w,h] of [[1440,900],[390,844]]){
  const p=await newPage(w,h)
  for (const r of ['/','/shop','/products/eyeliner-pencil','/products/lip-crayon','/products/lash-mascara','/our-story','/bag','/order-confirmation']){
    await p.goto(U+r); await p.evaluate(axeSrc)
    const v=await p.evaluate(async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']});return r.violations.map(x=>`${x.id}(${x.nodes.length}): ${x.nodes[0].target}`)})
    ok(`axe ${w} ${r}`, v.length===0, v.join(' | '))
  }
  // checkout + bag populated + errors
  await p.goto(U+'/products/eyeliner-pencil'); await p.click('.btn-dark'); await p.goto(U+'/bag'); await p.evaluate(axeSrc)
  let v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(x=>`${x.id}: ${x.nodes[0].target}`)); ok(`axe ${w} bag populated`, v.length===0, v.join(' | '))
  await p.goto(U+'/checkout'); await p.click('button[type=submit]'); await p.evaluate(axeSrc)
  v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(x=>`${x.id}: ${x.nodes[0].target}`)); ok(`axe ${w} checkout errors`, v.length===0, v.join(' | '))
  await p.context().close()
}
// ---- keyboard: skip link, tab order to add to bag, menu
{const p=await newPage(1440,900); await p.goto(U+'/products/eyeliner-pencil'); await p.waitForSelector('h1')
 await p.keyboard.press('Tab'); ok('keyboard: first tab = skip link', await p.evaluate(()=>document.activeElement?.className==='skip-link'))
 await p.keyboard.press('Enter'); ok('keyboard: skip link moves focus to main', await p.evaluate(()=>document.activeElement?.id==='main'))
 let hit=false; for(let i=0;i<30;i++){await p.keyboard.press('Tab'); if(await p.evaluate(()=>document.activeElement?.textContent?.includes('ADD TO BAG'))){hit=true;break}}
 ok('keyboard: reach ADD TO BAG by Tab', hit)
 await p.keyboard.press('Enter'); await p.waitForTimeout(200); ok('keyboard: Enter adds to bag', (await p.textContent('.bag-link')).includes('(1)'))
 const outline=await p.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle); ok('keyboard: visible focus outline', outline==='solid', outline)
 // accordion keyboard
 await p.focus('.acc:nth-of-type(2) button'); await p.keyboard.press('Enter'); ok('keyboard: accordion toggles', await p.getAttribute('.acc:nth-of-type(2) button','aria-expanded')==='true')
 await p.context().close()}
{const p=await newPage(390,844); await p.goto(U+'/shop'); await p.click('.menu-btn'); ok('mobile menu opens', await p.getAttribute('.menu-btn','aria-expanded')==='true')
 await p.keyboard.press('Escape'); ok('mobile menu Escape closes + focus returns', await p.getAttribute('.menu-btn','aria-expanded')==='false' && await p.evaluate(()=>document.activeElement?.className==='menu-btn'))
 const box=await p.locator('.menu-btn').boundingBox(); ok('mobile touch target >=44', box.height>=44&&box.width>=44, JSON.stringify(box))
 await p.goto(U+'/products/lip-crayon'); const q=await p.locator('.qty button').first().boundingBox(); ok('qty target >=44', q.height>=44&&q.width>=44)
 // swipe
 await p.context().close()}
// checkout keyboard-only
{const p=await newPage(1440,900); await p.goto(U+'/products/eyeliner-pencil'); await p.waitForSelector('h1'); await p.click('.buy .btn'); await p.goto(U+'/checkout'); await p.waitForSelector('#f-email')
 await p.focus('#f-email'); await p.keyboard.type('a@example.com'); await p.keyboard.press('Tab'); await p.keyboard.type('Sample Name'); await p.keyboard.press('Tab'); await p.keyboard.type('1 Sample St'); await p.keyboard.press('Tab'); await p.keyboard.type('Cairo'); await p.keyboard.press('Tab'); await p.keyboard.type('12345'); await p.keyboard.press('Tab')
 ok('keyboard: Tab reaches PLACE DEMO ORDER', await p.evaluate(()=>document.activeElement?.textContent==='PLACE DEMO ORDER'))
 await p.keyboard.press('Enter'); await p.waitForURL('**/order-confirmation'); ok('keyboard: checkout completes by keyboard', true)
 await p.context().close()}
// footer + menu icon + spacing
{const p=await newPage(390,844); await p.goto(U+'/shop'); await p.waitForSelector('h1')
 const g=await p.evaluate(()=>{const n=document.querySelector('.footer-inner nav');return [getComputedStyle(n).columnGap,getComputedStyle(n).rowGap,[...n.children].map(a=>a.textContent)]})
 ok('mobile footer has Shop, Our Story, Bag; row gap >=16', g[2].join()==='SHOP,OUR STORY,BAG' && parseInt(g[1])>=16, JSON.stringify(g))
 ok('menu button has svg icon + text, aria-expanded', await p.locator('.menu-btn svg').count()===1 && (await p.getAttribute('.menu-btn','aria-expanded'))==='false')
 ok('no Contact link anywhere', !(await p.textContent('footer')).toLowerCase().includes('contact'))
 await p.goto(U+'/products/lash-mascara'); await p.waitForSelector('h1')
 const gap=await p.evaluate(()=>{const b=document.querySelector('.buy').getBoundingClientRect();const n=document.querySelector('.buy').nextElementSibling.getBoundingClientRect();return n.top-b.bottom})
 ok('>=24px below ADD TO BAG row', gap>=24, String(gap))
 await p.context().close()}
// reduced motion: no animations on intro
{const c=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'}); const p=await c.newPage(); await p.goto(U+'/'); await p.waitForSelector('.intro')
 const an=await p.evaluate(()=>getComputedStyle(document.querySelector('.t-lines line')).animationName); ok('reduced motion: line animation off', an==='none', an)
 await c.close()}
// reduced motion: no lip crayon overlay, keepsake shows open box
{const c=await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'}); const p=await c.newPage(); await p.addInitScript(()=>sessionStorage.setItem('tisethor-intro-seen','1'))
 await p.goto(U+'/products/lip-crayon'); await p.waitForSelector('h1'); ok('reduced motion: no lip crayon overlay', await p.locator('.lc-overlay').count()===0)
 await p.goto(U+'/'); await p.waitForSelector('.kb-tile'); ok('reduced motion: keepsake shows static open box', await p.locator('.kb-closed').count()===0 && await p.locator('.kb-tile img').count()===1)
 await c.close()}
// intro behaviour
{const c=await b.newContext({viewport:{width:1440,height:900}}); const p=await c.newPage(); await p.goto(U+'/'); await p.waitForSelector('.intro'); ok('intro shows first visit', true)
 await p.click('.intro-skip'); await p.waitForTimeout(900); ok('intro skip', await p.locator('.intro').count()===0); await p.goto(U+'/shop'); await p.goto(U+'/'); ok('intro not replayed', await p.locator('.intro').count()===0); await c.close()}
fs.writeFileSync('/tmp/tisethor-qa-results.json',JSON.stringify({res,errs},null,1))
console.log(res.filter(r=>r[0]==='FAIL').map(r=>r.join(' ')).join('\n')||'no failures'); console.log('total',res.length,'pass',res.filter(r=>r[0]==='PASS').length,'console/page errors',errs)
await b.close()
