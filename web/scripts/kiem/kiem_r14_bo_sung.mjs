// Hồi quy dữ liệu, vòng đời in và gửi AI; chỉ dùng hai hồ sơ giả chuẩn dự án.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {chromium,moTrang,den,TU_VI,BAT_TU} from './chung.mjs';
const b=await chromium.launch();const results=[];
const dir=path.resolve(process.argv[2]||'../docs/thiet_ke/anh_mau_lam_ngoc/r14_1');fs.mkdirSync(dir,{recursive:true});
async function kiem(ten,fn){try{await fn();results.push({ten,dat:true});console.log('ĐẠT',ten);}catch(e){results.push({ten,dat:false,loi:e.message});console.error('TRƯỢT',ten,e.message);}}
try{
 await kiem('Phút lẻ, đặt trắng và sửa hồ sơ theo mã',async()=>{
  const{ctx,p}=await moTrang(b,1440,'sang');try{
   await den(p,BAT_TU.replace('07:20','07:17'));assert.equal(await p.locator('#nhap-lieu [data-o="h"]').inputValue(),'7');assert.equal(await p.locator('#nhap-lieu select').filter({has:p.locator('option[value="59"]')}).count(),1);
   assert.equal(await p.locator('#nhap-lieu select[aria-label="Phút"]').inputValue(),'17');await p.getByRole('button',{name:'Lập người mới',exact:true}).click();assert.equal(await p.locator('#nhap-lieu [data-o="d"]').inputValue(),'');assert.equal(await p.locator('#ten').inputValue(),'');
   await den(p,'/ho-so');await p.locator('.alt-hs-act-sub button').first().click();await p.locator('#tao-ho-so [data-o="d"]').selectOption('13');await p.locator('#tao-ho-so button[type=submit]').click();await p.waitForTimeout(200);const ds=await p.evaluate(()=>JSON.parse(localStorage.getItem('hh-ho-so')||'[]'));assert.equal(ds.length,1);assert.equal(ds[0].ma,'maubattugia94');assert.equal(ds[0].d,'1994-08-13');assert.equal(ds[0].gio,'07:17');
  }finally{await ctx.close();}
 });
 await kiem('Trang in tồn tại qua 1,1 giây và dọn sau afterprint',async()=>{
  for(const url of [TU_VI,BAT_TU]){const{ctx,p}=await moTrang(b,1440,'toi');try{
   await ctx.addInitScript(()=>{window.print=()=>{window.__inDaGoi=true;};});await den(p,url);await p.waitForSelector(url===TU_VI?'.tabs':'.bt-nc-net');await p.locator('#taiB').click();await p.locator('[data-tai="in"]').click();await p.waitForFunction(()=>window.__inDaGoi);await p.waitForTimeout(1100);assert.equal(await p.locator('#in').count(),1);assert.equal(await p.locator('#in-trang').count(),1);assert.equal(await p.locator('html').getAttribute('data-theme'),'sang');if(url===BAT_TU){assert.equal(await p.locator('#in .bt-duc-ket').count(),1);assert.equal(await p.locator('#in .bt-lap-tru').count(),1);}await p.evaluate(()=>dispatchEvent(new Event('afterprint')));await p.waitForSelector('#in',{state:'detached'});assert.equal(await p.locator('html').getAttribute('data-theme'),'toi');assert.equal(await p.locator('#in-trang').count(),0);
  }finally{await ctx.close();}}
 });
 await kiem('Hỏi AI khóa gửi kép và xóa lịch sử',async()=>{
  const{ctx,p}=await moTrang(b,1440,'sang');let calls=0;try{
   await p.route('**/api/hoi-ai',async r=>{calls++;await new Promise(resolve=>setTimeout(resolve,700));await r.fulfill({json:{tra_loi:'**Đã nhận**\n- Một mục'}});});await den(p,TU_VI);await p.locator('#hoi-ai').evaluate(e=>e.open=true);await p.locator('.ai-o input').fill('Câu hỏi thử');await p.locator('.ai-o').evaluate(e=>{e.requestSubmit();e.requestSubmit();});await p.locator('.msg.a strong').waitFor();assert.equal(calls,1);await p.getByRole('button',{name:'Xóa cuộc trò chuyện',exact:true}).click();assert.equal(await p.locator('.ai-h li').count(),0);
  }finally{await ctx.close();}
 });
 await kiem('Mã SVG không trùng khi có bản in',async()=>{
  const{ctx,p}=await moTrang(b,1440,'sang');try{await ctx.addInitScript(()=>window.__hhGiuIn=true);await den(p,BAT_TU);await p.waitForSelector('.bt-nc-net');await p.locator('#taiB').click();await p.locator('[data-tai="in"]').click();await p.waitForSelector('#in',{state:'attached'});const ids=await p.locator('.bt-nh marker').evaluateAll(es=>es.map(e=>e.id));assert(ids.length>=2);assert.equal(new Set(ids).size,ids.length);}finally{await ctx.close();}
 });
}finally{await b.close();fs.writeFileSync(path.join(dir,'kiem_bo_sung.json'),JSON.stringify(results,null,2));}
if(results.some(x=>!x.dat))process.exitCode=1;
