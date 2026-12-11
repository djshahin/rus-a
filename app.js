(function () {
'use strict';
const $ = (s, e) => (e || document).querySelector(s);
const $$ = (s, e) => Array.from((e || document).querySelectorAll(s));
const store = {
  get(k, d) { try { const v = localStorage.getItem('rusca_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('rusca_' + k, JSON.stringify(v)); } catch (e) {} }
};
const S = Object.assign({ hideLat: false, hideTr: false, hideMn: false, rate: 0.8, voice: '', newPerDay: 8 }, store.get('settings', {}));
const saveS = () => store.set('settings', S);
let srs = store.get('srs', {});
const saveSrs = () => store.set('srs', srs);
const VERSION = 'v2';

/* ---------- metin yardımcıları ---------- */
const ACUTE = '́';
const stress = s => s.replace(/\+(.)/g, '$1' + ACUTE);
const plain = s => s.replace(/\+/g, '').replace(/́/g, '');
const trFmt = s => s.replace(/\[([^\]]+)\]/g, (m, a) => '<b>' + a.toLocaleUpperCase('tr') + '</b>');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const VOW = 'аеёиоуыэюяАЕЁИОУЫЭЮЯ';
const stressAll = h => h.replace(new RegExp('\\+([' + VOW + '])', 'g'), '$1' + ACUTE);
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);

/* ---------- toast & sheet ---------- */
let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
function sheet(html) { $('#sheetBox').innerHTML = html; $('#sheet').hidden = false; }
function closeSheet() { $('#sheet').hidden = true; if (synth) synth.cancel(); dialogStop(); }
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });

/* ---------- Rusça sesli okuma ---------- */
const synth = ('speechSynthesis' in window) ? window.speechSynthesis : null;
function ruVoices() { return synth ? synth.getVoices().filter(v => /^ru([-_]|$)/i.test(v.lang)) : []; }
function pickVoice() {
  const vs = ruVoices(); if (!vs.length) return null;
  if (S.voice) { const f = vs.find(v => v.voiceURI === S.voice); if (f) return f; }
  const sc = v => (/premium|enhanced|gelişmiş|улучш/i.test(v.name) ? 2 : 0) + (v.localService ? 1 : 0);
  return vs.slice().sort((a, b) => sc(b) - sc(a))[0];
}
if (synth) { try { synth.getVoices(); synth.onvoiceschanged = () => {}; } catch (e) {} }
function speak(text, onend) {
  if (!synth) { toast('Bu tarayıcı sesli okumayı desteklemiyor.'); onend && onend(); return; }
  const go = () => {
    const v = pickVoice();
    if (!v) { voiceHelp(); onend && onend(); return; }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(plain(text));
    u.voice = v; u.lang = v.lang || 'ru-RU'; u.rate = S.rate;
    u.onend = () => onend && onend(); u.onerror = () => onend && onend();
    synth.speak(u);
  };
  if (synth.getVoices().length === 0) setTimeout(go, 500); else go();
}
function voiceHelp() {
  sheet(`<h2>Rusça ses bulunamadı</h2>
  <p>Yanlış aksanla okumasın diye uygulama sadece <b>Rusça</b> sesle konuşur. Cihazına bir kez Rusça ses indirmen gerekiyor (sonra internetsiz çalışır):</p>
  <div class="card"><b>iPhone</b><br>Ayarlar → Erişilebilirlik → Okunan İçerik → Sesler → <b>Rusça</b> → Milena (ya da Yuri) → indir. Sonra uygulamayı kapatıp aç.</div>
  <div class="card"><b>Mac</b><br>Sistem Ayarları → Erişilebilirlik → Okunan İçerik → Sistem Sesi → <b>Sesleri Yönet…</b> → Rusça → Milena / Yuri'yi indir. Sonra sayfayı yenile.</div>
  <button class="btn full" data-act="close">Tamam</button>`);
}

/* ---------- veri ---------- */
const ALPHA = window.DATA_ALPHA, WORDS = window.DATA_WORDS, PHR = window.DATA_PHRASES, DIA = window.DATA_DIALOGS, GRAM = window.DATA_GRAMMAR;
function itemsOf(cats, kind) {
  const a = [];
  cats.forEach(c => c.items.forEach(it => a.push({ id: kind + ':' + plain(it[0]), ru: it[0], lat: it[1], tr: it[2], mn: it[3], kind, cat: c.name, cid: c.id, lv: c.lv || 1 })));
  return a;
}
const ALL_WORDS = itemsOf(WORDS, 'w');
const ALL_PHR = itemsOf(PHR, 'p');
const ALL = [].concat(ALL_WORDS.filter(i => i.lv === 1), ALL_PHR.filter(i => i.lv === 1), ALL_WORDS.filter(i => i.lv === 2), ALL_PHR.filter(i => i.lv === 2));
function chipGroup(list, cur, act) {
  const mk = a => a.map(c => `<button class="chip${c.id === cur ? ' on' : ''}" data-act="${act}" data-id="${c.id}">${c.icon || ''}${esc(c.name)}</button>`).join('');
  const a1 = list.filter(c => (c.lv || 1) === 1), a2 = list.filter(c => c.lv === 2);
  return `<div class="lvl">Başlangıç</div><div class="chips wrap">${mk(a1)}</div>` + (a2.length ? `<div class="lvl">Orta seviye</div><div class="chips wrap">${mk(a2)}</div>` : '');
}

/* ---------- durum ---------- */
const st = { tab: store.get('tab', 'home'), wcat: WORDS[0].id, pcat: PHR[0].id, lesson: null, quiz: null, rev: null, pmode: null };

/* ---------- görünüm parçaları ---------- */
function dot(id) { const s = srs[id]; return '<span class="box b' + (s ? s.b : 0) + '"></span>'; }
function itemHtml(it) {
  return `<div class="item" data-act="reveal">${dot(it.id)}<div class="txt"><span class="ru">${stress(it.ru)}</span><div class="lat">${esc(it.lat)}</div><div class="tr">${trFmt(esc(it.tr))}</div><div class="mn">${esc(it.mn)}</div></div><button class="play" data-act="say" data-say="${esc(plain(it.ru))}" aria-label="Dinle">▶</button></div>`;
}
function hideClasses() { return (S.hideLat ? ' hide-lat' : '') + (S.hideTr ? ' hide-tr' : '') + (S.hideMn ? ' hide-mn' : ''); }
function hideChips() {
  return `<div class="chips"><button class="chip${S.hideLat ? ' on' : ''}" data-act="hide" data-k="hideLat">Latin gizle</button><button class="chip${S.hideTr ? ' on' : ''}" data-act="hide" data-k="hideTr">Okunuş gizle</button><button class="chip${S.hideMn ? ' on' : ''}" data-act="hide" data-k="hideMn">Anlam gizle</button></div><p class="muted">Gizlediğin satır bulanık olur; kutuya dokununca görünür. Önce Kirilce kelimeyi okumaya çalış, sonra kontrol et.</p>`;
}

function viewHome() {
  const t = today();
  const due = ALL.filter(i => srs[i.id] && srs[i.id].d <= t).length;
  const learned = ALL.filter(i => srs[i.id] && srs[i.id].b >= 3).length;
  const seen = Object.keys(srs).length;
  const daily = store.get('daily', { day: t, n: 0 });
  const newLeft = daily.day === t ? Math.max(0, S.newPerDay - daily.n) : S.newPerDay;
  const todo = due + Math.min(newLeft, ALL.filter(i => !srs[i.id]).length);
  const vok = ruVoices().length > 0;
  const ios = /iphone|ipad/i.test(navigator.userAgent) && window.navigator.standalone === false;
  return `
  <h1>Merhaba! Rusçaya hoş geldin</h1>
  <p class="muted">Amaç: oğlunla sohbet edebilmek. Önce okumayı, sonra kalıpları, sonra gramer mantığını oturtacağız.</p>
  ${ios ? `<div class="warn"><b>Ana ekrana ekle:</b> Safari'de alttaki Paylaş (□↑) düğmesine dokun → “Ana Ekrana Ekle”. Sonra normal bir uygulama gibi açılır ve internetsiz çalışır.</div>` : ''}
  ${!vok && synth ? `<div class="warn"><b>Rusça ses henüz yok.</b> Ses düğmelerinin çalışması için cihazına Rusça ses indirmen gerekiyor. <button class="btn sec" data-act="voicehelp" style="padding:6px 10px;font-size:14px;margin-top:6px">Nasıl yapılır?</button></div>` : ''}
  <div class="stat"><div><b>${todo}</b>bugün tekrar</div><div><b>${seen}</b>görülen</div><div><b>${learned}</b>oturan</div></div>
  <button class="btn full" style="margin:12px 0" data-act="review">Günlük çalışmaya başla (${todo})</button>
  <div class="card"><b>Önerilen yol</b>
   <ol style="margin:6px 0 0 18px;padding:0">
    <li><b>Alfabe</b>: 33 harfi ve okuma kurallarını öğren (1-2 gün), Pratik'ten harf testi çöz.</li>
    <li><b>Kelime</b> ve <b>Kalıp</b>: her gün “Günlük çalışma” ile 8 yeni kayıt.</li>
    <li><b>Gramer</b>: haftada 1-2 ders; öğrendiğini kalıplarda dene.</li>
    <li><b>Diyaloglar</b>: sesli dinle, yüksek sesle tekrar et, sonra oğlunla dene.</li>
   </ol></div>
  <div class="card legend"><b>Her kelimede 3 satır var</b>
   <div class="row" style="margin-top:6px"><span class="ru" style="font-size:20px">прив${ACUTE}ет</span><button class="play small" data-act="say" data-say="привет">▶</button></div>
   <div class="lat">privet</div><div class="tr">pri-<b>VYET</b></div>
   <p class="muted" style="margin-top:6px"><b>1.</b> Kiril yazılış (vurgulu ünlünün üstünde ´ işareti).<br><b>2.</b> Latin transliterasyon (harf harf karşılık).<br><b>3.</b> Türkçe okunuş: gerçekte nasıl <i>söylendiği</i>. <b>BÜYÜK</b> harfli hece vurgulu hecedir. ’ işareti yumuşak ünsüzdür.<br>▶ düğmesi Rusça sesle okur (Türkçe aksanla değil).</p></div>
  <p class="muted" style="text-align:center">Sürüm ${VERSION} · ${navigator.serviceWorker && navigator.serviceWorker.controller ? 'çevrim dışı hazır ✓' : 'çevrim dışı kurulum bekliyor'}</p>`;
}

function viewAlpha() {
  const grid = ALPHA.map((a, i) => `<div class="letter" data-act="letter" data-i="${i}"><div class="big">${a[0]}${a[1]}</div><div class="s">${esc(a[3])}</div></div>`).join('');
  const rules = (window.DATA_RULES || []).map(r => `<div class="card"><b>${r[0]}</b><p>${r[1]}</p></div>`).join('');
  return `<h1>Rus alfabesi</h1><p class="muted">33 harf. Bir harfe dokun: sesi, ipucu ve örnek kelimesi açılır.</p>
  <div class="agrid">${grid}</div>
  <button class="btn full" style="margin-top:12px" data-act="quizstart" data-m="alphaSound">Harf sesi testi</button>
  <h2>Okuma kuralları</h2>${rules}`;
}

function viewWords() {
  const cat = WORDS.find(c => c.id === st.wcat) || WORDS[0];
  const items = ALL_WORDS.filter(i => i.cid === cat.id);
  const its = items.map(itemHtml).join('');
  return `<h1>Kelimeler <span class="muted">(${ALL_WORDS.length})</span></h1>${chipGroup(WORDS, cat.id, 'wcat')}${hideChips()}<h2>${esc(cat.name)} <span class="muted">· ${items.length}</span></h2><div class="${hideClasses().trim()}">${its}</div>`;
}

function dialogHtml(d, di) {
  const lines = d.lines.map((l, li) => `<div class="line ${l[0]}"><div class="who">${l[0] === 'S' ? 'Sen' : 'O'}</div><div class="bub ex" style="margin:0"><div class="head"><span class="ru" style="font-size:19px">${stress(l[1])}</span><button class="play small" data-act="say" data-say="${esc(plain(l[1]))}">▶</button></div><div class="lat">${esc(l[2])}</div><div class="tr">${trFmt(esc(l[3]))}</div><div class="mn">${esc(l[4])}</div></div></div>`).join('');
  return `<h2>${esc(d.name)}</h2><p class="muted">Mavi daire (Sen) = sen, mor daire (O) = oğlun.</p><div class="row"><button class="btn sec" data-act="dplay" data-i="${di}">▶ Hepsini oku</button><button class="btn sec" data-act="dstop">■ Durdur</button></div>${lines}`;
}
function viewPhrases() {
  const list = PHR.concat(DIA.map((d, i) => ({ id: 'd' + i, name: d.name, lv: d.lv || 1, icon: '💬 ' })));
  const chips = chipGroup(list, st.pcat, 'pcat');
  let body;
  if (/^d\d+$/.test(st.pcat)) {
    const i = +st.pcat.slice(1);
    body = `<div class="${hideClasses().trim()}">${dialogHtml(DIA[i], i)}</div>`;
  } else {
    const cat = PHR.find(c => c.id === st.pcat) || PHR[0];
    body = `<div class="${hideClasses().trim()}">${ALL_PHR.filter(i => i.cid === cat.id).map(itemHtml).join('')}</div>`;
  }
  return `<h1>Kalıplar ve diyaloglar <span class="muted">(${ALL_PHR.length} kalıp, ${DIA.length} diyalog)</span></h1>${chips}${hideChips()}${body}`;
}

function gramHtml(h) {
  h = h.replace(/\{\{([^|}]+)\|([^|}]*)\|([^|}]*)\|([^}]*)\}\}/g, (m, ru, lat, tr, mn) =>
    `<div class="ex"><div class="head"><span class="ru">${stress(ru)}</span><button class="play small" data-act="say" data-say="${esc(plain(ru))}">▶</button></div><div class="lat">${esc(lat)}</div><div class="tr">${trFmt(esc(tr))}</div><div class="mn">${esc(mn)}</div></div>`);
  h = h.replace(/<<([^|>]+)\|([^>]*)>>/g, (m, ru, tr) =>
    `<span class="cell" data-act="say" data-say="${esc(plain(ru))}"><span class="ru">${stress(ru)}</span><span class="tr">${trFmt(esc(tr))}</span></span>`);
  return stressAll(h);
}
function viewGrammar() {
  if (st.lesson) {
    const g = GRAM.find(x => x.id === st.lesson);
    return `<button class="chip" data-act="glist">‹ Derslere dön</button><h1>${esc(g.title)}</h1><p class="muted">${esc(g.sub)}</p><div class="gram">${gramHtml(g.html)}</div>
    <p class="muted">İpucu: Rusça yazılara dokununca Rusça sesle okunur.</p>`;
  }
  const card = g => `<div class="card click" data-act="lesson" data-id="${g.id}"><b>${esc(g.title)}</b><div class="muted">${esc(g.sub)}</div></div>`;
  return `<h1>Gramer</h1><p class="muted">Konuşmak için gereken kadar. Türkçe anlatım, her örnekte Rusça sesle dinleme.</p><div class="lvl">Başlangıç</div>` +
    GRAM.filter(g => (g.lv || 1) === 1).map(card).join('') + `<div class="lvl">Orta seviye</div>` + GRAM.filter(g => g.lv === 2).map(card).join('');
}

function viewPractice() {
  const m = [
    ['alphaSound', 'Harf → ses', 'Kirilce harfi gör, Türkçe sesini seç'],
    ['alphaFind', 'Ses → harf', 'Sesi gör, doğru Kiril harfi bul'],
    ['readTr', 'Kelime okuma', 'Kirilce kelimeyi gör, doğru okunuşu seç'],
    ['meaning', 'Kelime anlamı', 'Kirilce kelimeyi gör, anlamını seç'],
    ['listen', 'Dinle ve bul', 'Rusça sesi dinle, hangi kelime olduğunu seç'],
    ['phrTr', 'Cümle okuma', 'Kirilce kalıbı gör, doğru okunuşunu seç'],
    ['phrMean', 'Cümle anlamı', 'Kirilce kalıbı gör, anlamını seç']
  ];
  return `<h1>Pratik</h1>
  <button class="btn full" data-act="review">Günlük tekrar (aralıklı tekrar)</button>
  <h2>Testler (10 soru)</h2>` +
    m.map(x => `<div class="card click" data-act="quizstart" data-m="${x[0]}"><b>${x[1]}</b><div class="muted">${x[2]}</div></div>`).join('');
}

/* ---------- quiz ---------- */
function uniqueOptions(correct, pool, key, n) {
  const seen = new Set([correct[key]]); const out = [correct];
  for (const c of shuffle(pool)) { if (out.length >= n) break; if (!seen.has(c[key])) { seen.add(c[key]); out.push(c); } }
  return shuffle(out);
}
function makeQuiz(mode) {
  const qs = [];
  const N = 10;
  if (mode === 'alphaSound' || mode === 'alphaFind') {
    const pool = ALPHA.map(a => ({ l: a[0] + a[1], s: a[3] })).filter(a => a.s !== '—');
    shuffle(pool).slice(0, N).forEach(c => {
      if (mode === 'alphaSound') {
        const o = uniqueOptions(c, pool, 's', 4);
        qs.push({ prompt: c.l, big: true, opts: o.map(x => ({ h: esc(x.s), ok: x === c })), why: `${c.l} → “${c.s}” sesi` });
      } else {
        const o = uniqueOptions(c, pool, 'l', 4);
        qs.push({ prompt: '“' + c.s + '” sesi', opts: o.map(x => ({ h: `<span class="ru">${esc(x.l)}</span>`, ok: x === c })), why: `“${c.s}” → ${c.l}` });
      }
    });
  } else {
    const isP = mode === 'phrTr' || mode === 'phrMean';
    const pool = isP ? ALL_PHR : ALL_WORDS;
    const m2 = mode === 'phrTr' ? 'readTr' : mode === 'phrMean' ? 'meaning' : mode;
    shuffle(pool).slice(0, N).forEach(w => {
      if (m2 === 'readTr') {
        const o = uniqueOptions(w, pool, 'tr', 4);
        qs.push({ prompt: stress(w.ru), big: !isP, say: w.ru, opts: o.map(x => ({ h: `<span class="tr">${trFmt(esc(x.tr))}</span>`, ok: x === w })), why: `${stress(w.ru)} = ${w.tr.replace(/[\[\]]/g, '')} (${w.mn})` });
      } else if (m2 === 'meaning') {
        const o = uniqueOptions(w, pool, 'mn', 4);
        qs.push({ prompt: stress(w.ru), big: !isP, say: w.ru, opts: o.map(x => ({ h: esc(x.mn), ok: x === w })), why: `${stress(w.ru)} = ${w.mn}` });
      } else {
        const o = uniqueOptions(w, pool, 'ru', 4);
        qs.push({ prompt: '🔊', big: true, autosay: w.ru, say: w.ru, opts: o.map(x => ({ h: `<span class="ru">${stress(x.ru)}</span>`, ok: x === w })), why: `${stress(w.ru)} = ${w.mn}` });
      }
    });
  }
  return { mode, qs, i: 0, score: 0, done: false, picked: null };
}
function viewQuiz() {
  const q = st.quiz;
  if (q.done) {
    return `<h1>Bitti!</h1><div class="card" style="text-align:center"><div class="q">${q.score} / ${q.qs.length}</div><p class="muted">${q.score >= 9 ? 'Harika!' : q.score >= 6 ? 'İyi gidiyorsun, tekrar edince oturur.' : 'Sorun yok, tekrar çözdükçe oturur.'}</p></div>
    <button class="btn full" data-act="quizstart" data-m="${q.mode}">Tekrar çöz</button> <button class="btn sec full" style="margin-top:8px" data-act="quizend">Pratik menüsü</button>`;
  }
  const c = q.qs[q.i];
  const opts = c.opts.map((o, i) => {
    let cls = '';
    if (q.picked !== null) cls = o.ok ? ' right' : (i === q.picked ? ' wrong' : '');
    return `<button class="opt${cls}" data-act="pick" data-i="${i}" ${q.picked !== null ? 'disabled' : ''}>${o.h}</button>`;
  }).join('');
  const fb = q.picked !== null ? `<div class="note" style="margin:12px 0">${c.opts[q.picked].ok ? '✓ Doğru. ' : '✗ Yanlış. '}${c.why}</div><button class="btn full" data-act="next">${q.i + 1 === q.qs.length ? 'Sonucu gör' : 'Sonraki'}</button>` : '';
  return `<div class="row" style="justify-content:space-between"><button class="chip" data-act="quizend">‹ Çık</button><span class="muted">${q.i + 1} / ${q.qs.length}</span></div>
  <div class="progress"><div style="width:${(q.i / q.qs.length) * 100}%"></div></div>
  <div class="q${c.big ? '' : ' sm'}">${c.prompt}</div>
  ${c.say ? `<div style="text-align:center;margin-bottom:12px"><button class="play" data-act="say" data-say="${esc(plain(c.say))}">▶</button></div>` : ''}
  <div class="opts">${opts}</div>${fb}`;
}

/* ---------- aralıklı tekrar ---------- */
const INT = [0, 1, 2, 4, 8, 16, 32];
function buildQueue() {
  const t = today();
  const due = shuffle(ALL.filter(i => srs[i.id] && srs[i.id].d <= t));
  const daily = store.get('daily', { day: t, n: 0 });
  if (daily.day !== t) { daily.day = t; daily.n = 0; store.set('daily', daily); }
  const left = Math.max(0, S.newPerDay - daily.n);
  const fresh = ALL.filter(i => !srs[i.id]).slice(0, left);
  return due.concat(fresh);
}
function viewReview() {
  const r = st.rev;
  if (!r.q.length || r.i >= r.q.length) {
    return `<h1>Bugünlük bu kadar 🎉</h1><div class="card"><p>Çalışılan kart: <b>${r.done}</b></p><p class="muted">Yarın yine tekrar edilecek kartlar ve yeni kayıtlar seni bekliyor. Daha fazla yeni kayıt için Ayarlar'dan “günlük yeni kayıt” sayısını artırabilirsin.</p></div><button class="btn full" data-act="revend">Başa dön</button>`;
  }
  const it = r.q[r.i];
  const back = r.show ? `<div class="lat">${esc(it.lat)}</div><div class="tr" style="font-size:20px">${trFmt(esc(it.tr))}</div><div class="mn" style="font-size:16px">${esc(it.mn)}</div>
   <div class="row" style="margin-top:16px;justify-content:center"><button class="btn bad" data-act="grade" data-g="again">Bilmedim</button><button class="btn sec" data-act="grade" data-g="good">Zordu</button><button class="btn ok" data-act="grade" data-g="easy">Bildim</button></div>`
    : `<p class="muted">Önce okumayı dene, sonra Rusça sesi dinle.</p><button class="btn full" data-act="show">Cevabı göster</button>`;
  return `<div class="row" style="justify-content:space-between"><button class="chip" data-act="revend">‹ Çık</button><span class="muted">${r.i + 1} / ${r.q.length}</span></div>
  <div class="progress"><div style="width:${(r.i / r.q.length) * 100}%"></div></div>
  <div class="card flash"><span class="muted">${esc(it.cat)}</span><span class="ru">${stress(it.ru)}</span>
  <div style="margin-bottom:12px"><button class="play" data-act="say" data-say="${esc(plain(it.ru))}">▶</button></div>${back}</div>`;
}
function grade(g) {
  const r = st.rev, it = r.q[r.i], t = today();
  const s = srs[it.id] || { b: 0, d: t, n: 0 };
  if (!srs[it.id]) { const d = store.get('daily', { day: t, n: 0 }); if (d.day !== t) { d.day = t; d.n = 0; } d.n++; store.set('daily', d); }
  s.n++;
  if (g === 'again') { s.b = 1; s.d = t; r.q.push(it); }
  else { s.b = Math.min(6, Math.max(1, s.b) + (g === 'easy' ? 2 : 1)); s.d = t + INT[s.b]; }
  srs[it.id] = s; saveSrs();
  r.done++; r.i++; r.show = false;
}

/* ---------- harf kartı ---------- */
function letterSheet(i) {
  const a = ALPHA[i];
  sheet(`<div class="bigletter">${a[0]} ${a[1]}</div>
  <div style="text-align:center"><span class="lat">Latin: ${esc(a[2])}</span> · <span class="tr">Türkçe ses: <b>${esc(a[3])}</b></span></div>
  <div class="card"><p>${esc(a[4])}</p></div>
  <div class="card"><div class="row" style="justify-content:space-between"><div><span class="ru">${stress(a[5])}</span><div class="tr">${trFmt(esc(a[6]))}</div><div class="mn">${esc(a[7])}</div></div><button class="play" data-act="say" data-say="${esc(plain(a[5]))}">▶</button></div></div>
  <div class="row"><button class="btn sec" data-act="letternav" data-d="-1">‹ Önceki</button><button class="btn sec" data-act="letternav" data-d="1" data-i="${i}">Sonraki ›</button><button class="btn" data-act="close" style="margin-left:auto">Kapat</button></div>`);
  $('#sheetBox').dataset.i = i;
}

/* ---------- ayarlar ---------- */
function settingsSheet() {
  const vs = ruVoices();
  const vopts = vs.length ? vs.map(v => `<option value="${esc(v.voiceURI)}"${(pickVoice() && pickVoice().voiceURI === v.voiceURI) ? ' selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('') : '<option>Rusça ses bulunamadı</option>';
  sheet(`<h2>Ayarlar</h2>
  <div class="card"><b>Rusça ses</b><select id="selVoice">${vopts}</select>
  <label class="sw" style="margin-top:6px"><span>Okuma hızı</span><span id="rateV">${S.rate.toFixed(2)}</span></label>
  <input type="range" id="rate" min="0.5" max="1.1" step="0.05" value="${S.rate}">
  <div class="row" style="margin-top:8px"><button class="btn sec" data-act="say" data-say="Привет! Как дела?">▶ Dene</button>${vs.length ? '' : '<button class="btn sec" data-act="voicehelp">Ses nasıl indirilir?</button>'}</div></div>
  <div class="card"><b>Günlük yeni kayıt sayısı</b><select id="newPer">${[4, 8, 12, 20, 30].map(n => `<option${S.newPerDay === n ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
  <div class="card"><b>Güncelleme</b><p class="muted">İnternet varken uygulama yeni içeriği kendisi indirir; bir sonraki açılışta yeni sürüm kullanılır.</p><button class="btn sec" data-act="update">Şimdi denetle ve yenile</button></div>
  <div class="card"><b>İlerleme</b><p class="muted">Tekrar kartlarındaki ilerlemeyi sıfırlar.</p><button class="btn bad" data-act="reset">İlerlemeyi sıfırla</button></div>
  <button class="btn full" data-act="close">Kapat</button>`);
  const rate = $('#rate'); rate.oninput = () => { S.rate = +rate.value; $('#rateV').textContent = S.rate.toFixed(2); saveS(); };
  const sv = $('#selVoice'); if (vs.length) sv.onchange = () => { S.voice = sv.value; saveS(); };
  $('#newPer').onchange = e => { S.newPerDay = +e.target.value; saveS(); };
}

/* ---------- diyalog oynatma ---------- */
let dQueue = null;
function dialogStop() { dQueue = null; }
function dialogPlay(i) {
  const lines = DIA[i].lines.map(l => l[1]);
  dQueue = lines.slice();
  const next = () => { if (!dQueue || !dQueue.length) { dQueue = null; return; } const t = dQueue.shift(); speak(t, () => setTimeout(() => dQueue && next(), 450)); };
  next();
}

/* ---------- ana çizim ---------- */
const view = $('#view');
function render() {
  let h;
  if (st.rev) h = viewReview();
  else if (st.quiz) h = viewQuiz();
  else if (st.tab === 'home') h = viewHome();
  else if (st.tab === 'alpha') h = viewAlpha();
  else if (st.tab === 'words') h = viewWords();
  else if (st.tab === 'phrases') h = viewPhrases();
  else if (st.tab === 'grammar') h = viewGrammar();
  else h = viewPractice();
  view.innerHTML = h;
  // ham HTML içindeki .ru / .tr parçalarını biçimlendir
  $$('.ru', view).forEach(el => { if (el.textContent.indexOf('+') >= 0) el.textContent = stress(el.textContent); });
  $$('.tr', view).forEach(el => { if (!el.children.length && el.textContent.indexOf('[') >= 0) el.innerHTML = trFmt(esc(el.textContent)); });
  $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === st.tab && !st.rev && !st.quiz));
  if (q_autosay()) { const c = st.quiz.qs[st.quiz.i]; setTimeout(() => speak(c.autosay), 250); }
}
function q_autosay() { const q = st.quiz; if (!q || q.done || q.picked !== null) return false; const c = q.qs[q.i]; if (c.autosay && !c._said) { c._said = true; return true; } return false; }

function go(tab) { st.tab = tab; st.quiz = null; st.rev = null; st.lesson = null; store.set('tab', tab); render(); view.scrollTop = 0; }

/* ---------- olaylar ---------- */
document.addEventListener('click', e => {
  const tabBtn = e.target.closest('#tabs button');
  if (tabBtn) { go(tabBtn.dataset.tab); return; }
  if (e.target.closest('#btnSettings')) { settingsSheet(); return; }
  let el = e.target.closest('[data-act]');
  if (!el) {
    const ru = e.target.closest('.gram .ru, .card .ru, .letter .ru');
    if (ru && !ru.closest('button')) speak(ru.textContent);
    return;
  }
  const act = el.dataset.act, d = el.dataset;
  switch (act) {
    case 'say': speak(d.say); e.stopPropagation(); break;
    case 'close': closeSheet(); break;
    case 'voicehelp': voiceHelp(); break;
    case 'reveal': el.classList.toggle('reveal'); break;
    case 'hide': S[d.k] = !S[d.k]; saveS(); render(); break;
    case 'wcat': st.wcat = d.id; render(); view.scrollTop = 0; break;
    case 'pcat': st.pcat = d.id; render(); break;
    case 'lesson': st.lesson = d.id; render(); view.scrollTop = 0; break;
    case 'glist': st.lesson = null; render(); break;
    case 'letter': letterSheet(+d.i); break;
    case 'letternav': { const cur = +$('#sheetBox').dataset.i; letterSheet((cur + +d.d + ALPHA.length) % ALPHA.length); break; }
    case 'dplay': dialogPlay(+d.i); break;
    case 'dstop': dialogStop(); synth && synth.cancel(); break;
    case 'quizstart': st.quiz = makeQuiz(d.m); st.tab = 'practice'; render(); view.scrollTop = 0; break;
    case 'quizend': st.quiz = null; synth && synth.cancel(); render(); break;
    case 'pick': { const q = st.quiz; if (q.picked === null) { q.picked = +d.i; if (q.qs[q.i].opts[q.picked].ok) q.score++; render(); } break; }
    case 'next': { const q = st.quiz; q.i++; q.picked = null; if (q.i >= q.qs.length) q.done = true; render(); view.scrollTop = 0; break; }
    case 'review': st.rev = { q: buildQueue(), i: 0, show: false, done: 0 }; render(); break;
    case 'show': st.rev.show = true; render(); break;
    case 'grade': grade(d.g); render(); break;
    case 'revend': st.rev = null; synth && synth.cancel(); render(); break;
    case 'reset': if (confirm('Tekrar ilerlemen silinsin mi?')) { srs = {}; saveSrs(); store.set('daily', { day: today(), n: 0 }); closeSheet(); render(); toast('İlerleme sıfırlandı'); } break;
    case 'update':
      if (navigator.serviceWorker) {
        navigator.serviceWorker.getRegistration().then(r => { if (r) r.update(); toast('Denetleniyor… yeniden yükleniyor'); setTimeout(() => location.reload(), 1200); });
      } else { location.reload(); }
      break;
  }
});

/* ---------- başlat ---------- */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
render();
})();
