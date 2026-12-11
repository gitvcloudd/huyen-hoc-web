// Điều phối cổng 1–11 Mục 6.2 sau khi dựng và chạy production ở 3100.
// Cổng 2 còn cần npm run build; cổng 12 chạy xuat_standalone_alt,
// kiem_standalone_alt, kiem_r14 và chup_alt theo biên bản R12.
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const dir=path.resolve('../docs/thiet_ke/anh_mau_lam_ngoc/r14_1/kiem');fs.mkdirSync(dir,{recursive:true});
const jobs=[
 [1,'chu',process.env.PYTHON,['-X','utf8','../luan/chung/lint_chu.py','src/chu/vi.ts']],
 [2,'tsc',process.execPath,['node_modules/typescript/bin/tsc','--noEmit']],
 [2,'eslint',process.execPath,['node_modules/eslint/bin/eslint.js','.']],
 [3,'tu_vi_khop',process.execPath,['scripts/tu-vi/kiem_khop_luan.mjs']],
 [3,'bat_tu_luan_khop',process.execPath,['scripts/bat-tu/kiem_khop_luan.mjs']],
 [3,'bat_tu_bo_tinh',process.execPath,['scripts/bat-tu/kiem_khop.mjs']],
 [4,'tuong_phan',process.execPath,['scripts/kiem/kiem_tuong_phan.mjs','dong']],
 [5,'tu_vi_chromium',process.execPath,['scripts/kiem/kiem_tuong_tac_tu_vi.mjs']],
 [6,'tu_vi_webkit',process.execPath,['scripts/kiem/kiem_tuong_tac_tu_vi.mjs'],'webkit'],
 [7,'bat_tu_chromium',process.execPath,['scripts/kiem/kiem_tuong_tac_bat_tu.mjs']],
 [8,'bat_tu_webkit',process.execPath,['scripts/kiem/kiem_tuong_tac_bat_tu.mjs'],'webkit'],
 [9,'cong_cu',process.execPath,['scripts/kiem/kiem_cong_cu_muc3.mjs']],
 [10,'la_so',process.execPath,['scripts/kiem/kiem_la_so_tu_vi.mjs']],
 [10,'duong_noi',process.execPath,['scripts/kiem/kiem_duong_noi.mjs']],
 [10,'tro_nang',process.execPath,['scripts/kiem/kiem_tro_nang.mjs']],
 [11,'hau_truong',process.execPath,['scripts/kiem/kiem_hau_truong.mjs']],
 [11,'in',process.execPath,['scripts/kiem/kiem_in.mjs']],
];
const loc=process.argv.slice(2);const selected=loc.length?jobs.filter(j=>loc.includes(j[1])):jobs;
let results=[];
try{results=JSON.parse(fs.readFileSync(path.join(dir,'ket_qua.json'),'utf8'));}catch{}
async function run([cong,ten,cmd,args,browser]){
 const start=Date.now();const log=fs.createWriteStream(path.join(dir,ten+'.log'));
 const exit=await new Promise(resolve=>{const p=spawn(cmd,args,{windowsHide:true,env:{...process.env,TRINH_DUYET:browser||''}});p.stdout.pipe(log);p.stderr.pipe(log);p.on('error',e=>{log.write(String(e));resolve(-1)});p.on('close',resolve)});
 log.end();const r={cong,ten,exit,giay:Math.round((Date.now()-start)/1000),luc:new Date().toISOString()};
 try{results=JSON.parse(fs.readFileSync(path.join(dir,'ket_qua.json'),'utf8'));}catch{}
 results=results.filter(x=>x.ten!==ten);results.push(r);fs.writeFileSync(path.join(dir,'ket_qua.json'),JSON.stringify(results,null,2));console.log(JSON.stringify(r));return r;
}
// Tối đa ba tiến trình độc lập; mỗi phép kiểm giữ nguyên toàn bộ ca gốc.
let queue=[...selected];await Promise.all(Array.from({length:3},async()=>{while(queue.length)await run(queue.shift());}));
if(results.some(r=>selected.some(j=>j[1]===r.ten)&&r.exit!==0))process.exitCode=1;
