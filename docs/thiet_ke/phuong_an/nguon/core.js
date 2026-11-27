/* Lõi dùng chung cho ba phương án giao diện. Chạy trong trình duyệt, không cần server.
   Lập số bằng thư viện Nhật Nguyệt (đã gói sẵn vào window.NN).
   Nội dung luận ở đây là BẢN MẪU ghép từ tính chất sao, chỉ để thấy hình dạng bài luận.
   Bài thật sẽ do bộ khớp luật (cơ sở tri thức Tử Vi) sinh ra. */
(function () {
  "use strict";
  const NN = window.NN;
  const TV = (window.TV = {});

  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const GIO = ["23:00–00:59", "01:00–02:59", "03:00–04:59", "05:00–06:59", "07:00–08:59", "09:00–10:59",
    "11:00–12:59", "13:00–14:59", "15:00–16:59", "17:00–18:59", "19:00–20:59", "21:00–22:59"];
  // Vị trí trên lưới 4×4: Tỵ góc trên trái, đi theo chiều kim đồng hồ.
  const GRID = { 5: [1, 1], 6: [1, 2], 7: [1, 3], 8: [1, 4], 4: [2, 1], 9: [2, 4], 3: [3, 1], 10: [3, 4], 2: [4, 1], 1: [4, 2], 0: [4, 3], 11: [4, 4] };
  const mod = (n) => ((n % 12) + 12) % 12;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  TV.CHI = CHI; TV.GIO = GIO; TV.GRID = GRID; TV.mod = mod; TV.esc = esc;

  /* ---------------- Từ điển ---------------- */
  const CUNG = {
    "Mệnh": "con người, tính cách và khuynh hướng chung của cả đời",
    "Phụ Mẫu": "cha mẹ, bề trên, và giấy tờ, học hành",
    "Phúc Đức": "phúc phần dòng họ và đời sống tinh thần",
    "Điền Trạch": "nhà cửa, đất đai, nơi mình ở",
    "Quan Lộc": "công việc, sự nghiệp, cách mình làm việc",
    "Nô Bộc": "bạn bè, đồng nghiệp, người dưới quyền",
    "Thiên Di": "lúc ra ngoài, đi xa, và cách xã hội nhìn mình",
    "Tật Ách": "sức khỏe và những lúc gặp nạn",
    "Tài Bạch": "tiền bạc và cách kiếm tiền",
    "Tử Tức": "con cái và những gì mình tạo ra",
    "Phu Thê": "hôn nhân và người bạn đời",
    "Huynh Đệ": "anh chị em và người ngang hàng",
  };
  TV.CUNG = CUNG;

  // Tính chất chính tinh (bản mẫu, lời thường). h: ngũ hành theo cách ghi phổ biến.
  const CHINH = {
    "Tử Vi": { h: "Thổ", tinh: "đế tinh, chủ về uy và sự được nể", tot: "có tầm nhìn, đứng ra gánh vác, được người nể", xau: "hơi kiêu, thích được chiều, khó nghe góp ý" },
    "Thiên Cơ": { h: "Mộc", tinh: "mưu tinh, chủ về trí óc và sự đổi thay", tot: "nhanh nhạy, khéo tính toán, giỏi việc cần kỹ thuật", xau: "hay lo xa, dễ đổi ý, tâm khó yên" },
    "Thái Dương": { h: "Hỏa", tinh: "chủ về danh tiếng, sự rộng rãi và người nam trong nhà", tot: "thẳng thắn, hào phóng, dễ có tiếng", xau: "hao sức vì người khác, nóng, thích phô" },
    "Vũ Khúc": { h: "Kim", tinh: "tài tinh, chủ về tiền bạc và sự quyết đoán", tot: "cương quyết, giỏi giữ tiền, làm thật", xau: "cứng nhắc, dễ cô độc, nặng chuyện tiền" },
    "Thiên Đồng": { h: "Thủy", tinh: "phúc tinh, chủ về sự ôn hòa và biết hưởng", tot: "hiền, dễ hòa, biết sống vui", xau: "thiếu quyết, ngại khó, dễ ỷ lại" },
    "Liêm Trinh": { h: "Hỏa", tinh: "chủ về nguyên tắc, kỷ luật và tình cảm mạnh", tot: "liêm chính, có kỷ luật, làm đến nơi", xau: "nóng, cố chấp, dễ vướng chuyện kiện tụng" },
    "Thiên Phủ": { h: "Thổ", tinh: "kho tinh, chủ về sự giữ gìn và ổn định", tot: "vững vàng, biết giữ của, đáng tin", xau: "bảo thủ, chậm đổi, dễ an phận" },
    "Thái Âm": { h: "Thủy", tinh: "chủ về tích lũy, nhà cửa và người nữ trong nhà", tot: "tinh tế, chu đáo, giỏi tích lũy", xau: "đa cảm, hay giữ trong lòng, dễ thất thường" },
    "Tham Lang": { h: "Thủy", tinh: "chủ về ham muốn, đa tài và giao tiếp", tot: "đa năng, khéo giao thiệp, có sức hút", xau: "ham vui, dễ sa đà, thiếu bền" },
    "Cự Môn": { h: "Thủy", tinh: "ám tinh, chủ về lời nói và sự hoài nghi", tot: "ăn nói sắc, phân tích kỹ, hợp nghề dùng lời", xau: "hay nghi, dễ dính thị phi miệng tiếng" },
    "Thiên Tướng": { h: "Thủy", tinh: "ấn tinh, chủ về phò tá và sự công bằng", tot: "chính trực, biết giúp người, giữ thể diện", xau: "dễ bị người khác cuốn theo, ngại va chạm" },
    "Thiên Lương": { h: "Mộc", tinh: "ấm tinh, chủ về che chở và nguyên tắc", tot: "nhân hậu, đứng đắn, hay giúp người", xau: "thích dạy người, dễ cô độc, gặp nạn rồi mới qua" },
    "Thất Sát": { h: "Kim", tinh: "tướng tinh, chủ về xông pha và quyết liệt", tot: "dám làm, chịu khó, quyết nhanh", xau: "nóng vội, độc đoán, đời nhiều lên xuống" },
    "Phá Quân": { h: "Thủy", tinh: "hao tinh, chủ về phá cũ lập mới", tot: "dám đổi, mở đường, không sợ khó", xau: "hao tán, bốc đồng, khó giữ lâu" },
  };
  const PHU = {
    "Tả Phụ": { h: "Thổ", y: "được người giúp sức", cat: 1 }, "Hữu Bật": { h: "Thủy", y: "được người giúp sức", cat: 1 },
    "Văn Xương": { h: "Kim", y: "học vấn, chữ nghĩa, khéo léo", cat: 1 }, "Văn Khúc": { h: "Thủy", y: "tài ăn nói, nghệ thuật, khéo léo", cat: 1 },
    "Thiên Khôi": { h: "Hỏa", y: "quý nhân, dịp thi cử thăng tiến", cat: 1 }, "Thiên Việt": { h: "Hỏa", y: "quý nhân, dịp thi cử thăng tiến", cat: 1 },
    "Lộc Tồn": { h: "Thổ", y: "giữ của, tiền bạc ổn định", cat: 1 }, "Thiên Mã": { h: "Hỏa", y: "di chuyển, đổi chỗ, năng động" },
    "Kình Dương": { h: "Kim", y: "cứng rắn, cạnh tranh, va chạm", sat: 1 }, "Đà La": { h: "Kim", y: "chậm trễ, dây dưa, vướng víu", sat: 1 },
    "Hỏa Tinh": { h: "Hỏa", y: "nóng nảy, biến động bất ngờ", sat: 1 }, "Linh Tinh": { h: "Hỏa", y: "nóng ngầm, biến động bất ngờ", sat: 1 },
    "Địa Không": { h: "Hỏa", y: "hao hụt, ý tưởng lạ", sat: 1 }, "Địa Kiếp": { h: "Hỏa", y: "được mất thất thường", sat: 1 },
    "Đào Hoa": { h: "Mộc", y: "duyên dáng, chuyện tình cảm" }, "Hồng Loan": { h: "Thủy", y: "chuyện tình cảm, cưới hỏi" }, "Thiên Hỷ": { h: "Thủy", y: "tin vui" },
    "Thiên Hình": { h: "Hỏa", y: "kỷ luật, pháp lý, dao kéo" }, "Thiên Riêu": { h: "Thủy", y: "đa tình, mơ mộng" },
    "Hóa Lộc": { h: "Mộc" }, "Hóa Quyền": { h: "Mộc" }, "Hóa Khoa": { h: "Thủy" }, "Hóa Kỵ": { h: "Thủy" },
  };
  const HOA_Y = { "Lộc": "thêm thuận lợi, dễ được", "Quyền": "thêm quyền, chủ động, đôi khi cứng", "Khoa": "thêm tiếng tốt, học vấn, được giúp", "Kỵ": "vướng mắc, lo nghĩ, dễ trở ngại" };
  const BR = { "Miếu": "M", "Vượng": "V", "Đắc": "Đ", "Bình": "B", "Hãm": "H" };
  const SANG = (b) => b === "Miếu" || b === "Vượng" || b === "Đắc";
  TV.CHINH = CHINH; TV.PHU = PHU; TV.BR = BR; TV.HOA_Y = HOA_Y; TV.SANG = SANG;
  TV.hanh = (name) => (CHINH[name] || PHU[name] || {}).h || "";

  /* ---------------- Lập số ---------------- */
  const hoaOf = (t) => (t ? (t.match(/Lộc|Quyền|Khoa|Kỵ/) || [])[0] : undefined);
  const HANH5 = ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"];
  const SINH = { Mộc: "Hỏa", Hỏa: "Thổ", Thổ: "Kim", Kim: "Thủy", Thủy: "Mộc" };
  const KHAC = { Mộc: "Thổ", Thổ: "Thủy", Thủy: "Hỏa", Hỏa: "Kim", Kim: "Mộc" };
  const hanhIn = (s) => HANH5.find((h) => String(s).split(" ").includes(h));

  TV.lap = function (inp) {
    // inp: {lich:'duong'|'am', d:'YYYY-MM-DD', gio:'HH:MM'|null, chi:number|null, gt:'nam'|'nu', ten, nam (năm xem)}
    let date = inp.d;
    if (inp.lich === "am") {
      const [y, m, d] = inp.d.split("-").map(Number);
      date = NN.toSolar({ year: y, month: m, day: d, leap: !!inp.nhuan }).date;
    }
    const viewYear = inp.nam || new Date().getFullYear();
    const c = NN.castZiWei({ date, ...(inp.chi != null ? { hourBranch: inp.chi } : { time: inp.gio || "12:00" }), gender: inp.gt === "nu" ? "female" : "male", lang: "vi", viewYear });
    const decades = NN.decadeLuck(c);
    const palaces = c.palaces.map((p) => {
      const o = { i: p.index, chi: p.branch, cc: p.stemBranch, name: p.name, life: p.isLife, body: p.isBody, tuan: p.tuan, triet: p.triet, major: [], good: [], bad: [], misc: [] };
      for (const s of p.stars) {
        const st = { name: s.name, br: s.brightness, hoa: hoaOf(s.transformation) };
        if (s.kind === "major") o.major.push(st);
        else if (s.kind === "growth") o.growth = s.name;
        else if (s.kind === "scholar") o.scholar = s.name;
        else if (s.kind === "year-ring") o.yearRing = s.name;
        else if (s.group === "auspicious") o.good.push(st);
        else if (s.group === "malefic") o.bad.push(st);
        else o.misc.push(st);
      }
      const d = decades.find((x) => x.palaceIndex === p.index);
      if (d) o.dh = { from: d.fromAge, to: d.toAge, fy: d.fromYear, ty: d.toYear, order: d.order };
      return o;
    });
    const m = {
      inp, c, date, viewYear, palaces, decades,
      ten: inp.ten || "",
      gt: inp.gt === "nu" ? "Nữ" : "Nam",
      lunar: c.lunar, gioChi: c.hour.name, gioKhoang: c.hour.range.replace("-", "–"),
      namCC: c.yearPillar, amDuong: c.yinYang, cuc: c.bureau.name, napAm: c.naYin,
      life: c.lifePalace, body: c.bodyPalace,
      patterns: (() => { try { return NN.findPatterns(c); } catch (e) { return []; } })(),
      age: viewYear - c.lunar.year + 1,
    };
    // Tứ trụ: tháng theo can năm, giờ theo can ngày.
    const ys = CAN.indexOf(c.yearPillar.split(" ")[0]);
    const ms = ((ys % 5) * 2 + 2 + (c.lunar.month - 1)) % 10, mb = (c.lunar.month + 1) % 12;
    const dayN = Math.round((Date.UTC(...date.split("-").map((v, k) => (k === 1 ? v - 1 : +v))) - Date.UTC(1900, 0, 31)) / 864e5);
    // 31/1/1900 là ngày Giáp Thìn
    const dsF = ((dayN % 10) + 10) % 10, dbF = ((dayN + 4) % 12 + 12) % 12;
    const hb = c.hour.index, hs = ((dsF % 5) * 2 + hb) % 10;
    m.tuTru = [c.yearPillar, `${CAN[ms]} ${CHI[mb]}`, `${CAN[dsF]} ${CHI[dbF]}`, `${CAN[hs]} ${CHI[hb]}`];
    const MENH_CHU = ["Tham Lang", "Cự Môn", "Lộc Tồn", "Văn Khúc", "Liêm Trinh", "Vũ Khúc", "Phá Quân", "Vũ Khúc", "Liêm Trinh", "Văn Khúc", "Lộc Tồn", "Cự Môn"];
    const THAN_CHU = ["Hỏa Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ", "Hỏa Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ"];
    m.menhChu = MENH_CHU[m.life];
    m.thanChu = THAN_CHU[CHI.indexOf(c.yearPillar.split(" ")[1])];
    const hm = hanhIn(m.napAm), hc = hanhIn(m.cuc);
    m.menhCuc = !hm || !hc ? "" : hm === hc ? "Mệnh và Cục đồng hành" : SINH[hc] === hm ? "Cục sinh Mệnh" : SINH[hm] === hc ? "Mệnh sinh Cục" : KHAC[hm] === hc ? "Mệnh khắc Cục" : "Cục khắc Mệnh";
    const namDuong = m.amDuong.startsWith("Dương"), cungDuong = m.life % 2 === 0;
    m.thuanLy = namDuong === cungDuong ? "Âm dương thuận lý" : "Âm dương nghịch lý";
    // Tiểu hạn và nguyệt hạn của năm xem, để ghi ở chân ô.
    m.tieuHan = {}; m.nguyet = {};
    for (let k = 0; k < 12; k++) {
      const y = viewYear + k;
      const h = horo(m, `${y}-08-01`);
      m.tieuHan[h.minorLimit.palaceIndex] = CHI[mod(y - 4)];
    }
    for (let mo = 1; mo <= 12; mo++) {
      const h = horo(m, lunarDate(viewYear, mo));
      m.nguyet[h.month.palaceIndex] = mo;
    }
    m.curDecade = decades.findIndex((d) => m.age >= d.fromAge && m.age <= d.toAge);
    return m;
  };

  function lunarDate(y, mo) {
    try { return NN.toSolar({ year: y, month: mo, day: 15, leap: false }).date; } catch (e) { return `${y}-${String(mo + 1).padStart(2, "0")}-15`; }
  }
  function horo(m, date) {
    m._h = m._h || {};
    if (!m._h[date]) m._h[date] = NN.horoscope(m.c, { date });
    return m._h[date];
  }

  /* ---------------- Vận hạn ----------------
     v = {tang: 'goc'|'dai'|'nien'|'nguyet', d: chỉ số đại hạn 0..11, y: năm, mo: tháng âm} */
  TV.vanMacDinh = (m) => ({ tang: "goc", d: Math.max(0, m.curDecade), y: m.viewYear, mo: 1 });
  TV.van = function (m, v) {
    const out = { tang: v.tang, ten: {}, hoa: [], luu: [], menh: {} };
    if (v.tang === "goc") return out;
    let date;
    if (v.tang === "dai") date = `${m.decades[v.d].fromYear}-08-01`;
    else if (v.tang === "nien") date = `${v.y}-08-01`;
    else date = lunarDate(v.y, v.mo);
    const h = horo(m, date);
    const add = (key, part) => {
      out.ten[key] = part.palaceNames;
      out.menh[key] = part.palaceIndex;
      for (const t of part.transformations || []) out.hoa.push({ tang: key, loai: hoaOf(t.type), sao: t.star, i: t.palaceIndex });
    };
    add("dai", h.decade);
    if (v.tang === "nien" || v.tang === "nguyet") { add("nien", h.year); out.luu = (h.year.stars || []).map((s) => ({ name: s.name, i: s.palaceIndex })); }
    if (v.tang === "nguyet") add("nguyet", h.month);
    out.dai = h.decade; out.nien = h.year; out.thang = h.month;
    return out;
  };
  TV.namTrongDaiHan = (m, d) => { const x = m.decades[d]; const a = []; for (let y = x.fromYear; y <= x.toYear; y++) a.push({ y, tuoi: y - m.lunar.year + 1, cc: `${CAN[((y - 4) % 10 + 10) % 10]} ${CHI[mod(y - 4)]}` }); return a; };
  TV.thangTrongNam = (m, y) => { const a = []; for (let mo = 1; mo <= 12; mo++) { const h = horo(m, lunarDate(y, mo)); a.push({ mo, i: h.month.palaceIndex, cung: m.palaces[h.month.palaceIndex].name }); } return a; };
  TV.TANG = { dai: "Đại hạn", nien: "Lưu niên", nguyet: "Lưu nguyệt" };
  TV.TANG_NGAN = { dai: "Đ", nien: "N", nguyet: "T" };

  /* ---------------- Quan hệ giữa các cung ---------------- */
  const CUC_TAMHOP = { 0: ["Thủy", "Thân Tý Thìn"], 1: ["Kim", "Tỵ Dậu Sửu"], 2: ["Hỏa", "Dần Ngọ Tuất"], 3: ["Mộc", "Hợi Mão Mùi"] };
  TV.quanHe = (i) => ({ xung: mod(i + 6), tamHop: [mod(i + 4), mod(i + 8)], giap: [mod(i - 1), mod(i + 1)], nhiHop: mod(1 - i) });

  const allStars = (p) => [...p.major, ...p.good, ...p.bad, ...p.misc];
  const has = (p, n) => allStars(p).some((s) => s.name === n);
  const GIAP = [["Văn Xương", "Văn Khúc", "tốt"], ["Tả Phụ", "Hữu Bật", "tốt"], ["Thiên Khôi", "Thiên Việt", "tốt"], ["Thái Dương", "Thái Âm", "tốt"],
    ["Kình Dương", "Đà La", "xấu"], ["Địa Không", "Địa Kiếp", "xấu"], ["Hỏa Tinh", "Linh Tinh", "xấu"]];

  function saoMangDen(p) {
    // Những sao đáng kể mà một cung mang đến: chính tinh, cát sát chính, Hóa.
    const out = [];
    for (const s of p.major) out.push({ ...s, loai: "chinh" });
    for (const s of p.good) if (PHU[s.name]) out.push({ ...s, loai: PHU[s.name].cat ? "cat" : "phu" });
    for (const s of p.bad) if (PHU[s.name]) out.push({ ...s, loai: "sat" });
    for (const s of p.misc) if (s.hoa) out.push({ ...s, loai: "phu" });
    return out;
  }

  TV.giaiThich = function (m, i, van) {
    const p = m.palaces[i], q = TV.quanHe(i);
    const P = (k) => m.palaces[k];
    const vcd = p.major.length === 0;
    const rel = [];
    const xp = P(q.xung);
    rel.push({ loai: "xung", den: [q.xung], ten: `Xung chiếu từ ${xp.name}`,
      y: `${xp.name} nằm đối diện, chiếu thẳng vào ${p.name}. Sao bên đó tác động mạnh, gần như cùng ngồi trong cung.` + (vcd ? ` ${p.name} không có chính tinh nên mượn sao của cung này để đọc.` : ""),
      sao: saoMangDen(xp) });
    const [a, b] = q.tamHop.map(P);
    const [hanh, bo] = CUC_TAMHOP[i % 4];
    rel.push({ loai: "tamhop", den: q.tamHop, ten: `Tam hợp với ${a.name} và ${b.name}`,
      y: `Ba cung cách đều nhau, cùng thế tam hợp ${hanh} (${bo}), đỡ lưng cho nhau. ${p.name} mạnh hay yếu phải xem cả hai cung này.`,
      sao: [...saoMangDen(a).map((s) => ({ ...s, tu: a.name })), ...saoMangDen(b).map((s) => ({ ...s, tu: b.name }))] });
    const [l, r] = q.giap.map(P);
    const cap = GIAP.filter(([x, y]) => (has(l, x) && has(r, y)) || (has(l, y) && has(r, x)));
    rel.push({ loai: "giap", den: q.giap, ten: `Giáp bởi ${l.name} và ${r.name}`,
      y: cap.length ? `Hai cung kề bên kẹp lấy ${p.name}. Ở đây có ${cap.map(([x, y, t]) => `${x} và ${y} giáp (giáp ${t})`).join("; ")}.`
        : `Hai cung kề bên kẹp lấy ${p.name}. Giáp chỉ đáng kể khi hai bên có cặp sao đi đôi như Xương Khúc, Tả Hữu hay Kình Đà; lá số này không có cặp nào như vậy ở đây.`,
      sao: cap.flatMap(([x, y]) => [{ name: x, loai: "phu" }, { name: y, loai: "phu" }]), nhe: !cap.length });
    const n = P(q.nhiHop);
    rel.push({ loai: "nhihop", den: [q.nhiHop], ten: `Nhị hợp với ${n.name}`,
      y: `Cặp cung hợp nhau theo địa chi (${p.chi} hợp ${n.chi}). Ảnh hưởng nhẹ hơn tam hợp, thường xem thêm khi luận kỹ.`,
      sao: saoMangDen(n).filter((s) => s.loai === "chinh"), nhe: true });
    // Tổng hợp tam phương tứ chính.
    const four = [i, q.xung, ...q.tamHop].map(P);
    const cat = [], sat = [];
    for (const c of four) for (const s of allStars(c)) {
      if (PHU[s.name] && PHU[s.name].cat) cat.push(s.name);
      if (PHU[s.name] && PHU[s.name].sat) sat.push(s.name);
      if (s.hoa === "Kỵ") sat.push(`${s.name} hóa Kỵ`);
      else if (s.hoa) cat.push(`${s.name} hóa ${s.hoa}`);
    }
    const vanTen = van && van.tang !== "goc" ? Object.entries(van.ten).map(([k, names]) => ({ tang: k, ten: names[i] })) : [];
    return { p, vcd, muon: vcd ? xp.major : [], rel, cat, sat, linhVuc: CUNG[p.name], vanTen,
      patterns: m.patterns.filter((x) => x.palaceIndex === i) };
  };

  /* ---------------- Luận mẫu ---------------- */
  const NGUON = ["Tân Biên, phần II", "Toàn Thư, quyển 2", "Thiên Lương, Nghiệm lý", "Phú giải"];
  TV.luanCung = function (m, i) {
    const p = m.palaces[i], q = TV.quanHe(i);
    const xp = m.palaces[q.xung];
    const sao = p.major.length ? p.major : xp.major;
    const muon = !p.major.length;
    const lv = CUNG[p.name];
    const cau = [];
    let ketLuan;
    if (!sao.length) {
      ketLuan = `Về ${lv}, cung này để trống cả chính tinh lẫn sao mượn, nên đọc qua phụ tinh và tam hợp.`;
    } else {
      const s0 = CHINH[sao[0].name] || {};
      const sang = sao.every((s) => SANG(s.br));
      const ham = sao.some((s) => s.br === "Hãm");
      const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
      ketLuan = `${cap(sang ? s0.tot : ham ? s0.xau : s0.tot)}${sao[1] && CHINH[sao[1].name] ? `, thêm nét ${CHINH[sao[1].name].tot.split(",")[0]}` : ""}.`;
      cau.push({ t: `${muon ? `Cung vô chính diệu, mượn ${sao.map((s) => s.name).join(" và ")} ở ${xp.name}.` : `${sao.map((s) => `${s.name}${s.br ? ` (${s.br})` : ""}`).join(" và ")} tọa thủ.`} ${s0.tinh ? `${sao[0].name} là ${s0.tinh}.` : ""} ${sang ? "Sao đóng chỗ sáng nên mặt tốt dễ phát huy." : ham ? `Có sao hãm địa nên dễ lộ mặt trái: ${s0.xau}.` : "Sao ở thế bình, tốt xấu tùy sao đi kèm."}`, can: sao.map((s) => s.name), n: NGUON[0], muc: "theo sách" });
    }
    const hoa = allStars(p).filter((s) => s.hoa);
    for (const s of hoa) cau.push({ t: `${s.name} hóa ${s.hoa} ngay trong cung: ${HOA_Y[s.hoa]}.`, can: [s.name], n: NGUON[1], muc: "theo sách" });
    const cat = p.good.filter((s) => PHU[s.name] && PHU[s.name].cat);
    if (cat.length) cau.push({ t: `Có ${cat.map((s) => s.name).join(", ")} trợ lực: ${[...new Set(cat.map((s) => PHU[s.name].y))].join("; ")}.`, can: cat.map((s) => s.name), n: NGUON[3], muc: "theo sách" });
    const sat = p.bad.filter((s) => PHU[s.name]);
    if (sat.length) cau.push({ t: `Có ${sat.map((s) => s.name).join(", ")} đi cùng: ${[...new Set(sat.map((s) => PHU[s.name].y))].join("; ")}. Nói ở mức xu hướng.`, can: sat.map((s) => s.name), n: NGUON[3], muc: "xu hướng" });
    if (p.tuan || p.triet) cau.push({ t: `Cung gặp ${p.tuan ? "Tuần" : ""}${p.tuan && p.triet ? " và " : ""}${p.triet ? "Triệt" : ""}: theo Nam phái, cái tốt bị chiết giảm ở tiền vận, cái xấu cũng được chế bớt.`, can: [p.tuan ? "Tuần" : "Triệt"], n: NGUON[2], muc: "xu hướng" });
    return { ketLuan, cau, mau: true };
  };

  TV.tongLuan = function (m) {
    const p = m.palaces[m.life];
    const s = p.major.length ? p.major : m.palaces[mod(m.life + 6)].major;
    const s0 = s[0] && CHINH[s[0].name];
    const dong = s0 ? `Người mang ${s.map((x) => x.name).join(" và ")} ở Mệnh: ${s0.tot}.` : "Mệnh vô chính diệu: người linh hoạt, chịu ảnh hưởng nhiều của hoàn cảnh.";
    return { dong, mau: true };
  };

  /* ---------------- Vẽ ô cung ---------------- */
  function hoaHTML(loai, tang) {
    return `<span class="hoa hoa-${{ "Lộc": "loc", "Quyền": "quyen", "Khoa": "khoa", "Kỵ": "ky" }[loai]}${tang ? ` hoa-van hoa-${tang}` : ""}" title="${tang ? TV.TANG[tang] + " " : ""}hóa ${loai}">${tang ? `<i>${TV.TANG_NGAN[tang]}</i>` : ""}${loai}</span>`;
  }
  TV.hoaHTML = hoaHTML;
  function starHTML(s, cls, vanHoa) {
    const extra = vanHoa.filter((h) => h.sao === s.name).map((h) => hoaHTML(h.loai, h.tang)).join("");
    const badges = (s.hoa ? hoaHTML(s.hoa) : "") + extra;
    if (cls === "maj-n") return `<span class="maj-n" data-sao="${esc(s.name)}" data-h="${TV.hanh(s.name)}">${esc(s.name)}</span>${badges}`;
    return `<span class="${cls}" data-sao="${esc(s.name)}" data-h="${TV.hanh(s.name)}">${esc(s.name)}${badges}</span>`;
  }
  TV.cellHTML = function (m, p, van, opt = {}) {
    const vh = (van && van.hoa ? van.hoa : []).filter((h) => h.i === p.i);
    const tags = [];
    if (van && van.tang !== "goc") for (const k of ["dai", "nien", "nguyet"]) if (van.ten[k]) tags.push(`<span class="vt vt-${k}${van.menh[k] === p.i ? " vt-menh" : ""}"><i>${TV.TANG_NGAN[k]}</i>${esc(van.ten[k][p.i])}</span>`);
    const luu = van && van.luu ? van.luu.filter((s) => s.i === p.i) : [];
    const majors = p.major.length
      ? p.major.map((s) => `<div class="maj">${starHTML(s, "maj-n", vh)}${s.br ? `<span class="br" data-br="${s.br}" title="${s.br}">${opt.brFull ? s.br : BR[s.br] || s.br}</span>` : ""}</div>`).join("")
      : `<div class="vcd">Vô chính diệu<span>mượn ${esc(TV.quanHe(p.i) && m.palaces[mod(p.i + 6)].major.map((s) => s.name).join(", ") || "không")}</span></div>`;
    const good = p.good.map((s) => starHTML(s, "cat", vh)).join("");
    const bad = p.bad.map((s) => starHTML(s, "sat", vh)).join("");
    const misc = p.misc.map((s) => starHTML(s, "tap", vh)).join("");
    return `<div class="cell${p.life ? " is-life" : ""}${p.body ? " is-body" : ""}" data-i="${p.i}" style="grid-row:${GRID[p.i][0]};grid-column:${GRID[p.i][1]}" tabindex="0" role="button" aria-label="Cung ${esc(p.name)}, ${esc(p.cc)}">
      <div class="c-top"><span class="c-cc">${esc(p.cc)}</span>${p.dh ? `<span class="c-dh">${p.dh.from}–${p.dh.to}</span>` : ""}</div>
      <div class="c-name"><span class="c-pn">${esc(p.name)}</span>${p.body ? `<span class="c-than">Thân</span>` : ""}</div>
      ${tags.length ? `<div class="c-van">${tags.join("")}</div>` : ""}
      <div class="c-major">${majors}</div>
      <div class="c-minor"><div class="c-cat">${good}</div><div class="c-sat">${bad}</div></div>
      <div class="c-misc">${misc}<span class="more" hidden></span></div>
      ${luu.length ? `<div class="c-luu">${luu.map((s) => `<span>${esc(s.name)}</span>`).join("")}</div>` : ""}
      <div class="c-foot"><span class="c-ring">${esc(p.growth || "")}</span><span class="c-th">${m.tieuHan[p.i] ? `t.hạn ${m.tieuHan[p.i]}` : ""}${m.nguyet[p.i] ? ` <b>th.${m.nguyet[p.i]}</b>` : ""}</span></div>
    </div>`;
  };

  // Tuần, Triệt: nhãn nằm trên biên chung của hai cung.
  TV.tuanTriet = function (m) {
    const out = [];
    for (const k of ["tuan", "triet"]) {
      const idx = m.palaces.filter((p) => p[k]).map((p) => p.i);
      for (const i of idx) if (idx.includes(mod(i + 1))) out.push({ k, a: i, b: mod(i + 1) });
      if (idx.length === 1) out.push({ k, a: idx[0], b: idx[0] });
    }
    return out;
  };

  /* ---------------- Hình học: đường nối và nhãn biên ----------------
     Điểm neo của mỗi cung nằm trên mép hướng vào ô giữa, nên mọi đường nối
     chỉ chạy trong ô giữa và không bao giờ cắt ngang chữ trong các cung. */
  function rectOf(grid, i) {
    const el = grid.querySelector(`.cell[data-i="${i}"]`);
    const g = grid.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { x: r.left - g.left, y: r.top - g.top, w: r.width, h: r.height };
  }
  function anchor(grid, i, inset) {
    const r = rectOf(grid, i), [row, col] = GRID[i];
    let x = r.x + r.w / 2, y = r.y + r.h / 2;
    if (col === 1) x = r.x + r.w + inset; if (col === 4) x = r.x - inset;
    if (row === 1) y = r.y + r.h + inset; if (row === 4) y = r.y - inset;
    if (row === 1 && (col === 2 || col === 3)) x = r.x + r.w / 2;
    if (row === 4 && (col === 2 || col === 3)) x = r.x + r.w / 2;
    return [x, y];
  }
  function sharedEdge(grid, a, b) {
    const A = rectOf(grid, a), B = rectOf(grid, b);
    // cạnh dọc chung
    if (Math.abs(A.x + A.w - B.x) < 40 || Math.abs(B.x + B.w - A.x) < 40) {
      const x = A.x + A.w <= B.x + 1 ? (A.x + A.w + B.x) / 2 : (B.x + B.w + A.x) / 2;
      const y0 = Math.max(A.y, B.y), y1 = Math.min(A.y + A.h, B.y + B.h);
      if (y1 > y0) return { x1: x, y1: y0, x2: x, y2: y1, v: true };
    }
    const y = A.y + A.h <= B.y + 1 ? (A.y + A.h + B.y) / 2 : (B.y + B.h + A.y) / 2;
    const x0 = Math.max(A.x, B.x), x1 = Math.min(A.x + A.w, B.x + B.w);
    return { x1: x0, y1: y, x2: x1, y2: y, v: false };
  }
  TV.sharedEdge = sharedEdge;
  TV.rectOf = rectOf;

  TV.veDuong = function (wrap, sel, opt = {}) {
    const grid = wrap.querySelector(".grid");
    let svg = wrap.querySelector("svg.lines");
    if (!svg) { svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("class", "lines"); svg.setAttribute("aria-hidden", "true"); wrap.appendChild(svg); }
    const g = grid.getBoundingClientRect(), w = wrap.getBoundingClientRect();
    svg.setAttribute("width", g.width); svg.setAttribute("height", g.height);
    svg.style.left = g.left - w.left + "px"; svg.style.top = g.top - w.top + "px";
    if (sel == null) { svg.innerHTML = ""; return; }
    const inset = opt.inset ?? 6;
    const q = TV.quanHe(sel);
    const A = (i) => anchor(grid, i, inset);
    const seg = (i, j, cls) => { const [x1, y1] = A(i), [x2, y2] = A(j); return `<line class="ln ${cls}" data-rel="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; };
    const dot = (i, cls) => { const [x, y] = A(i); return `<circle class="dot ${cls}" cx="${x}" cy="${y}" r="${opt.r ?? 4}"/>`; };
    let s = "";
    s += seg(sel, q.nhiHop, "nhihop");
    s += seg(sel, q.tamHop[0], "tamhop") + seg(sel, q.tamHop[1], "tamhop") + seg(q.tamHop[0], q.tamHop[1], "tamhop tamhop-day");
    s += seg(sel, q.xung, "xung");
    for (const j of q.giap) { const e = sharedEdge(grid, sel, j); const L = e.v ? (e.y2 - e.y1) : (e.x2 - e.x1); const k = L * 0.32; s += e.v ? `<line class="ln giap" data-rel="giap" x1="${e.x1}" y1="${e.y1 + k}" x2="${e.x2}" y2="${e.y2 - k}"/>` : `<line class="ln giap" data-rel="giap" x1="${e.x1 + k}" y1="${e.y1}" x2="${e.x2 - k}" y2="${e.y2}"/>`; }
    s += dot(q.nhiHop, "nhihop") + dot(q.tamHop[0], "tamhop") + dot(q.tamHop[1], "tamhop") + dot(q.xung, "xung") + dot(sel, "goc");
    svg.innerHTML = s;
  };

  TV.datNhanBien = function (wrap, m) {
    // Nhãn Tuần, Triệt đặt ngay ngoài khung lá số, đúng vị trí biên chung của hai cung, kèm một vạch nhỏ chỉ vào biên.
    const grid = wrap.querySelector(".grid");
    wrap.querySelectorAll(".tt-tag,.tt-tick").forEach((n) => n.remove());
    const g = grid.getBoundingClientRect(), w = wrap.getBoundingClientRect();
    const ox = g.left - w.left, oy = g.top - w.top;
    for (const t of TV.tuanTriet(m)) {
      let x, y, side;
      const [ra, ca] = GRID[t.a], [rb, cb] = GRID[t.b];
      if (t.a === t.b) { const r = rectOf(grid, t.a); x = r.x + r.w / 2; y = r.y + r.h / 2; side = ra === 1 ? "t" : ra === 4 ? "b" : ca === 1 ? "l" : "r"; }
      else {
        const e = sharedEdge(grid, t.a, t.b);
        if (e.v) { x = e.x1; side = ra === 1 ? "t" : "b"; }
        else { y = e.y1; side = ca === 1 ? "l" : "r"; }
        void rb; void cb;
      }
      if (side === "t") y = 0; if (side === "b") y = g.height; if (side === "l") x = 0; if (side === "r") x = g.width;
      const el = document.createElement("span");
      el.className = `tt-tag tt-${t.k} tt-${side}`; el.textContent = t.k === "tuan" ? "Tuần" : "Triệt";
      el.style.left = ox + x + "px"; el.style.top = oy + y + "px";
      wrap.appendChild(el);
    }
  };

  // Đánh dấu quan hệ lên ô: data-rel trên mỗi ô.
  TV.danhDauO = function (wrap, sel) {
    const q = sel == null ? null : TV.quanHe(sel);
    wrap.querySelectorAll(".cell").forEach((c) => {
      const i = +c.dataset.i;
      let r = "";
      if (q) r = i === sel ? "goc" : i === q.xung ? "xung" : q.tamHop.includes(i) ? "tamhop" : q.giap.includes(i) ? "giap" : i === q.nhiHop ? "nhihop" : "xa";
      if (r) c.dataset.rel = r; else delete c.dataset.rel;
    });
    wrap.dataset.co = sel == null ? "" : "1";
  };

  // Mật độ tự động theo bề ngang ô (ngưỡng ~160px), có thể ép bằng data-ep.
  TV.matDo = function (wrap, nguong = 160) {
    const apply = () => {
      const grid = wrap.querySelector(".grid"); if (!grid) return;
      const c = grid.querySelector(".cell"); if (!c) return;
      const wdt = c.getBoundingClientRect().width; if (!wdt) return;
      const ep = wrap.dataset.ep; // "du" | "gon" | ""
      const d = ep || (wdt >= (wrap._o && wrap._o.nguong || nguong) ? "du" : "gon");
      wrap.dataset.density = d;
      grid.querySelectorAll(".cell").forEach((cell) => {
        const n = cell.querySelectorAll(".c-misc .tap").length;
        const more = cell.querySelector(".more");
        if (more) { more.hidden = d !== "gon" || !n; more.textContent = `+${n}`; }
      });
    };
    apply();
    if (!wrap._ro) { let last = 0; wrap._ro = new ResizeObserver(() => { const w = wrap.getBoundingClientRect().width; if (Math.abs(w - last) < 1) return; last = w; apply(); wrap.dispatchEvent(new CustomEvent("tv:resize")); }); wrap._ro.observe(wrap); }
    return apply;
  };

  /* ---------------- Gắn lá số vào trang ---------------- */
  // Ô quá chật: giấu dần tạp diệu từ cuối, hiện "+n".
  TV.vuaO = function (wrap) {
    wrap.querySelectorAll(".cell").forEach((cell) => {
      const taps = [...cell.querySelectorAll(".c-misc .tap")];
      const more = cell.querySelector(".more");
      taps.forEach((t) => (t.hidden = false));
      if (wrap.dataset.density === "gon") return;
      if (more) more.hidden = true;
      let k = taps.length, an = 0;
      const foot = cell.querySelector(".c-foot"); if (foot) foot.hidden = false;
      while (cell.scrollHeight > cell.clientHeight + 1 && k > 0) { taps[--k].hidden = true; an++; if (more) { more.hidden = false; more.textContent = `+${an}`; } }
      if (cell.scrollHeight > cell.clientHeight + 1 && foot) foot.hidden = true;
    });
  };
  TV.mountChart = function (wrap, m, st, o) {
    const van = TV.van(m, st.van);
    wrap._o = o; wrap._st = st; wrap._m = m;
    // o.cellHTML: bản nào muốn tự vẽ ô cung thì truyền vào; mặc định dùng TV.cellHTML như cũ.
    wrap.innerHTML = `<div class="grid">${m.palaces.map((p) => (o.cellHTML || TV.cellHTML)(m, p, van, o)).join("")}<div class="center">${o.centerHTML ? o.centerHTML(m, st, van) : ""}</div></div>`;
    const redraw = () => { TV.datNhanBien(wrap, m); TV.veDuong(wrap, st.sel, o); };
    TV.matDo(wrap, o.nguong || 160); TV.vuaO(wrap); TV.danhDauO(wrap, st.sel); redraw();
    if (!wrap._bound) {
      wrap._bound = true;
      wrap.addEventListener("tv:resize", () => { TV.vuaO(wrap); TV.datNhanBien(wrap, wrap._m); TV.veDuong(wrap, wrap._st.sel, wrap._o); });
      wrap.addEventListener("click", (e) => {
        const c = e.target.closest(".cell");
        if (c) { const i = +c.dataset.i; wrap._o.onSelect(i === wrap._st.sel ? null : i); return; }
        if (e.target.closest(".center") && !e.target.closest("button,a,input,select")) wrap._o.onSelect(null);
      });
      wrap.addEventListener("keydown", (e) => {
        const c = e.target.closest(".cell");
        if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); const i = +c.dataset.i; wrap._o.onSelect(i === wrap._st.sel ? null : i); }
        if (e.key === "Escape") wrap._o.onSelect(null);
      });
    }
    if (o.focus != null) { const el = wrap.querySelector(`.cell[data-i="${o.focus}"]`); if (el) el.focus({ preventScroll: true }); }
    return van;
  };
  // Rê chuột lên một dòng giải thích thì đường tương ứng đậm lên.
  TV.ganHover = function (root, wrap) {
    root.querySelectorAll(".rel").forEach((r) => {
      r.addEventListener("mouseenter", () => (wrap.dataset.hl = r.dataset.rel));
      r.addEventListener("mouseleave", () => delete wrap.dataset.hl);
      r.addEventListener("focusin", () => (wrap.dataset.hl = r.dataset.rel));
      r.addEventListener("focusout", () => delete wrap.dataset.hl);
    });
    root.querySelectorAll("[data-chip]").forEach((b) => b.addEventListener("click", () => TV.timSao(wrap, b.dataset.chip)));
  };
  TV.timSao = function (wrap, name) {
    const els = wrap.querySelectorAll(`[data-sao="${CSS.escape(name)}"]`);
    els.forEach((el) => { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); });
    if (els[0]) els[0].closest(".cell").scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  /* ---------------- Khung giải thích (HTML dùng chung, mỗi bản tự trang trí) ---------------- */
  const saoChip = (s) => `<button class="chip chip-${s.loai || "phu"}" data-chip="${esc(s.name)}">${esc(s.name)}${s.br ? `<em>${BR[s.br] || ""}</em>` : ""}${s.hoa ? `<b class="h-${{ "Lộc": "loc", "Quyền": "quyen", "Khoa": "khoa", "Kỵ": "ky" }[s.hoa]}">${s.hoa}</b>` : ""}</button>`;
  TV.saoChip = saoChip;
  TV.inspectorHTML = function (m, i, van, opt = {}) {
    const g = TV.giaiThich(m, i, van), p = g.p, L = TV.luanCung(m, i);
    const sao = p.major.map((s) => {
      const c = CHINH[s.name] || {};
      return `<li class="ins-maj"><div class="ins-maj-h"><span class="nm">${esc(s.name)}</span>${s.br ? `<span class="br" data-br="${s.br}">${s.br}</span>` : ""}${s.hoa ? hoaHTML(s.hoa) : ""}</div><p>${esc(c.tinh || "")}</p></li>`;
    }).join("");
    const phu = [...p.good.map((s) => ({ ...s, loai: PHU[s.name] && PHU[s.name].cat ? "cat" : "phu" })), ...p.bad.map((s) => ({ ...s, loai: "sat" })), ...p.misc.map((s) => ({ ...s, loai: "tap" }))];
    const rel = g.rel.map((r) => `<li class="rel rel-${r.loai}${r.nhe ? " is-nhe" : ""}" data-rel="${r.loai}" data-den="${r.den.join(",")}">
        <div class="rel-h"><svg class="rel-sw" viewBox="0 0 28 8" aria-hidden="true"><line x1="1" y1="4" x2="27" y2="4"/></svg><span>${esc(r.ten)}</span></div>
        <p>${esc(r.y)}</p>
        ${r.sao.length ? `<div class="chips">${r.sao.map(saoChip).join("")}</div>` : ""}
      </li>`).join("");
    const van2 = g.vanTen.length ? `<p class="ins-van">${g.vanTen.map((v) => `<span class="vt vt-${v.tang}"><i>${TV.TANG_NGAN[v.tang]}</i>${esc(v.ten)}</span>`).join("")}<span class="ins-van-t">tên cung này theo tầng vận đang xem</span></p>` : "";
    return `<article class="ins" data-i="${i}">
      <header class="ins-head">
        <div class="ins-meta"><span class="mono">${esc(p.cc)}</span>${p.dh ? `<span class="mono">đại hạn ${p.dh.from}–${p.dh.to} tuổi</span>` : ""}${p.tuan ? `<span class="mono">Tuần</span>` : ""}${p.triet ? `<span class="mono">Triệt</span>` : ""}</div>
        <h2 class="ins-title">Cung ${esc(p.name)}${p.body ? ` <span class="c-than">Thân cư</span>` : ""}</h2>
        <p class="ins-lv">Cung này nói về ${esc(g.linhVuc)}.</p>${van2}
      </header>
      <section class="ins-sec ins-luan">
        <p class="ins-kl">${esc(L.ketLuan)}</p>
        ${L.cau.slice(0, opt.ngan ? 2 : 4).map((c) => `<p class="ins-cau">${esc(c.t)} <span class="src">${esc(c.n)}, ${esc(c.muc)}</span></p>`).join("")}
        <p class="ins-mau">Bản mẫu: câu chữ do máy ghép từ tính chất sao. Bài thật lấy từ bộ luật đã số hóa.</p>
      </section>
      <section class="ins-sec">
        <h3>Sao trong cung</h3>
        ${g.vcd ? `<p class="ins-vcd">Không có chính tinh. Mượn ${g.muon.map((s) => esc(s.name)).join(" và ") || "không sao nào"} từ cung đối diện để đọc.</p>` : `<ul class="ins-majs">${sao}</ul>`}
        ${phu.length ? `<div class="chips">${phu.map(saoChip).join("")}</div>` : ""}
      </section>
      <section class="ins-sec">
        <h3>Các đường nối trên lá số</h3>
        <ul class="rels">${rel}</ul>
        <div class="ins-tally"><p><b>${g.cat.length}</b> sao tốt hội về: ${esc(g.cat.join(", ") || "không có")}.</p><p><b>${g.sat.length}</b> sao xấu hội về: ${esc(g.sat.join(", ") || "không có")}.</p><p class="ins-tally-n">Tính trên bốn cung: cung này, cung xung chiếu và hai cung tam hợp.</p></div>
      </section>
      ${g.patterns.length ? `<section class="ins-sec"><h3>Cách cục ở cung này</h3>${g.patterns.map((x) => `<p class="ins-cc"><b>${esc(x.name)}</b> ${x.nameHan ? `<span class="han">${esc(x.nameHan)}</span>` : ""}<br>${esc(x.description)}</p>`).join("")}</section>` : ""}
    </article>`;
  };

  TV.banMenhHTML = function (m) {
    return `<dl class="bm">
      <div><dt>Âm lịch</dt><dd>${m.lunar.day}/${m.lunar.month}${m.lunar.leap ? " nhuận" : ""} năm ${esc(m.namCC)}</dd></div>
      <div><dt>Giờ</dt><dd>${esc(m.gioChi)} <span class="mono">${esc(m.gioKhoang)}</span></dd></div>
      <div><dt>Bản mệnh</dt><dd>${esc(m.napAm)}</dd></div>
      <div><dt>Cục</dt><dd>${esc(m.cuc)}</dd></div>
      <div><dt>Mệnh chủ</dt><dd>${esc(m.menhChu)}</dd></div>
      <div><dt>Thân chủ</dt><dd>${esc(m.thanChu)}</dd></div>
      <div><dt>Âm dương</dt><dd>${esc(m.amDuong)}, ${esc(m.thuanLy.toLowerCase())}</dd></div>
      <div><dt>Mệnh và Cục</dt><dd>${esc(m.menhCuc)}</dd></div>
    </dl>`;
  };
  TV.tuTruHTML = (m) => `<table class="tutru"><thead><tr><th>Năm</th><th>Tháng</th><th>Ngày</th><th>Giờ</th></tr></thead><tbody><tr>${m.tuTru.map((t) => `<td>${t.split(" ").map((x) => `<span>${esc(x)}</span>`).join("")}</td>`).join("")}</tr></tbody></table>`;

  /* ---------------- Đầu vào, đường dẫn, giao diện sáng tối ---------------- */
  TV.docHash = function () {
    const h = new URLSearchParams(location.hash.replace(/^#\/?/, "").replace(/^la-so\??/, ""));
    if (!h.get("d")) return null;
    return { lich: h.get("l") === "am" ? "am" : "duong", d: h.get("d"), gio: h.get("gio"), chi: h.get("chi") != null ? +h.get("chi") : null, gt: h.get("g") === "nu" ? "nu" : "nam", ten: h.get("ten") || "", nam: +h.get("nam") || undefined };
  };
  TV.ghiHash = function (inp) {
    const q = new URLSearchParams({ l: inp.lich, d: inp.d, g: inp.gt });
    if (inp.chi != null) q.set("chi", inp.chi); else q.set("gio", inp.gio || "12:00");
    if (inp.ten) q.set("ten", inp.ten);
    location.hash = "#/la-so?" + q.toString();
  };
  TV.MAU = { lich: "duong", d: "1990-09-19", gio: "20:00", chi: null, gt: "nam", ten: "Lá số mẫu" };

  TV.formHTML = (inp) => {
    inp = inp || TV.MAU;
    const [y, mo, d] = inp.d.split("-");
    return `<form class="f" data-form>
      <label class="f-ten"><span>Tên gọi <em>không bắt buộc</em></span><input name="ten" value="${esc(inp.ten && inp.ten !== "Lá số mẫu" ? inp.ten : "")}" placeholder="Ví dụ: Minh" autocomplete="off"></label>
      <fieldset class="f-seg"><legend>Lịch</legend><label><input type="radio" name="lich" value="duong" ${inp.lich !== "am" ? "checked" : ""}><span>Dương lịch</span></label><label><input type="radio" name="lich" value="am" ${inp.lich === "am" ? "checked" : ""}><span>Âm lịch</span></label></fieldset>
      <div class="f-date"><label><span>Ngày</span><input name="d" inputmode="numeric" value="${+d}" required></label><label><span>Tháng</span><input name="m" inputmode="numeric" value="${+mo}" required></label><label><span>Năm</span><input name="y" inputmode="numeric" value="${y}" required></label></div>
      <label class="f-gio"><span>Giờ sinh</span><input name="gio" type="time" value="${esc(inp.gio || "12:00")}"></label>
      <fieldset class="f-seg"><legend>Giới tính</legend><label><input type="radio" name="gt" value="nam" ${inp.gt !== "nu" ? "checked" : ""}><span>Nam</span></label><label><input type="radio" name="gt" value="nu" ${inp.gt === "nu" ? "checked" : ""}><span>Nữ</span></label></fieldset>
      <button class="f-go" type="submit">Lập lá số</button>
      <p class="f-err" hidden></p>
    </form>`;
  };
  TV.ganForm = (root) => {
    const f = root.querySelector("[data-form]"); if (!f) return;
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(f));
      const d = +v.d, mo = +v.m, y = +v.y;
      const err = f.querySelector(".f-err");
      if (!(d >= 1 && d <= 31 && mo >= 1 && mo <= 12 && y >= 1900 && y <= 2100)) { err.hidden = false; err.textContent = "Ngày tháng chưa hợp lệ. Năm cần nằm trong khoảng 1900 đến 2100."; return; }
      TV.ghiHash({ lich: v.lich, d: `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`, gio: v.gio || "12:00", chi: null, gt: v.gt, ten: (v.ten || "").trim() });
    });
  };

  TV.theme = {
    init() {
      let t = null; try { t = localStorage.getItem("tv-theme"); } catch (e) {}
      if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "toi" : "sang";
      document.documentElement.dataset.theme = t;
    },
    toggle() {
      const t = document.documentElement.dataset.theme === "toi" ? "sang" : "toi";
      document.documentElement.dataset.theme = t;
      try { localStorage.setItem("tv-theme", t); } catch (e) {}
      return t;
    },
  };
})();
