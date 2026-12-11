// Đo R12 trên DOM và ảnh thật; hồ sơ giả theo hợp đồng dự án.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { BASE, TU_VI, BAT_TU, THEMES, chromium } from './chung.mjs';
const dir=path.resolve(process.argv[2] || '../docs/thiet_ke/anh_mau_lam_ngoc/r12');
fs.mkdirSync(dir,{recursive:true});
const b=await chromium.launch();
const soDo=[];
const kenh=c=>c/255<=.04045?c/3294.6:((c/255+.055)/1.055)**2.4;
const lum=s=>{const c=s.match(/[\d.]+/g).map(Number);return .2126*kenh(c[0])+.7152*kenh(c[1])+.0722*kenh(c[2])};
const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
const chup=async(p,ten,extra={})=>p.screenshot({path:path.join(dir,ten+'.jpg'),quality:91,...extra});
async function mo(w,h,t,motion='no-preference',freeze=true){
 const ctx=await b.newContext({viewport:{width:w,height:h},reducedMotion:motion});
 await ctx.addInitScript(t=>{localStorage.setItem('hh-theme',t);sessionStorage.setItem('hh-khai-mon','1');},t);
 const p=await ctx.newPage();p.setDefaultTimeout(15000);
 if(freeze) await p.addInitScript(()=>{
  const css=document.createElement('style');css.textContent='.tb-ban :is(.tb-q1,.tb-q2,.tb-q3,.tb-q4,.tb-tia,.tb-cc,.tb-nut-in){animation-play-state:paused!important}.tb-tam-lop{animation:none!important;opacity:1!important}.vtc-reveal{animation:none!important;opacity:1!important;transform:none!important}';
  document.addEventListener('DOMContentLoaded',()=>document.head.appendChild(css));
 });
 return {ctx,p};
}
async function den(p,url){await p.goto(BASE+url,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);}
async function truc(p){return p.locator('.alt-in').evaluateAll(els=>els.filter(e=>e.getBoundingClientRect().width).map(e=>({w:e.getBoundingClientRect().width,x:e.getBoundingClientRect().x})));}
try{
 for(const t of THEMES){
  for(const [w,h] of [[1440,900],[1600,900],[1920,1080]]){
   const {ctx,p}=await mo(w,h,t);
   try{
    await den(p,'/');await p.locator('.tb-tam-cc').waitFor();
    const k=await p.evaluate(()=>{
      const rect=s=>document.querySelector(s).getBoundingClientRect();
      const ban=rect('.tb-ban'),tam=rect('#tb-tam'),cc=rect('.tb-tam-cc');
      const cx=ban.x+ban.width/2,cy=ban.y+ban.height/2;
      const textes=[...document.querySelectorAll('#tb-tam .tb-tam-lop > *')].filter(e=>e.tagName!=='svg');
      const loin=Math.max(...textes.flatMap(e=>{const r=e.getBoundingClientRect();return [[r.left,r.top],[r.right,r.top],[r.left,r.bottom],[r.right,r.bottom]].map(([x,y])=>Math.hypot(x-cx,y-cy));}));
      const nut=rect('.tb-dung');
      const lechTam=nut.x+nut.width/2-cx;
      return {w:innerWidth,h:innerHeight,ban:ban.width,song:rect('.home-books').top,tam:tam.width,cc:cc.height,ccW:cc.width,ccScroll:document.querySelector('.tb-tam-cc').scrollWidth,khoangHo:ban.width/600*(148-10.61)-loin,nut:[nut.width,nut.height],lechTam,q2:getComputedStyle(document.querySelector('.tb-q2')).color,q1:getComputedStyle(document.querySelector('.tb-q1')).color,nen:getComputedStyle(document.querySelector('.tb-nen-vanh')).fill,trien:document.querySelectorAll('.tb-vach').length,tran:document.documentElement.scrollWidth-innerWidth};
    });
    soDo.push({theme:t,...k});
    assert(k.ban>=(w===1920?530:460),JSON.stringify(k));assert(k.song>=h,JSON.stringify(k));
    assert(k.cc<22 && k.ccScroll<=k.ccW+1,JSON.stringify(k));assert(k.khoangHo>0,JSON.stringify(k));
    assert(k.nut.every(n=>n>=28 && n<=32));assert.equal(k.trien,96);assert.equal(k.tran,0);assert(k.nen.includes('tb-dia-lam'));
    assert(Math.abs(k.lechTam)<1,JSON.stringify(k));
    assert.equal(k.q2,'rgb(232, 196, 118)');assert.equal(k.q1,'rgb(212, 174, 98)');
    assert(!(await p.locator('.tb-dung').innerText()).includes('Dừng xoay'));
    for(const a of await truc(p))assert(a.w<=1261 && Math.abs(a.x-(w-a.w)/2)<1,JSON.stringify(a));
    if(w!==1600)await chup(p,`01-hero-${w}-${t}`);
    if(w===1920){await p.getByRole('button',{name:/Tuổi Ngọ/}).first().click();assert.equal(await p.locator('.tb-tia > *').count(),3);await chup(p,`02-hero-chon-ngo-1920-${t}`);}
   }finally{await ctx.close();}
  }
  const {ctx,p}=await mo(1680,1050,t);
  try{
   await den(p,'/');await p.locator('.home-books').scrollIntoViewIfNeeded();
   const clip=await p.evaluate(()=>{const a=document.querySelector('.home-books').getBoundingClientRect(),z=document.querySelector('#con-giap').getBoundingClientRect();return {x:0,y:a.top+scrollY,width:1680,height:z.bottom-a.top}});
   await chup(p,`03-song-quyen-va-duoi-1680-${t}`,{clip,fullPage:true});
   await den(p,'/chon-ngay-tot');assert.equal(await p.locator('.alt-viec-han svg').count(),6);
   await chup(p,`05-chon-ngay-xem-tuoi-1680-${t}`,{fullPage:true});
   await den(p,'/xem-tuoi');assert.equal(await p.locator('.alt-xt-grid').evaluate(e=>getComputedStyle(e).alignItems),'start');
   await chup(p,`05b-xem-tuoi-1680-${t}`,{fullPage:true});
   for(const url of ['/tu-vi','/bat-tu','/lich-van-nien','/ho-so','/phuong-phap']){await den(p,url);for(const a of await truc(p))assert(a.w<=1261,`${url}: ${JSON.stringify(a)}`);}
  }finally{await ctx.close();}
  const laso=await mo(1440,900,t);
  try{
   const p=laso.p;await den(p,TU_VI);await p.locator('#ch .cell').first().waitFor();
   await p.locator('.tv-tang1 .fr-c').scrollIntoViewIfNeeded();
   assert.equal(await p.locator('.tvls-giua-vong').count(),0);
   assert.equal(await p.locator('.cell-chi-bg').count(),0);
   const hanh=await p.locator('#ch').evaluate(e=>{
     const css=getComputedStyle(e),bg=css.getPropertyValue('--card').trim();
     return ['moc','hoa','tho','kim','thuy'].map(h=>{const a=document.createElement('i');a.style.color=`var(--nh-${h}-d)`;e.appendChild(a);const c=getComputedStyle(a).color;a.style.color=bg;const b=getComputedStyle(a).color;a.remove();return {h,c,b}});
   });
   for(const h of hanh)assert(ratio(h.c,h.b)>=4.5,JSON.stringify(h));
   soDo.push({theme:t,tuongPhanNguHanh:hanh.map(h=>({hanh:h.h,tiLe:ratio(h.c,h.b)}))});
   const mau=await p.locator('#ch .o-sao .s').evaluateAll(es=>[...new Set(es.map(e=>getComputedStyle(e).color))]);
   assert(mau.length>=4,JSON.stringify(mau));
   soDo.push({theme:t,mauSao:mau});
   // Thanh đầu cố định có thể che hàng cung đầu khi khay cao hơn màn hình.
   // Chỉ ẩn các lớp nổi trong ảnh cận toàn bộ khay, không đổi giao diện thật.
   const chupSach=await p.addStyleTag({content:'.alt-hdr,.cc-le,.cc-goc-duoi,.cc-len-dau{visibility:hidden!important}'});
   const khay=await p.locator('.tv-tang1 .fr-c').evaluate(e=>{const r=e.getBoundingClientRect();return {x:0,y:r.top+scrollY-16,width:1440,height:r.height+32}});
   await chup(p,`04-la-so-tu-vi-1440-${t}`,{clip:khay,fullPage:true});
   await p.locator('#ch .tvls-diep').screenshot({path:path.join(dir,`04-menh-diep-giua-${t}.jpg`),quality:94});
   await chupSach.evaluate(e=>e.remove());
   await p.setViewportSize({width:1920,height:1080});
   const cw=await p.locator('.tv-tang1 .fr-c').evaluate(e=>e.getBoundingClientRect().width);assert(cw<=1062);
   await den(p,BAT_TU);await p.locator('#ban .bt-tru').first().waitFor();
   const bw=await p.locator('.bt-khay').first().evaluate(e=>e.getBoundingClientRect().width);assert(bw<=1082);soDo.push({theme:t,chart:cw,batTu:bw});
  }finally{await laso.ctx.close();}
 }
 const {ctx,p}=await mo(1440,900,'sang','no-preference',false);
 try{
  await den(p,'/');
  const durations=await p.locator('.tb-svg').evaluate(e=>[3,2,1,4].map(i=>getComputedStyle(e.querySelector('.tb-q'+i)).animationDuration));assert.deepEqual(durations,['110s','150s','240s','20s']);
  await p.locator('.tb-dung').click();assert.equal(await p.locator('.tb-q3').evaluate(e=>getComputedStyle(e).animationPlayState),'paused');
  await p.locator('.tb-dung').click();assert.equal(await p.locator('.tb-q3').evaluate(e=>getComputedStyle(e).animationPlayState),'running');
  await p.keyboard.press('Tab');await p.getByRole('button',{name:/Tuổi Ngọ/}).focus();
  await p.waitForFunction(()=>getComputedStyle(document.querySelector('.tb-q3')).animationPlayState==='paused');await p.keyboard.press('Escape');
  const native=await p.evaluate(()=>CSS.supports('(animation-timeline: view()) and (animation-range: entry)'));
  if(native)assert.equal(await p.locator('.book-card').first().evaluate(e=>getComputedStyle(e).animationTimeline),'view()');
  else {await p.locator('.book-card').first().scrollIntoViewIfNeeded();await p.waitForTimeout(950);assert.equal(await p.locator('.book-card').first().evaluate(e=>getComputedStyle(e).opacity),'1');}
  await p.emulateMedia({reducedMotion:'reduce'});assert.equal(await p.locator('.tb-q3').evaluate(e=>getComputedStyle(e).animationName),'none');
  await p.emulateMedia({media:'print'});assert.equal(await p.locator('.book-card').first().evaluate(e=>getComputedStyle(e).opacity),'1');await p.emulateMedia({media:'screen',reducedMotion:'no-preference'});
  await den(p,'/tu-vi');const nhap=await p.locator('#nhap-lieu').boundingBox();assert(nhap.y<900,JSON.stringify(nhap));
  soDo.push({heroNhapTuVi:nhap.y,nativeScrollTimeline:native,tocDo:durations});
  await chup(p,'06-tu-vi-bat-tu-hero-gon-1440-sang');
  await den(p,'/bat-tu');const nhapBT=(await p.locator('#nhap-lieu').boundingBox()).y;assert(nhapBT<900);soDo.push({heroNhapBatTu:nhapBT});await chup(p,'06b-bat-tu-hero-gon-1440-sang');
 }finally{await ctx.close();}
 const fb=await mo(1440,900,'sang','no-preference',false);
 try{
  await fb.ctx.addInitScript(()=>{const orig=CSS.supports.bind(CSS);CSS.supports=(...args)=>String(args[0]).includes('animation-timeline')?false:orig(...args);});
  await den(fb.p,'/');await fb.p.addStyleTag({content:'.vtc-reveal{animation:none!important}'});
  await fb.p.waitForFunction(()=>document.querySelector('.book-card')?.dataset.reveal==='wait');
  await fb.p.locator('.book-card').first().scrollIntoViewIfNeeded();
  await fb.p.waitForFunction(()=>document.querySelector('.book-card')?.dataset.reveal==='in');
  await fb.p.waitForTimeout(950);assert.equal(await fb.p.locator('.book-card').first().evaluate(e=>getComputedStyle(e).opacity),'1');
  soDo.push({fallbackIntersectionObserver:true});
  await fb.ctx.route(/^https?:/,r=>r.abort());
  await fb.p.goto(pathToFileURL(path.resolve('../docs/thiet_ke/phuong_an/alt_thien_ban_standalone.html')).href+'?khaimon=0',{waitUntil:'networkidle'});
  await fb.p.addStyleTag({content:'.vtc-reveal{animation:none!important}'});
  const sach=fb.p.locator('#scr-trang-chu .book-card').first();
  await fb.p.waitForFunction(()=>document.querySelector('#scr-trang-chu .book-card')?.dataset.reveal==='wait');
  await sach.scrollIntoViewIfNeeded();
  await fb.p.waitForFunction(()=>document.querySelector('#scr-trang-chu .book-card')?.dataset.reveal==='in');
  await fb.p.waitForTimeout(950);assert.equal(await sach.evaluate(e=>getComputedStyle(e).opacity),'1');
  soDo.push({fallbackNgoaiTuyen:true});
 }finally{await fb.ctx.close();}
 console.log(JSON.stringify(soDo,null,2));console.log('R12: đạt hình học, màu, chuyển động, trục trang và bộ ảnh Mục 7.3.');
}finally{fs.writeFileSync(path.join(dir,`so_do_${b.browserType().name()}.json`),JSON.stringify(soDo,null,2));await b.close();}
