import { astro } from 'iztro';
import fs from 'fs';
const cases = JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const out = [];
for (const c of cases) {
  const a = astro.bySolar(`${c.y}-${c.m}-${c.d}`, c.h, c.g==='Nam'?'男':'女', true, 'vi-VN');
  const pal = a.palaces.map(p => ({
    branch: p.earthlyBranch, name: p.name,
    stars: [...p.majorStars, ...p.minorStars, ...p.adjectiveStars].map(s => ({n: s.name, b: s.brightness, mu: s.mutagen})),
    cs: p.changsheng12, bs: p.boshi12, jq: p.jiangqian12, sq: p.suiqian12,
  }));
  out.push({lunar: a.lunarDate, chinese: a.chineseDate, five: a.fiveElementsClass, soul: a.earthlyBranchOfSoulPalace, body: a.earthlyBranchOfBodyPalace, pal});
}
fs.writeFileSync(process.argv[3], JSON.stringify(out));
