import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';
import {BASE,TU_VI,BAT_TU,chromium} from './chung.mjs';
const dir=path.resolve(process.argv[2]||'../docs/thiet_ke/anh_mau_lam_ngoc/r13');fs.mkdirSync(dir,{recursive:true});
const b=await chromium.launch();const mesures=[];
async function mo(w,t){const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'no-preference'});await c.addInitScript(t=>{sessionStorage.setItem('hh-khai-mon','1');localStorage.setItem('hh-theme',t)},t);const p=await c.newPage();return {c,p};}
async function den(p,u){await p.goto(BASE+u,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);}
const shot=async(p,n,opts={})=>{await p.waitForTimeout(250);return p.screenshot({path:path.join(dir,n+'.jpg'),quality:90,...opts});};
try{
for(const t of ['sang','toi']){
 for(const w of [1440,390]){const {c,p}=await mo(w,t);try{await den(p,'/');
 assert.equal(await p.locator('.tb-dung').count(),0);
 assert.equal(await p.locator('.tb-tam').evaluate(e=>getComputedStyle(e).borderRadius),'50%');
 assert((await p.locator('.tb-nut-in').allInnerTexts()).every(x=>!x.trim()));
 const sizes=await p.locator('.tb-nut').evaluateAll(es=>es.map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height,label:e.getAttribute('aria-label')})));assert(sizes.every(e=>e.w>=44&&e.h>=44&&e.label));
 const sync=await p.evaluate(()=>['.tb-q2','.tb-cc'].map(s=>{const c=getComputedStyle(document.querySelector(s));return[c.animationDuration,c.animationDirection]}));assert.deepEqual(sync[0],sync[1]);assert.equal(sync[0][0],'220s');
 await p.keyboard.press('Tab');await p.getByRole('button',{name:/Tuổi Ngọ/}).focus();await p.waitForFunction(()=>getComputedStyle(document.querySelector('.tb-cc')).animationPlayState==='paused');await p.keyboard.press('Escape');
 await p.addStyleTag({content:'.tb-ban :is(.tb-dong-bo,.tb-cc,.tb-nut-in,.tb-q3){animation-play-state:paused!important}'});
 await shot(p,(w===1440?'01-hero-mac-dinh-1440-':'01b-hero-mobile-390-')+t);
 await p.locator('.tb-tam-btn').click();assert.match(await p.locator('#tb-tam').innerText(),/TRỰC/i);if(t==='sang'&&w===1440)await shot(p,'02b-tam-nhat-an-mat2-1440-sang');await p.locator('.tb-tam-btn').click();assert.match(await p.locator('#tb-tam').innerText(),/Canh giờ hiện tại/i);await p.locator('.tb-tam-btn').click();
 await p.getByRole('button',{name:/Tuổi Ngọ/}).click();assert.equal(await p.locator('.tb-tia-tamhop,.tb-tia-xung,.tb-tia-kim').count(),3);assert.equal(await p.locator('.tb-hoi-tu').count(),5);if(w===1440)await shot(p,'02-hero-chon-ngo-1440-'+t);mesures.push({t,w,sync,sizes});
 }finally{await c.close();}}
 const {c,p}=await mo(1680,t);try{await den(p,'/');await p.addStyleTag({content:'.vtc-reveal{animation:none!important;opacity:1!important}'});await p.locator('.home-books').screenshot({path:path.join(dir,'03-song-quyen-net-khac-1680-'+t+'.jpg')});
 await den(p,TU_VI);await p.locator('#ch .cell').first().waitFor();assert.equal(await p.locator('.an-menh').count(),0);assert.equal((await p.locator('.an-than').first().innerText()).trim(),'Thân');const colors=await p.locator('.tvls-diep .tutru td').nth(1).locator('span').evaluateAll(es=>es.map(e=>getComputedStyle(e).color));assert.notEqual(colors[0],colors[1]);await p.setViewportSize({width:1440,height:900});await p.addStyleTag({content:'.alt-hdr,.cc-le,.cc-goc-duoi,.cc-len-dau{visibility:hidden!important}'});await p.locator('.tv-tang1 .fr-c').screenshot({path:path.join(dir,'04-la-so-menh-diep-1440-'+t+'.jpg')});if(t==='sang')await p.locator('.tvls-diep').screenshot({path:path.join(dir,'04b-menh-diep-can-canh-sang.jpg')});mesures.push({t,colors});
 if(t==='sang'){
 for(const mon of ['tu-vi','bat-tu']){await den(p,'/'+mon);const bad=await p.locator('.alt-hb-card .c-top b,.alt-hb-card .c-sao,.alt-hb-tuhoa span,.alt-hb-tang').evaluateAll(es=>es.filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent));assert.deepEqual(bad,[]);const nhap=await p.locator('#nhap-lieu').boundingBox();assert(nhap.y<840,JSON.stringify({mon,nhap}));if(mon==='bat-tu'){const tops=await p.locator('.bt-phieu-grid .fc-field').evaluateAll(es=>es.slice(0,3).map(e=>e.querySelector('input,.sx,select').getBoundingClientRect().top));assert(Math.max(...tops)-Math.min(...tops)<=1,JSON.stringify(tops));mesures.push({baseline:tops});}await shot(p,mon==='tu-vi'?'06-hero-la-mau-khong-cat-chu-tuvi-1440-sang':'06b-hero-la-mau-khong-cat-chu-battu-1440-sang');}
 await den(p,'/xem-tuoi');const cards=await p.locator('.alt-xt-card').evaluateAll(es=>es.map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})));assert(cards[3].w>=1100);assert(Math.max(...cards.slice(0,3).map(e=>e.h))-Math.min(...cards.slice(0,3).map(e=>e.h))<=40);await p.setViewportSize({width:1680,height:900});await shot(p,'05b-xem-tuoi-can-cot-1680-sang',{fullPage:true});
 await den(p,'/chon-ngay-tot');const cc=await p.locator('.alt-ngay-cc').evaluateAll(es=>es.map(e=>e.getBoundingClientRect().height));assert(cc.length>0&&cc.every(h=>h<28));await shot(p,'05-chon-ngay-khong-rot-chu-1680-sang',{fullPage:true});
 await p.setViewportSize({width:1440,height:900});await den(p,BAT_TU);await p.locator('.bt-nc-net-item').first().waitFor();const tops=await p.locator('.bt-nc-net-item').evaluateAll(es=>es.map(e=>e.getBoundingClientRect().top));assert.equal(tops.length,6);assert(tops[0]===tops[2]&&tops[3]===tops[5]&&tops[0]<tops[3]);await p.locator('.bt-nc-net').screenshot({path:path.join(dir,'07-bat-tu-luoi-3x2-1440-sang.jpg')});mesures.push({cards,cc,tops});
 }
 }finally{await c.close();}
}
console.log('R13: đạt toàn bộ kiểm hình học và ảnh.');
}finally{fs.writeFileSync(path.join(dir,'so_do.json'),JSON.stringify(mesures,null,2));await b.close();}
