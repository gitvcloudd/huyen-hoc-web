// R15.1: đầu ra mới, giữ nguyên toàn bộ ảnh và nhật ký R15.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const output = path.resolve(process.env.KIEM_OUT || '../docs/thiet_ke/anh_mau_lam_ngoc/r15_1');
const dir = path.join(output, 'kiem');
fs.mkdirSync(dir, { recursive: true });
const jobs = [
  ['tsc', ['node_modules/typescript/bin/tsc', '--noEmit']],
  ['eslint', ['node_modules/eslint/bin/eslint.js', '.']],
  ['tu_vi_khop', ['scripts/tu-vi/kiem_khop_luan.mjs']],
  ['bat_tu_luan_khop', ['scripts/bat-tu/kiem_khop_luan.mjs']],
  ['bat_tu_bo_tinh', ['scripts/bat-tu/kiem_khop.mjs']],
  ['tuong_phan', ['scripts/kiem/kiem_tuong_phan.mjs', 'dong']],
  ['tu_vi_chromium', ['scripts/kiem/kiem_tuong_tac_tu_vi.mjs']],
  ['tu_vi_webkit', ['scripts/kiem/kiem_tuong_tac_tu_vi.mjs'], 'webkit'],
  ['bat_tu_chromium', ['scripts/kiem/kiem_tuong_tac_bat_tu.mjs']],
  ['bat_tu_webkit', ['scripts/kiem/kiem_tuong_tac_bat_tu.mjs'], 'webkit'],
  ['cong_cu', ['scripts/kiem/kiem_cong_cu_muc3.mjs']],
  ['la_so', ['scripts/kiem/kiem_la_so_tu_vi.mjs']],
  ['duong_noi', ['scripts/kiem/kiem_duong_noi.mjs']],
  ['tro_nang', ['scripts/kiem/kiem_tro_nang.mjs']],
  ['hau_truong', ['scripts/kiem/kiem_hau_truong.mjs']],
  ['in', ['scripts/kiem/kiem_in.mjs', path.join(output, 'pdf')]],
  ['r14', ['scripts/kiem/kiem_r14.mjs', output, '--khong-anh']],
  ['r14_bo_sung', ['scripts/kiem/kiem_r14_bo_sung.mjs', output]],
  ['r13', ['scripts/kiem/kiem_r13.mjs', path.join(output, 'r13')]],
];
const selected = jobs.filter(j => !process.argv[2] || process.argv.slice(2).includes(j[0]));
let results = [];
try { results = JSON.parse(fs.readFileSync(path.join(dir, 'ket_qua.json'), 'utf8')); } catch {}
async function run([ten, args, browser]) {
  const start = Date.now();
  const log = fs.createWriteStream(path.join(dir, ten + '.log'));
  const exit = await new Promise(resolve => {
    const p = spawn(process.execPath, args, { windowsHide: true, env: { ...process.env, TRINH_DUYET: browser || '' } });
    p.stdout.pipe(log); p.stderr.pipe(log);
    p.on('error', e => { log.write(String(e)); resolve(-1); }); p.on('close', resolve);
  });
  log.end();
  const r = { ten, exit, giay: Math.round((Date.now() - start) / 1000), luc: new Date().toISOString() };
  results = results.filter(x => x.ten !== ten); results.push(r);
  fs.writeFileSync(path.join(dir, 'ket_qua.json'), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(r));
}
const queue = [...selected];
await Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) await run(queue.shift()); }));
if (results.some(r => selected.some(j => j[0] === r.ten) && r.exit !== 0)) process.exitCode = 1;
