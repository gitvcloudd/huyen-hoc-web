// Chụp từng màn hình thật rồi ghép theo scrollY, tránh trần texture 16.384px.
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {execFileSync} from 'node:child_process';
export async function chupDai(p,out){
 await p.addStyleTag({content:'.alt-hdr{position:static!important}.cc-le,.cc-goc-duoi,.cc-len-dau{visibility:hidden!important}*{backdrop-filter:none!important;animation:none!important}.vtc-reveal{opacity:1!important;translate:none!important}'});
 await p.evaluate(()=>{for(const e of document.querySelectorAll('*'))if(getComputedStyle(e).position==='sticky')e.style.position='static';});
 const h=await p.evaluate(()=>document.documentElement.scrollHeight),vh=p.viewportSize().height;
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'vtc-r13-'));const tiles=[];
 try{
  for(let y=0;y<h;y+=vh){await p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y);await p.waitForTimeout(40);const actual=await p.evaluate(()=>scrollY);const file=path.join(tmp,tiles.length+'.png');await p.screenshot({path:file,scale:'css'});tiles.push({file,y:Math.round(actual)});}
  const meta=path.join(tmp,'tiles.json');fs.writeFileSync(meta,JSON.stringify({tiles,h}));
  execFileSync(process.env.PYTHON||'python',['-c','import sys,json\nfrom PIL import Image\nm=json.load(open(sys.argv[1]));w=Image.open(m["tiles"][0]["file"]).width\nout=Image.new("RGB",(w,m["h"]))\nfor t in m["tiles"]:\n im=Image.open(t["file"]).convert("RGB");out.paste(im,(0,t["y"]))\nout.save(sys.argv[2])',meta,out],{windowsHide:true});
 }finally{if(path.dirname(tmp)===os.tmpdir()&&path.basename(tmp).startsWith('vtc-r13-'))fs.rmSync(tmp,{recursive:true,force:true});}
}
