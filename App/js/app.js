const W = D.W,
  $ = (s) => document.querySelector(s),
  V = $("#view"),
  tip = $("#tip");
const LV = [
  ["Normal", "#3d9a5a", "#fff"],
  ["Waspada", "#f2c200", "#2b2400"],
  ["Siaga", "#f08a1c", "#fff"],
  ["Awas", "#d0261c", "#fff"],
];
const BL = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];
const PG = {
  peringatan: "Peringatan Dini",
  pola: "Pola Kejadian",
  risiko: "Ambang dan Risiko",
  insight: "Insight",
  tentang: "Tentang",
};
const fm = (n, d = 0) =>
  n.toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });
const nm = (s) => s.toLowerCase().replace(/(^|\s)\w/g, (c) => c.toUpperCase());
const lvl = (w, m) => (m >= w.a ? 3 : m >= w.s ? 2 : m >= w.w ? 1 : 0);
const dt = (t, o) => new Date(t + "T00:00:00").toLocaleDateString("id-ID", o);
let F = null,
  err = false,
  day = 0,
  sel = null,
  fl = -1,
  page,
  mp,
  tm = null;
const tp = (e, h) => {
  e.onmousemove = (v) => {
    tip.innerHTML = typeof h == "function" ? h() : h;
    tip.style.display = "block";
    tip.style.left = Math.min(v.clientX + 14, innerWidth - 240) + "px";
    tip.style.top = v.clientY + 14 + "px";
  };
  e.onmouseleave = () => (tip.style.display = "none");
};
const cu = (e) => {
  const v = +e.dataset.v,
    d = +e.dataset.d || 0,
    t0 = performance.now();
  (function f(t) {
    const p = Math.min((t - t0) / 700, 1);
    e.textContent = fm(v * (1 - Math.pow(1 - p, 3)), d);
    if (p < 1) requestAnimationFrame(f);
  })(t0);
};
const runCu = () => document.querySelectorAll("[data-v]").forEach(cu);
const tile = (c, t, l, v, u, d = 0) =>
  `<div class="kp" style="--c:${c};--t:${t}"><small>${l}</small>
    <b data-v="${v}" data-d="${d}">0</b>
    <span>${u}</span></div>`;
const ramp = (t) => {
  const a = [214, 230, 238],
    b = [11, 61, 92];
  return `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * t)).join()})`;
};

function mk(el, info, click) {
  const fs = GEO.features,
    P = (f) => (f.geometry.type == "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates),
    pts = [];
  fs.forEach((f) => P(f).forEach((p) => p[0].forEach((q) => pts.push(q))));
  const xs = pts.map((p) => p[0]),
    ys = pts.map((p) => p[1]),
    x0 = Math.min(...xs),
    y1 = Math.max(...ys),
    k = 0.996,
    pd = 0.08,
    S = 560 / ((Math.max(...xs) - x0) * k + 2 * pd),
    X = (o) => ((o - x0) * k + pd) * S,
    Y = (a) => (y1 - a + pd) * S;
  let s = `<svg viewBox="0 0 560 ${Math.round((y1 - Math.min(...ys) + 2 * pd) * S)}">`,
    tx = "";
  W.forEach((w) => {
    const f = fs.find((f) => f.properties.nama_bnpb.toUpperCase() == w.n);
    if (f)
      s += `<path data-n="${w.n}" fill-rule="evenodd" d="${P(f)
        .map((p) =>
          p
            .map(
              (r) =>
                "M" + r.map((q) => X(q[0]).toFixed(1) + "," + Y(q[1]).toFixed(1)).join("L") + "Z",
            )
            .join(""),
        )
        .join("")}"/>`;
    tx += `<text x="${X(w.lon).toFixed(1)}" y="${Y(w.lat).toFixed(1)}">${nm(w.n).replace("Kota ", "")}</text>`;
  });
  el.innerHTML = s + tx + "</svg>";
  el.querySelectorAll("path").forEach((e) => {
    const w = W.find((w) => w.n == e.dataset.n);
    tp(e, () => info(w));
    if (click) e.onclick = () => click(w);
  });
  return (c, o) =>
    el.querySelectorAll("path").forEach((e) => {
      const w = W.find((w) => w.n == e.dataset.n);
      e.style.fill = c(w);
      e.style.opacity = o ? o(w) : 1;
      e.classList.toggle("sel", page == "peringatan" && w.n == sel);
    });
}

function bAlert() {
  V.innerHTML = `<div class="kpis fx" id="k"></div><div class="g2"><div>
 <section class="card fx"><div class="ch"><h3>Peta Status Siaga</h3><div class="chips" id="lg"></div></div><div class="map" id="m"></div></section>
 <section class="card fx" id="dt"></section></div><div>
 <section class="card fx"><div class="ch"><h3>Prakiraan 16 Hari</h3><button class="btn" id="pl">Putar</button></div><div id="tl"></div></section>
 <section class="card fx"><div class="ch"><h3>Peringkat Wilayah</h3>
   </div>
   <div class="rk" id="rk"></div>
   </section>
   </div>
   </div>`;
  mp = mk(
    $("#m"),
    (w) => {
      const v = F[W.indexOf(w)].precipitation_sum[day] ?? 0;
      return `<b>${nm(w.n)}</b><br>${fm(v, 1)} mm/hari - ${LV[lvl(w, v)][0]}`;
    },
    (w) => {
      sel = w.n;
      upd();
    },
  );
  $("#pl").onclick = () => {
    if (tm) {
      clearInterval(tm);
      tm = null;
    } else
      tm = setInterval(() => {
        day = (day + 1) % 16;
        upd();
      }, 1300);
    $("#pl").textContent = tm ? "Jeda" : "Putar";
  };
  upd();
}
function upd() {
  const T = F[0].time,
    mm = (i, d) => F[i].precipitation_sum[d] ?? 0,
    st = (w) => lvl(w, mm(W.indexOf(w), day));
  const C = T.map((_, d) => {
    const c = [0, 0, 0, 0];
    W.forEach((w, i) => c[lvl(w, mm(i, d))]++);
    return c;
  });
  const L = W.map((w, i) => ({ w, i, v: mm(i, day), l: lvl(w, mm(i, day)) })).sort(
      (a, b) => b.l - a.l || b.v / b.w.w - a.v / a.w.w,
    ),
    c = C[day],
    bm = +T[day].slice(5, 7) - 1;
  if (!sel) sel = L[0].w.n;
  $("#k").innerHTML =
    [3, 2, 1, 0]
      .map((l) => tile(LV[l][1], LV[l][2], LV[l][0].toUpperCase(), c[l], "wilayah"))
      .join("") +
    tile(
      "#0f3b32",
      "#fff",
      "FREKUENSI DASAR " + BL[bm].toUpperCase(),
      D.base[bm],
      "hari kejadian per 10.000 wilayah-hari",
      1,
    );
  runCu();
  $("#lg").innerHTML = [
    [-1, "Semua", 15, "#14231e"],
    ...[3, 2, 1, 0].map((l) => [l, LV[l][0], c[l], LV[l][1]]),
  ]
    .map(
      (x) =>
        `<button class="chip${fl == x[0] ? " on" : ""}" data-f="${x[0]}" style="--c:${x[3]}"><i></i>${x[1]} ${x[2]}</button>`,
    )
    .join("");
  $("#tl").innerHTML =
    `<div class="tl">${T.map((t, d) => `<div class="tc${d == day ? " on" : ""}${d > 2 ? " ind" : ""}" data-d="${d}" title="${dt(t, { day: "numeric", month: "long" })}: ${[3, 2, 1, 0].map((l) => LV[l][0] + " " + C[d][l]).join(", ")}">
      <div class="st">${[0, 1, 2, 3].map((l) => `<i style="flex:${C[d][l]};background:${LV[l][1]}"></i>`).join("")}</div>
      <span>${dt(t, { day: "numeric" })}</span><small>${dt(t, { month: "short" })}</small></div>`).join("")}</div>
      <div class="tg"><span style="flex:3">Terkalibrasi</span><span style="flex:13">Indikatif</span></div>
      <p class="cap">Setiap kolom = 15 wilayah. Klik tanggal untuk memperbarui peta.</p>`;
  $("#rk").innerHTML =
    `<div class="rh"><span>Wilayah</span><span>Status</span><span>Hujan (mm/hari)</span></div>` +
    L.filter((x) => fl < 0 || x.l == fl)
      .map(
        (x) =>
          `<div class="rr${x.w.n == sel ? " on" : ""}" data-n="${x.w.n}">
            <span>${nm(x.w.n)}</span><em style="background:${LV[x.l][1]};color:${LV[x.l][2]}">${LV[x.l][0]}</em>
            <b>${fm(x.v, 1)}<i style="width:${Math.min(x.v / x.w.a, 1) * 100}%;background:${LV[x.l][1]}"></i></b></div>`,
      )
      .join("");
  const si = W.findIndex((w) => w.n == sel),
    w = W[si],
    vals = T.map((_, d) => mm(si, d)),
    M = Math.max(w.a * 1.1, ...vals),
    l = lvl(w, vals[day]);
  $("#dt").innerHTML =
    `<div class="ch"><h3>Detail Wilayah</h3>
      <span class="u">${dt(T[day], { weekday: "long", day: "numeric", month: "long" })}</span></div>
      <div class="dh"><b>${nm(w.n)}</b><span><em style="color:${LV[l][1]}">${fm(vals[day], 1)}</em> mm/hari - ${LV[l][0]}</span></div>
 <div class="th3">${[1, 2, 3].map((k) => `<span><i style="background:${LV[k][1]}"></i>${LV[k][0]} mulai ${fm([0, w.w, w.s, w.a][k], 1)} mm/hari</span>`).join("")}</div>
 <div class="plot">
   <div class="bcs">${vals.map((v, d) => `<div class="bc${d == day ? " cd" : ""}${d > 2 ? " ind" : ""}" title="${dt(T[d], { day: "numeric", month: "short" })}: ${fm(v, 1)} mm/hari"><i style="height:${(v / M) * 100}%;background:${LV[lvl(w, v)][1]}"></i></div>`).join("")}</div>${[1, 2, 3].map((k) => `<div class="th" style="bottom:${([0, w.w, w.s, w.a][k] / M) * 100}%;border-color:${LV[k][1]}"></div>`).join("")}</div>
   <div class="xl">${T.map((t) => `<span>${dt(t, { day: "numeric" })}</span>`).join("")}</div>`;
  mp(
    (w) => LV[st(w)][1],
    (w) => (fl < 0 || st(w) == fl ? 1 : 0.18),
  );
}

const vb = (a) => {
  const m = Math.max(...a.map((x) => x[1]));
  return `<div class="vb">${a.map((x) => `<div class="c" title="${x[0]}: ${x[1]} hari"><em>${x[1]}</em><i class="${x[1] == m ? "top" : ""}" style="height:${(x[1] / m) * 100}%"></i></div>`).join("")}</div>
    <div class="vl">${a.map((x) => `<span>${x[0]}</span>`).join("")}</div>`;
};
function line(a) {
  const w = 640,
    h = 240,
    l = 38,
    b = 24,
    t = 14,
    r = 12,
    m = Math.ceil(Math.max(...a.map((x) => x[1])) / 25) * 25,
    X = (i) => l + (i * (w - l - r)) / (a.length - 1),
    Y = (v) => t + (h - t - b) * (1 - v / m),
    p = a.map((x, i) => X(i).toFixed(1) + "," + Y(x[1]).toFixed(1)).join(" ");
  return `<svg class="lc" viewBox="0 0 ${w} ${h}">${[0, 1, 2, 3, 4].map((i) => `<line x1="${l}" x2="${w - r}" y1="${Y((m * i) / 4)}" y2="${Y((m * i) / 4)}" stroke="#e1e7e3"/><text x="${l - 6}" y="${Y((m * i) / 4) + 4}" text-anchor="end">${(m * i) / 4}</text>`).join("")}
 <polygon class="ar" points="${X(0)},${Y(0)} ${p} ${X(a.length - 1)},${Y(0)}"/><polyline class="ln" pathLength="1" points="${p}"/>
 ${a.map((x, i) => `<circle cx="${X(i).toFixed(1)}" cy="${Y(x[1]).toFixed(1)}" r="4"><title>${x[0]}: ${x[1]} hari</title></circle>${i % 2 == 0 ? `<text x="${X(i)}" y="${h - 6}" text-anchor="middle">${x[0]}</text>` : ""}`).join("")}</svg>`;
}
function bPola() {
  const Y = Object.entries(D.thn),
    tot = Y.reduce((s, x) => s + x[1], 0),
    py = Y.reduce((a, b) => (b[1] > a[1] ? b : a)),
    pm = D.bln.indexOf(Math.max(...D.bln)),
    hr = [...W].sort((a, b) => b.hr - a.hr),
    m = hr[0].hr;
  V.innerHTML = `<div class="kpis fx">${tile("#0f3b32", "#fff", "TOTAL KEJADIAN", tot, "hari kejadian, 2010 - 2026")}${tile("#1e7a5c", "#fff", "TAHUN PUNCAK " + py[0], py[1], "hari kejadian")}${tile("#26667f", "#fff", "BULAN PUNCAK " + BL[pm].toUpperCase(), D.bln[pm], "hari kejadian (seluruh tahun)")}${tile("#8a5a2b", "#fff", "WILAYAH TERBANYAK", hr[0].hr, "hari - " + nm(hr[0].n))}</div>
 <div class="g3"><section class="card fx"><div class="ch"><h3>Tren Tahunan</h3><span class="u">hari kejadian per tahun</span></div>${line(Y)}</section>
 <section class="card fx"><div class="ch"><h3>Sebaran Wilayah</h3><span class="u">hari kejadian</span></div><div class="map" id="m"></div><div class="gr"><span>Sedikit</span><i></i><span>Banyak</span></div></section></div>
 <div class="g4"><section class="card fx"><div class="ch"><h3>Pola Bulanan</h3><span class="u">hari kejadian per bulan</span></div>${vb(D.bln.map((v, i) => [BL[i].slice(0, 3), v]))}</section>
 <section class="card fx"><div class="ch"><h3>Peringkat Wilayah</h3>
   <span class="u">hari kejadian</span></div>${hr.map((w) => `<div class="hb">
     <span>${nm(w.n)}</span>
     <div><i style="width:${(w.hr / m) * 100}%"></i></div>
   <b>${w.hr}</b></div>`).join("")}</section>
   </div>`;
  runCu();
  mk($("#m"), (w) => `<b>${nm(w.n)}</b><br>${w.hr} hari kejadian`)((w) => ramp(w.hr / m));
}

function bRisiko() {
  const R = [...W].sort((a, b) => a.rk - b.rk || b.idx - a.idx),
    lo = Math.min(...W.map((w) => w.idx)),
    hi = Math.max(...W.map((w) => w.idx)),
    cs = ["#0b3d5c", "#26667f", "#4b8aa3"];
  V.innerHTML = `<div class="kpis fx">${R.slice(0, 3)
    .map((w, i) =>
      tile(
        cs[i],
        "#fff",
        "PERINGKAT " + (i + 1) + " - " + nm(w.n).toUpperCase(),
        w.idx,
        "indeks risiko (skala 0 - 1)",
        2,
      ),
    )
    .join(
      "",
    )}${tile("#8a5a2b", "#fff", "KELAS STABIL", W.filter((w) => w.stabil).length, "dari 15 wilayah")}</div>
 <div class="g2"><section class="card fx"><div class="ch"><h3>Peta Indeks Risiko</h3><span class="u">skala 0 - 1</span></div><div class="map" id="m"></div><div class="gr"><span>Rendah</span><i></i><span>Tinggi</span></div></section>
 <section class="card fx"><div class="ch"><h3>Ambang Hujan Prakiraan</h3>
   <span class="u">mm/hari</span></div>
   <div class="sc"><table><thead><tr><th>Wilayah</th><th class="r">Waspada</th><th class="r">Siaga</th><th class="r">Awas</th></tr>
   </thead>
   <tbody>${R.map((w) => `<tr>
     <td>${nm(w.n)}</td>
     <td class="r n" style="color:#b58f00">${fm(w.w, 1)}</td>
     <td class="r n" style="color:#d06f0a">${fm(w.s, 1)}</td>
     <td class="r n" style="color:#d0261c">${fm(w.a, 1)}</td></tr>`).join("")}</tbody>
   </table>
   </div>
   </section>
   </div>
 <section class="card fx"><div class="ch"><h3>Peringkat Risiko Wilayah</h3>
   </div>
   <div class="sc"><table><thead><tr><th>Peringkat</th><th>Wilayah</th><th>Indeks (0 - 1)</th><th>Selang peringkat</th><th>Kelas</th><th>Stabil</th><th class="r">Penduduk (jiwa)</th><th class="r">Penduduk miskin (%)</th></tr>
   </thead>
   <tbody>${R.map((w) => `<tr>
     <td class="n">${w.rk}</td>
     <td>${nm(w.n)}</td>
     <td><i class="bar" style="width:${w.idx * 80}px"></i>${fm(w.idx, 2)}</td>
     <td>${w.rk5} - ${w.rk95}</td>
     <td>
     <span class="tag${w.kelas == "Tinggi" ? " t" : ""}">${w.kelas}</span></td>
     <td>${w.stabil ? "Ya" : "Tidak"}</td>
     <td class="r n">${fm(w.pend)}</td>
     <td class="r n">${fm(w.mis, 2)}</td></tr>`).join("")}</tbody>
   </table>
   </div>
   </section>`;
  runCu();
  mk(
    $("#m"),
    (w) => `<b>${nm(w.n)}</b><br>Peringkat ${w.rk}, indeks ${fm(w.idx, 2)}<br>Kelas ${w.kelas}`,
  )((w) => ramp((w.idx - lo) / (hi - lo)));
}

function bInsight() {
  const li = (j, c) =>
    D.ins
      .filter((x) => x.jenis == j)
      .map(
        (x) =>
          `<div class="it" style="--c:${c}">
            <span class="k">${x.kode}</span>
            <p>${x.pernyataan}</p>${x.kehati_hatian ? `<div class="w">Catatan: ${x.kehati_hatian}</div>` : ""}<details>
            <summary>Lihat bukti</summary>
            <div>${x.bukti}</div>
            </details></div>`,
      )
      .join("");
  V.innerHTML = `<h2 class="sh">Insight</h2><div class="ig fx">${li("Insight", "#26667f")}</div>
    <h2 class="sh">Rekomendasi</h2><div class="ig fx">${li("Rekomendasi", "#1e7a5c")}</div>`;
}

const SRC = [
  [
    "Geoportal Data Bencana",
    "BNPB",
    "2010 - 2026",
    "Label hari kejadian",
    "https://gis.bnpb.go.id/databencana/tabel/pencarian.php",
  ],
  [
    "Rekap Kejadian Bencana per Kabupaten",
    "BNPB (Satu Data)",
    "2010 - 2024",
    "Triangulasi data kejadian",
    "https://data.bnpb.go.id/dataset/data-bencana-indonesia/resource/21044ffd-c397-4b3c-acbd-5adaa03d79e3",
  ],
  [
    "Penduduk, Kepadatan, Rasio Jenis Kelamin",
    "BPS Provinsi Lampung",
    "Tabel 2026",
    "Keterpaparan",
    "https://lampung.bps.go.id/id/statistics-table/3/V1ZSbFRUY3lTbFpEYTNsVWNGcDZjek53YkhsNFFUMDkjMyMxODAw/jumlah-penduduk--laju-pertumbuhan-penduduk--distribusi-persentase-penduduk--kepadatan-penduduk--rasio-jenis-kelamin-penduduk-menurut-kabupaten-kota-di-provinsi-lampung.html?year=2026",
  ],
  [
    "Persentase Penduduk Miskin",
    "BPS Provinsi Lampung",
    "Tabel 2026",
    "Kerentanan sosial",
    "https://lampung.bps.go.id/id/statistics-table/2/MzYjMg==/persentase-penduduk-miskin--persen-.html",
  ],
  [
    "Historical Weather API (ERA5)",
    "Open-Meteo",
    "2010 - 2026",
    "Curah hujan historis",
    "https://open-meteo.com/en/docs/historical-weather-api",
  ],
  [
    "Forecast API",
    "Open-Meteo",
    "16 hari ke depan",
    "Prakiraan langsung",
    "https://open-meteo.com/en/docs",
  ],
  [
    "Batas wilayah administratif",
    "OpenStreetMap",
    "Akses 10 Des 2026",
    "Peta wilayah",
    "https://www.openstreetmap.org/copyright",
  ],
];
function bTentang() {
  V.innerHTML = `<section class="card fx"><div class="ch"><h3>Sumber Data</h3>
    </div>
    <div class="sc"><table><thead><tr><th>Data</th><th>Penyedia</th><th>Periode</th><th>Kegunaan</th><th>Tautan</th></tr>
    </thead>
    <tbody>${SRC.map((s) => `<tr>
      <td>
      <b>${s[0]}</b></td>
      <td>${s[1]}</td>
      <td>${s[2]}</td>
      <td>${s[3]}</td>
      <td><a class="lk" href="${s[4]}" target="_blank" rel="noopener">Buka</a></td></tr>`).join("")}</tbody>
    </table>
    </div>
    </section>
 <div class="g4"><section class="card fx"><div class="ch"><h3>Keterbatasan</h3></div><ul class="lim"><li>Label kejadian berasal dari laporan BNPB; kelengkapan pencatatan berubah antarperiode.</li><li>Hujan historis berupa reanalisis ERA5 pada satu titik per kabupaten/kota, bukan data stasiun.</li><li>Ambang prakiraan dikalibrasi pada data 2022 - 2023; hari ke-4 dan seterusnya indikatif.</li><li>Tingkat siaga menunjukkan frekuensi alarm, bukan risiko yang terbukti bertingkat.</li></ul></section>
 <section class="card fx"><div class="ch"><h3>Atribusi dan Tim</h3>
   </div>
   <ul class="lim"><li>Data cuaca oleh Open-Meteo.com (CC BY 4.0).</li>
   <li>Batas wilayah © OpenStreetMap contributors (ODbL).</li>
   <li>Data bencana dan kependudukan: BNPB dan BPS, data publik pemerintah.</li>
   <li>Tim Daigaku Coffee Time, Universitas Jember.</li>
   </ul>
   </section>
   </div>`;
}

function go() {
  clearInterval(tm);
  tm = null;
  page = PG[location.hash.slice(1)] ? location.hash.slice(1) : "peringatan";
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("on", a.dataset.p == page));
  if (page == "peringatan") {
    if (!F) {
      V.innerHTML = `<div class="card" style="padding:30px;color:#5a6b63">${err ? "Prakiraan tidak dapat dimuat. Periksa koneksi internet, lalu muat ulang halaman." : "Memuat prakiraan hujan 16 hari dari Open-Meteo..."}</div>`;
      return;
    }
    bAlert();
  } else ({ pola: bPola, risiko: bRisiko, insight: bInsight, tentang: bTentang })[page]();
  scrollTo(0, 0);
}
$("#nav").innerHTML = Object.entries(PG)
  .map(([k, v]) => `<a href="#${k}" data-p="${k}">${v}</a>`)
  .join("");
V.onclick = (e) => {
  if (page != "peringatan" || !F) return;
  const t = e.target.closest("[data-d],[data-n],[data-f]");
  if (!t) return;
  if (t.dataset.d != null) day = +t.dataset.d;
  if (t.dataset.n) sel = t.dataset.n;
  if (t.dataset.f != null) fl = fl == +t.dataset.f ? -1 : +t.dataset.f;
  upd();
};
addEventListener("hashchange", go);
go();
fetch(
  `https://api.open-meteo.com/v1/forecast?latitude=${W.map((w) => w.lat).join()}&longitude=${W.map((w) => w.lon).join()}&daily=precipitation_sum&timezone=Asia%2FJakarta&forecast_days=16`,
)
  .then((r) => r.json())
  .then((j) => {
    F = (Array.isArray(j) ? j : [j]).map((o) => o.daily);
    if (F.length != W.length) throw 0;
    $("#stamp").textContent =
      "Prakiraan dimuat " +
      new Date().toLocaleString("id-ID", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
    if (page == "peringatan") go();
  })
  .catch(() => {
    err = true;
    if (page == "peringatan") go();
  });
