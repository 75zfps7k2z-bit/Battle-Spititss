{
// ================= utilità =================
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const HUMAN = 0;
const COLS = Object.keys(COLORS);
const PAIRS = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) PAIRS.push([COLS[i], COLS[j]]);
const FAMN = { red: 'Draghi', purple: 'Spettri', green: 'Bestie', white: 'Macchine', yellow: 'Angeli', blue: 'Abissi' };
const DIFF_IT = new Proxy({ easy: 'Facile', normal: 'Normale', hard: 'Difficile', expert: 'Esperto' }, { get: (o, k) => o[k] || (String(k).startsWith('casual') ? 'Media' : k) });
const ALL_IDS = Object.keys(CARDS);
const RANK = { C: 0, R: 1, X: 2, K: 3 };
const PACKS = {
  N: { name: 'Bustina', price: 150, desc: '3 comuni, 1 comune o rara (35% rara), ultima: chiave 4%, X-Rara 8%, altrimenti rara' },
  S: { name: 'Pacchetto Argento', price: 300, desc: '3 comuni, 1 rara al 70%, ultima: chiave 6%, X-Rara 18%, altrimenti rara' },
  G: { name: 'Pacchetto Oro', price: 600, desc: '2 comuni, 2 rare, ultima: chiave 10%, X-Rara 35%, altrimenti rara' },
  L: { name: 'Pacchetto Leggendario', price: 1200, desc: '1 comune, 2 rare, 1 X-Rara garantita, ultima: chiave 20%, X-Rara 30%, altrimenti rara' },
};
const PRICE_NOTE = 1, COLOR_PACK_PRICE = 180;
// premi in pacchetti (v22.1): quando vinci un pacchetto scegli all'apertura se standard o di un colore
const STORY_PACKS = ch => ch.id <= 3 ? ['N', 'N'] : ch.id <= 6 ? ['N', 'S'] : ch.id <= 9 ? ['S', 'G'] : ch.id === 10 || ch.id === 15 || ch.id === 24 || ch.id === 30 ? ['G', 'L'] : ch.id >= 25 ? ['G', 'G'] : ch.id <= 12 ? ['S', 'G'] : ch.id <= 14 ? ['G', 'G'] : ['S', 'G'];
const TOUR_PACK = i => i >= 7 ? 'G' : i >= 4 ? 'S' : 'N', REPLAY_EVERY = 3;
const DROP_NOTE = 'Storia, primo completamento: capitoli 1–3 due Bustine · 4–6 Bustina e Argento · 7–9 Argento e Oro · 10 Oro e Leggendario · Atto II: 11–12 Argento e Oro, 13–14 due Ori, 15 Oro e Leggendario · Racconti di Vael (16–24): Argento e Oro, l\'ultimo Oro e Leggendario (capitoli 5, 10, 15 e 24: in più una Bustina speciale con X-Rara). Rivincite: una Bustina ogni 3 vittorie. Torneo delle Sei Terre: tappe 1–4 Bustina, 5–7 Argento, finale Oro. Coppa (16 sfidanti): campione Leggendario, finale Oro, semifinali Argento, quarti Bustina; con 8 sfidanti si parte dall\'Oro. Torre: un pacchetto a ogni nuovo piano superato (più uno del colore del boss). Sfide dei personaggi: Bustina o Argento del suo colore. Missioni settimanali: cristalli o Bustine, tutte e 5 un Pacchetto Oro. Sfida del giorno: Bustina. Draft: 2 vittorie Bustina, 3 vittorie Argento. Enigmi: Bustina ogni 3 risolti.';
const PRICE = { pack: 150, C: 30, R: 120, X: 600, K: 1200 }, SELL = { C: 10, R: 40, X: 200, K: 400, Z: 800 },
  maxCopies = id => CARDS[id] && CARDS[id].rarity === 'Z' ? 1 : 3, PITY = 7, WIN = { easy: 40, normal: 70, hard: 100, expert: 140 };
const GLOSS = {
  'Macina': 'Manda nel Cimitero le prime carte del mazzo avversario: se resta senza carte da pescare, perde.',
  'fino a fine turno': "L'effetto dura fino alla fine del turno in corso.",
  'Ripristina': 'Lo spirito torna pronto (non esaurito): può attaccare o bloccare di nuovo.',
  'Esaurisci': 'Lo spirito viene girato: non può attaccare né bloccare finché non si ripristina.',
  'Branco': 'Lo spirito riceve i BP indicati per ogni altro tuo spirito della stessa famiglia in campo, fino al massimo scritto.',
  'Famiglia': 'Finché lo spirito è in campo, gli altri tuoi spiriti della famiglia indicata ricevono BP in più.',
  'Richiamo': 'La carta costa meno se quando la giochi hai in campo uno spirito della famiglia indicata.',
  'Con un altro': "L'effetto si attiva solo se hai in campo un altro spirito della famiglia indicata.",
  'Scontro': "Quando lo spirito attacca, l'avversario deve bloccarlo se ha uno spirito pronto.",
  'Assalto': "Quando lo spirito attacca, se hai almeno 1 core libero in Riserva lo paghi e lo spirito si ripristina: potrà attaccare ancora o bloccare. Una volta per turno.",
  'Evocazione Lampo': "Lo spirito si può evocare nella fase Flash. Quando l'avversario attacca, prima di scegliere il blocco, puoi evocarlo pagando costo e core dalla Riserva e bloccare subito con lui.",
  'Doppio colpo': "Se l'attacco non viene bloccato, l'avversario perde 1 vita in più. Un attacco toglie al massimo 2 vite.",
  'Riduzione': 'Finché il Nexus è in campo (al livello indicato), le carte indicate ti costano meno. Due copie dello stesso Nexus non si sommano.',
  'Quando perdi vite': "L'effetto si attiva subito dopo che un attacco avversario non bloccato ti ha tolto vite.",
  'Brave': "Un Brave si può evocare da solo come spirito oppure unire a un tuo spirito (con costo almeno quello indicato): lo spirito riceve i suoi BP e le sue abilità. Un Brave già in campo si può unire più tardi, gratis: i suoi core tornano nella Riserva. Uno spirito con Brave può separarlo nella fase principale: il Brave torna in campo come spirito, con i core minimi presi dalla Riserva (resta esaurito se lo spirito aveva già attaccato).",
  'Barriera': "Finché dura (al massimo fino all'inizio del turno successivo), un attacco non bloccato non ti toglie vite.",
  'Cimitero': 'Le carte distrutte, usate o scartate finiscono nel Cimitero. Alcune magie riprendono uno spirito dal Cimitero in mano o lo evocano di nuovo.',
  'Doppio simbolo': "Lo spirito ha 2 simboli: se non viene bloccato toglie 2 vite e riduce di 2 il costo delle carte del suo colore. Il Brave unito non aggiunge vite tolte.",
  'Armatura': 'Gli effetti avversari dei colori indicati non possono sceglierlo come bersaglio.',
  'Bonus': 'Finché la carta è in campo (al livello indicato), i tuoi spiriti di quel colore ricevono BP extra.',
  'Cambio': 'In battaglia rimanda in mano il tuo spirito e mette al suo posto uno spirito dalla mano, che prende i suoi core.',
  'Flash': "Si può usare nella finestra Flash durante una battaglia (dopo la scelta del blocco), oltre che nella fase principale.",
  'Soul Core': "Il core azzurro: alcuni effetti funzionano solo se si trova sullo spirito.",
  'LV': 'Il livello dipende dai core sullo spirito: con più core sale di livello, aumenta i BP e attiva gli effetti [LV2], [LV3].',
  'Vuoto': 'La scorta di core fuori dal gioco: «metti 1 core dal Vuoto» significa ricevere un core nuovo.',
};
let SPEED = 1;
const ms = n => n / SPEED;

// ================= salvataggio =================
const SAVE_KEY = 'arena-spiriti-v1', GAME_VERSION = '25.0';
const blankSave = () => ({ stats: { wins: 0, perfect: 0, hardWins: 0, destroyed: 0, braves: 0, changes: 0, lives: 0, colors: [], goals: [], daily: '' }, story: { started: false, color: null, done: [], coll: {}, decks: [], active: 0, packs: [], crystals: 0 }, tour: { stage: 0, wins: 0 }, free: { decks: [] }, beaten: [], speed: 1, cup: null, cupHist: [] });
let save = blankSave(), dbDoc = null;
// agganci per js/extra.js (livello, statistiche per carta, riassunto del turno…)
const HOOK = { game: [], turn: [], stats: [], home: [], start: [] };
function loadLocal() { try { const t = localStorage.getItem(SAVE_KEY); if (t) return JSON.parse(t); } catch (e) {} return null; }
let saveTimer = null;
function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    const json = JSON.stringify(save);
    try { localStorage.setItem(SAVE_KEY, json); } catch (e) {}
    if (dbDoc) { try { await dbDoc.set({ json, at: Date.now() }); } catch (e) {} }
  }, 300);
}
function mergeSave(s) {
  const b = blankSave(); const m = Object.assign(b, s, { story: Object.assign(b.story, s.story || {}), tour: Object.assign(b.tour, s.tour || {}), free: Object.assign(b.free, s.free || {}) });
  // pulizia: elimina carte inesistenti e mazzi malformati
  const clean = list => (Array.isArray(list) ? list : []).filter(d => d && Array.isArray(d.ids)).map(d => ({ name: String(d.name || 'Mazzo'), ids: d.ids.filter(id => CARDS[id]), ...(typeof d.wr === 'number' && d.wrKey ? { wr: d.wr, wrKey: String(d.wrKey) } : {}) }));
  m.story.decks = clean(m.story.decks); m.free.decks = clean(m.free.decks);
  if (!m.story.coll || typeof m.story.coll !== 'object') m.story.coll = {};
  for (const id of Object.keys(m.story.coll)) if (!CARDS[id]) delete m.story.coll[id];
  if (!Array.isArray(m.story.packs)) m.story.packs = [];
  if (!(m.story.active >= 0 && m.story.active < m.story.decks.length)) m.story.active = 0;
  if (!Array.isArray(m.beaten)) m.beaten = [];
  if (!Array.isArray(m.cupHist)) m.cupHist = [];
  m.stats = Object.assign(blankSave().stats, s.stats || {}); if (!Array.isArray(m.stats.colors)) m.stats.colors = []; if (!Array.isArray(m.stats.goals)) m.stats.goals = [];
  return m;
}
{ const l = loadLocal(); if (l) save = mergeSave(l); }
(async () => { // salvataggio sul tuo account, se disponibile
  try {
    return; // versione web: salvataggio solo sul dispositivo
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    dbDoc = db.doc(`data/users/${id}/save`);
    const snap = await Promise.race([dbDoc.get(), sleep(10000).then(() => null)]);
    const data = snap && (typeof snap.data === 'function' ? snap.data() : snap);
    if (data && data.json) { const remote = mergeSave(JSON.parse(data.json)); if (JSON.stringify(remote).length >= 10) { save = remote; refreshCurrent(); } }
    else persist();
    $('saveState').textContent = 'Salvataggio: sul tuo account';
  } catch (e) { dbDoc = null; }
})();

// ================= navigazione =================
let current = 'home';
// ===== Formato Classica (5 vite, come la serie): sfida libera, coppa, torre, sfide dei personaggi =====
const FMT_MODES = ['free', 'cup', 'tower', 'challenge'], FMT_SCREENS = ['free', 'cup', 'tower', 'chal'];
const isClassic = () => save.format === 'classic';
function classicRules(r = {}, mode) {
  const s = x => Math.max(1, Math.round(x * 5 / 8)), out = { ...r, life: mode === 'free' ? 5 : r.life ? s(r.life) : 5 };
  for (const k of ['me', 'foe']) if (r[k] && r[k].life) out[k] = { ...r[k], life: s(r[k].life) };
  return out;
}
// mazzi dell'IA in Classica: al posto delle 6 carte più deboli del colore principale entrano le carte del set Lampo
function classicize(deck) {
  const cnt = {}; deck.forEach(id => { const c = CARDS[id].color; cnt[c] = (cnt[c] || 0) + 1; });
  const main = Object.entries(cnt).sort((x, y) => y[1] - x[1])[0][0], p = main[0], add = [p + '75', p + '75', p + '76', p + '76', p + '77', p + '77'].filter(id => CARDS[id]);
  if (deck.some(id => /^[a-z]7[5-7]$/.test(id))) return deck;
  const out = [...deck], weak = out.map((id, i) => ({ id, i, r: CARD_RATING[id] || .5 })).filter(x => CARDS[x.id].color === main && !['K', 'X'].includes(CARDS[x.id].rarity)).sort((x, y) => x.r - y.r).slice(0, add.length);
  weak.sort((x, y) => y.i - x.i).forEach(x => out.splice(x.i, 1));
  return [...out, ...add.slice(0, weak.length)];
}
function paintFmt() {
  for (const sid of FMT_SCREENS) { const sc = $(sid); if (!sc) continue; let el = sc.querySelector('.fmtbar');
    if (!el) { el = document.createElement('div'); el.className = 'fmtbar'; sc.querySelector('.bar').after(el); }
    el.innerHTML = `<span class="fl">Formato</span><button data-fmt="std" class="${isClassic() ? '' : 'on'}">Standard · 8 vite</button><button data-fmt="classic" class="${isClassic() ? 'on' : ''}">Classica · 5 vite</button><span class="mute fi">${isClassic() ? 'Regole della serie: 5 vite, 3 core + Soul Core, 4 carte. Ogni blocco conta; l\'IA usa le carte del set Lampo.' : '8 vite, 4 core, 4 carte (come la storia).'}</span>`; }
  for (const [k, v] of [['fLife', '5'], ['fRes', '4'], ['fHand', '4']]) if ($(k)) { $(k).disabled = isClassic(); if (isClassic()) $(k).value = v; }
}
function show(id, opts = {}) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id));
  current = id; window.scrollTo(0, 0);
  if (FMT_SCREENS.includes(id)) setTimeout(paintFmt);
  if (window.EXTRA_SCREENS && EXTRA_SCREENS[id]) setTimeout(() => EXTRA_SCREENS[id]());
  const init = { shop: () => renderShop(), home: () => { renderHome(); renderAbiLegend(); }, stats: renderStats, miss: renderMissions, chal: renderChal, tower: renderTower, puz: renderPuz, daily: renderDaily, draft: renderDraft, story: renderStory, tour: renderTour, cup: renderCup, free: renderFree, coll: renderColl, decks: () => renderDecks(opts.tab) }[id];
  if (init) init();
  if (id !== 'game' && id !== 'pack' && (rewardQ.cr || rewardQ.packs.length)) setTimeout(function wait() { if (document.querySelector('#modal.on, .fxov')) return setTimeout(wait, 300); showRewards(); }, 120);
}
function refreshCurrent() { if (window.EXTRA_SCREENS && EXTRA_SCREENS[current]) { show(current); return; } if (['home', 'story', 'tour', 'cup', 'stats', 'puz', 'daily', 'draft', 'miss', 'chal', 'tower', 'free', 'coll', 'decks', 'shop'].includes(current)) show(current); }
document.addEventListener('click', e => { const fb = e.target.closest('[data-fmt]'); if (fb) { save.format = fb.dataset.fmt; persist(); refreshCurrent(); paintFmt(); return; } });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go]'); if (b) show(b.dataset.go, { tab: b.dataset.tab });
});
$('speed').onchange = () => { SPEED = +$('speed').value; save.speed = SPEED; persist(); };
$('actfx').onchange = () => { save.actFx = +$('actfx').value; persist(); actBtnTxt(); };
const ACT_LBL = { 1: 'Azioni: normali', 1.7: 'Azioni: lente', 0: 'Azioni: spente' };
function actBtnTxt() { const b = $('actBtn'); if (b) b.textContent = ACT_LBL[actK()] || ACT_LBL[1]; }
$('actBtn').onclick = () => { const k = actK(); save.actFx = k === 1 ? 1.7 : k === 1.7 ? 0 : 1; persist(); actBtnTxt(); $('actfx').value = String(save.actFx); };
window.onArtReady = () => { if (current === 'game') scheduleRender(); else if (['coll', 'shop', 'editor'].includes(current)) { if (current === 'coll') drawColl(); else if (current === 'shop') renderShop(); else drawEditor(); } };


// ================= modale =================
// clic (o tocco) fuori dalla finestra = pulsante Chiudi/Annulla, se la finestra ne ha uno
{ let downOut = false;
  $('modal').addEventListener('pointerdown', e => { downOut = e.target === $('modal'); });
  $('modal').addEventListener('click', e => { if (e.target !== $('modal') || !downOut) return; downOut = false; const b = $('box').querySelector('#mNo'); if (b && !b.disabled) b.click(); });
}
function modal(html, setup) {
  return new Promise(res => {
    $('box').innerHTML = html; $('modal').classList.add('on');
    const close = v => { $('modal').classList.remove('on'); $('box').innerHTML = ''; $('box').onclick = null; res(v); };
    setup($('box'), close);
  });
}
const confirmBox = (text, yes = 'Conferma') => modal(`<h2>${esc(text)}</h2><div class="row"><button class="main" id="mYes">${yes}</button><button id="mNo">Annulla</button></div>`,
  (b, close) => { $('mYes').onclick = () => close(true); $('mNo').onclick = () => close(false); $('mYes').focus(); });
const zoom = def => modal(`<div class="row" style="justify-content:center;align-items:flex-start">${fullCard(def, { big: true })}${glossFor(def) ? `<div class="pinfo" style="max-width:340px">${glossFor(def)}</div>` : ''}</div><div class="row" style="justify-content:center;margin-top:12px"><button id="mNo">Chiudi</button></div>`,
  (b, close) => { $('mNo').onclick = () => close(); b.onclick = e => { if (e.target === b) close(); }; $('mNo').focus(); });

const hasActA = (d, act) => (d.effects || []).some(e => e.actions.some(x => x.do === act));
// ================= carte =================
// gemme dei simboli: ogni colore ha una pietra con forma propria (rubino, ametista, smeraldo, diamante, topazio, zaffiro)
const GEM = {
  red: (c, l) => `<path d="M10 1.5 L17.5 6 V14 L10 18.5 L2.5 14 V6Z" fill="${c}"/><path d="M10 1.5 L17.5 6 L10 9 L2.5 6Z" fill="${l}" opacity=".75"/>`,
  purple: (c, l) => `<path d="M10 1 L18.5 10 L10 19 L1.5 10Z" fill="${c}"/><path d="M10 1 L18.5 10 L10 10Z" fill="${l}" opacity=".7"/>`,
  green: (c, l) => `<path d="M6 2 H14 L18 6 V14 L14 18 H6 L2 14 V6Z" fill="${c}"/><path d="M6.5 5.5 H13.5 V14.5 H6.5Z" fill="${l}" opacity=".45"/>`,
  white: (c, l) => `<path d="M2 7.5 L6 2.5 H14 L18 7.5 L10 18.5Z" fill="${c}"/><path d="M2 7.5 H18 M6 2.5 L8 7.5 L10 18.5 L12 7.5 L14 2.5" stroke="#7a8aa8" stroke-width="1" fill="none"/>`,
  yellow: (c, l) => `<circle cx="10" cy="10" r="8.2" fill="${c}"/><path d="M10 1.8 L12.4 7.6 L18.2 10 L12.4 12.4 L10 18.2 L7.6 12.4 L1.8 10 L7.6 7.6Z" fill="${l}" opacity=".6"/>`,
  blue: (c, l) => `<path d="M10 1.5 Q17 10 15.5 13.5 A6 6 0 0 1 4.5 13.5 Q3 10 10 1.5Z" fill="${c}"/><ellipse cx="8" cy="12" rx="2.2" ry="3" fill="${l}" opacity=".7"/>`,
};
const GEM_COL = { red: ['#e0263c', '#ffb0b8'], purple: ['#8a3ae0', '#e0b8ff'], green: ['#1fa856', '#b8ffd2'], white: ['#f2f6ff', '#ffffff'], yellow: ['#f2b81e', '#fff3b0'], blue: ['#1e6ae0', '#b8dcff'] };
let HG_N = 0;
function gemsHTML(def, small) {
  const list = []; for (const [c, n] of Object.entries(def.symbols || {})) for (let i = 0; i < n; i++) list.push(c);
  // le magie non hanno simboli: mostrano comunque la gemma del loro colore, solo come segno
  const noSym = !list.length; if (noSym) list.push(...colorsOf(def));
  if (!list.length) return '';
  const t = noSym ? `Colore ${colorsOf(def).map(c => COLORS[c].it).join(' / ')} (le magie non hanno simboli)` : Object.entries(def.symbols).map(([c, n]) => `${n} simbol${n === 1 ? 'o' : 'i'} ${COLORS[c].it}`).join(', ');
  if (def.hybridGem && !noSym) { const [c1, c2] = def.hybridGem, u = 'hg' + (++HG_N);
    return `<span class="gems${small ? ' sm' : ''}" title="1 simbolo ${COLORS[c1].it}/${COLORS[c2].it}: conta per entrambi i colori nelle riduzioni"><svg viewBox="0 0 20 20" aria-hidden="true"><defs><clipPath id="${u}a"><rect x="0" y="0" width="10" height="20"/></clipPath><clipPath id="${u}b"><rect x="10" y="0" width="10" height="20"/></clipPath></defs><g stroke="#0008" stroke-width=".8"><g clip-path="url(#${u}a)">${GEM[c1](...GEM_COL[c1])}</g><g clip-path="url(#${u}b)">${GEM[c2](...GEM_COL[c2])}</g></g><path d="M10 1 V19" stroke="#0009" stroke-width="1"/><circle cx="7" cy="6" r="1.4" fill="#fff" opacity=".9"/></svg></span>`; }
  return `<span class="gems${small ? ' sm' : ''}" title="${t}">${list.map(c => `<svg viewBox="0 0 20 20" aria-hidden="true"><g stroke="#0008" stroke-width=".8">${GEM[c](...GEM_COL[c])}</g><circle cx="7" cy="6" r="1.4" fill="#fff" opacity=".9"/></svg>`).join('')}</span>`;
}
// simbolo lampo per le carte con effetto Flash (si possono usare durante le battaglie)
const isFlashDef = d => (d.effects || []).some(e => e.trigger === 'flash');
const FLASH_SVG = '<svg viewBox="0 0 24 24"><path d="M14 2L4 14h7l-2 8 11-13h-7z" fill="currentColor"/></svg>';
const flashMark = (d, small) => isFlashDef(d) ? `<span class="flashmk${small ? ' sm' : ''}" title="Flash: si può usare durante le battaglie">${FLASH_SVG}</span>` : '';
// testi della carta divisi per livello: ogni effetto va nella riga del livello da cui si attiva (senza livello = LV1)
function levelTexts(def) {
  const n = def.levels ? def.levels.length : 0, rows = Array.from({ length: n }, () => []), plain = [];
  for (const t of cardTexts(def)) {
    const m = t.match(/^\[LV(\d)\] (.*)$/);
    if (!n) plain.push(t); else rows[Math.min(n, m ? +m[1] : 1) - 1].push(m ? m[2] : t);
  }
  return { rows, plain };
}
// carta grande: costo, nome e rune · illustrazione · tipo e famiglia (lampo se Flash) · una riga per livello con BP, core ed effetti
function fullCard(def, o = {}) {
  const col = COLORS[def.color].hex, cols = colorsOf(def), col2 = cols[1] ? COLORS[cols[1]].hex : col;
  const red = Object.entries(def.reduction || {}).map(([k, n]) => `${n}×${COLORS[k].it}`).join(' ');
  const cnt = o.count != null ? `<span class="cnt ${o.count ? '' : 'zero'}">×${o.count}</span>` : '';
  const { rows, plain } = levelTexts(def);
  const ptxt = t => esc(t).replace(/^((?:\[[^\]]+\] ?)+)/, m => `<b>${m.trim()}</b> `);
  const body = def.levels
    ? `<div class="lvrows">${def.levels.map((l, i) => `<div class="lvr ${o.lv === i + 1 ? 'on' : ''}"><div class="lvl"><b>LV${i + 1}</b>${l.bp != null ? `<span>${fmtBP(l.bp)}</span>` : ''}<i>${l.core}◆</i></div><div class="lvt">${rows[i].map(t => `<p>${ptxt(t)}</p>`).join('') || '<p class="none">—</p>'}</div></div>`).join('')}</div>`
    : `<div class="mgt">${plain.map(t => `<p>${ptxt(t)}</p>`).join('') || '<p class="none">Nessun effetto.</p>'}</div>`;
  return `<div class="fc v2 r${def.rarity} ${window.isGold && isGold(def.id) ? 'gold' : ''} ${def.rarity === 'X' ? 'X' : ''} ${def.rarity === 'K' ? 'K' : ''} ${def.rarity === 'Z' ? 'Z' : ''} ${o.dim ? 'dim' : ''} ${cols[1] ? 'bi' : ''}" style="--c:${col};--c2:${col2}${o.big ? ';width:300px' : ''}" data-cid="${def.id}" ${o.attrs || ''}>${cnt}
    <div class="top"><div class="cost">${def.cost}</div><div class="nm">${esc(def.name)}</div>${gemsHTML(def)}</div>
    <div class="art">${cardArt(def)}</div>
    <div class="ty"><span class="tyl">${TYPE_IT[def.type]}${def.family && def.type !== 'nexus' ? ' · ' + esc(def.family) : ''}</span><span class="tyr">${red ? `<small title="Riduzione del costo">↓${red}</small>` : ''}${flashMark(def)}<span class="rar r${def.rarity}" title="${RARITY_IT[def.rarity]}${def.sign ? ' · ' + def.sign : ''}">${def.rarity === 'K' ? '★' : def.rarity === 'Z' ? def.glyph : def.rarity}</span></span></div>
    ${def.owner ? `<div class="own">Carta chiave di ${esc(CHARS[def.owner].name)}</div>` : ''}${def.rarity === 'Z' ? `<div class="own zod">${def.glyph} Zodiaco · ${def.sign} · 1 copia per mazzo</div>` : ''}
    ${body}${def.rarity !== 'C' ? '<div class="holo"></div>' : ''}</div>`;
}
document.addEventListener('pointermove', e => {
  const el = e.target.closest && e.target.closest('.fc.rR, .fc.rX, .fc.rK, .fc.rZ'); if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
  el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
});
// glossario delle parole che compaiono nella carta
function glossFor(def) {
  const t = cardTexts(def).join(' ') + ' ' + TYPE_IT[def.type];
  const keys = Object.keys(GLOSS).filter(k => t.includes(k === 'Bonus' ? '[Bonus' : k === 'Armatura' ? '[Armatura' : k === 'Soul Core' ? 'Soul Core' : k === 'LV' ? '[LV' : k));
  if (def.type === 'brave' && !keys.includes('Brave')) keys.push('Brave');
  return keys.map(k => `<p><b>${k}</b>: ${GLOSS[k]}</p>`).join('');
}
function braveInfo(c) {
  const b = c.brave.def.brave, kws = (b.kw || []).map(k => k.k === 'armor' ? 'Armatura ' + k.colors.map(x => COLORS[x].it).join('/') : k.k === 'clash' ? 'Scontro' : 'Doppio colpo');
  return `<div class="bthumb" data-cid="${c.brave.def.id}">${cardArt(c.brave.def)}</div><p><b>Brave unito: ${esc(c.brave.def.name)}</b> · +${fmtBP(b.bp)} BP${kws.length ? ' · ' + kws.join(', ') : ''}</p>${(b.effects || []).length ? `<ul class="effl">${b.effects.map(e => `<li class="on">✓ ${esc(effectText(e))}</li>`).join('')}</ul>` : ''}`;
}
// stato, BP, effetti attivi di una carta in campo
function infoHTML(def, c) {
  let h = '';
  if (c && G) {
    const owner = G.players.find(p => p.field.includes(c));
    if (owner) {
      const lv = G.level(c), L = def.levels || [], soulHere = owner.soul === c;
      const next = L[lv] ? `${L[lv].core - c.cores} core per il LV${lv + 1}` : 'livello massimo';
      h += `<p><b>Stato</b>: LV${lv} · ${c.cores} core${soulHere ? ' (con Soul Core)' : ''} · ${next} · ${c.exhausted ? 'esaurito' : 'pronto'}</p>`;
      if (def.type !== 'nexus' && lv) {
        const base = L[lv - 1].bp, br = c.brave ? c.brave.def.brave.bp : 0, au = G.auraBP(c);
        const parts = [`base ${fmtBP(base)}`]; if (c.boost) parts.push(`${c.boost > 0 ? '+' : '−'}${fmtBP(Math.abs(c.boost))} effetti`); if (br) parts.push(`+${fmtBP(br)} Brave`); if (au) parts.push(`+${fmtBP(au)} bonus colore`);
        h += `<p><b>BP ${fmtBP(G.bp(c))}</b> = ${parts.join(' ')}</p>`;
      }
      if (c.brave) h += braveInfo(c);
      const kws = G.kwList(c);
      if (kws.length) h += `<p><b>Parole chiave attive</b>: ${kws.map(k => k.k === 'armor' ? 'Armatura ' + k.colors.map(x => COLORS[x].it).join('/') : k.k === 'clash' ? 'Scontro' : 'Doppio colpo').join(', ')}</p>`;
      const effs = [...(def.effects || []).map(e => [e, def]), ...(c.brave ? (c.brave.def.brave.effects || []).map(e => [e, c.brave.def]) : [])];
      if (effs.length) h += `<p><b>Effetti</b>:</p><ul class="effl">${effs.map(([e]) => { const on = lv >= (e.level || 1) && (!e.soul || soulHere); return `<li class="${on ? 'on' : 'off'}">${on ? '✓' : '✗'} ${esc(effectText(e))}${on ? '' : e.soul && !soulHere ? ' <i>(serve il Soul Core)</i>' : ` <i>(serve LV${e.level})</i>`}</li>`; }).join('')}</ul>`;
    } else if (G.P(HUMAN).hand.includes(c)) {
      const cost = G.costFor(HUMAN, def); h += `<p><b>Costo ora</b>: ${cost}${cost < def.cost ? ` (ridotto di ${def.cost - cost} dai simboli in campo)` : ''}${def.levels && def.levels[0] ? ` + ${def.levels[0].core} core da mettere sopra` : ''}</p>`;
    }
  }
  const g = glossFor(def); if (g) h += `<div class="gloss">${g}</div>`;
  return h;
}
// con il dito l'anteprima si aggiorna al tocco (pointerdown) e non al passaggio: così su iPad i pulsanti rispondono al primo tocco
let lastPtr = 'mouse';
document.addEventListener('pointerdown', e => { lastPtr = e.pointerType || 'mouse'; if (lastPtr !== 'mouse') showPreview(e.target); }, true);
document.addEventListener('mouseover', e => { if (lastPtr === 'mouse') showPreview(e.target); });
// tenere premuto su una carta (circa mezzo secondo) apre la scheda completa; il tocco che segue viene ignorato
let lpTimer = null, lpFired = false, lpStart = null;
document.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse') return;
  const el = e.target.closest('[data-cid]'); if (!el || el.closest('#modal')) return;
  lpFired = false; lpStart = [e.clientX, e.clientY]; clearTimeout(lpTimer);
  lpTimer = setTimeout(() => { lpFired = true; openCardSheet(el); }, 480);
}, true);
document.addEventListener('pointermove', e => { if (lpStart && Math.hypot(e.clientX - lpStart[0], e.clientY - lpStart[1]) > 12) { clearTimeout(lpTimer); lpStart = null; } }, true);
['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, () => { clearTimeout(lpTimer); lpStart = null; }, true));
document.addEventListener('click', e => { if (lpFired) { lpFired = false; e.preventDefault(); e.stopPropagation(); } }, true);
document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('[data-cid]') && lastPtr !== 'mouse') e.preventDefault(); });
function openCardSheet(el) {
  const def = CARDS[el.dataset.cid]; if (!def) return;
  const inst = current === 'game' && el.dataset.uid && G ? findCard(el.dataset.uid) : null;
  if (current !== 'game') return zoom(def);
  const main = inst && inst.brave && (el.classList.contains('tuck') || el.classList.contains('brv')) ? inst.brave.def : def;
  // gli stessi pulsanti della carta (Evoca, Usa, Unisci, +◆…) anche nella scheda
  const origBtns = [...((el.closest('.mc') || el).querySelectorAll('.acts button, button.fuseic'))];
  const acts = origBtns.map((b, i) => `<button data-proxy="${i}" ${b.disabled ? 'disabled' : ''} ${b.classList.contains('primary') ? 'class="primary"' : ''}>${b.classList.contains('fuseic') ? 'Unisci' : b.innerHTML}</button>`).join('');
  modal(`<div class="infosheet">${fullCard(main, { big: true, lv: inst ? G.level(inst) : 0 })}<div class="pinfo">${main === def ? infoHTML(def, inst) : braveInfo(inst)}</div></div><div class="row" style="justify-content:center;margin-top:12px;flex-wrap:wrap">${acts}<button id="mNo">Chiudi</button></div>`,
    (box, close) => {
      $('mNo').onclick = () => close(); $('mNo').focus();
      // la plancia può essere ridisegnata mentre la scheda è aperta: si cerca il pulsante attuale con gli stessi attributi
      const sel = o => { const d = Object.entries(o.dataset); return d.length ? d.map(([k, v]) => `[data-${k.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}="${v}"]`).join('') : null; };
      box.querySelectorAll('[data-proxy]').forEach(b => b.onclick = () => {
        const o = origBtns[+b.dataset.proxy], s = o && sel(o); close();
        setTimeout(() => { const cur = (s && document.querySelector('#game ' + s)) || (o && o.isConnected ? o : null); if (cur && !cur.disabled) cur.click(); }, 30);
      });
    });
}
function showPreview(target) {
  const el = target && target.closest && target.closest('[data-cid]'); if (!el || current !== 'game' || el.closest('#preview') || el.closest('#modal')) return;
  const def = CARDS[el.dataset.cid]; if (!def) return;
  const inst = el.dataset.uid && G ? findCard(el.dataset.uid) : null;
  const onBrave = el.classList.contains('tuck') || el.classList.contains('brv');
  { const sd = $('preview').closest('.side'); if (sd) sd.scrollTop = 0; }
  if (onBrave && inst && inst.brave) { $('preview').innerHTML = fullCard(inst.brave.def) + `<div class="pinfo"><p><b>Unito a «${esc(inst.def.name)}»</b></p>${braveInfo(inst)}${glossFor(inst.brave.def) ? `<div class="gloss">${glossFor(inst.brave.def)}</div>` : ''}</div>`; return; }
  $('preview').innerHTML = fullCard(def, { lv: inst ? G.level(inst) : 0 }) + `<div class="pinfo">${infoHTML(def, inst)}</div>`;
  const sd = $('preview').closest('.side'); if (sd) sd.scrollTop = 0;
}

// ================= HOME =================
function renderHome() {
  SPEED = save.speed || 1; $('speed').value = String(SPEED); $('actfx').value = String(actK()); actBtnTxt(); initSortSelects();
  const st = save.story, done = st.done || [], next = CHAPTERS.find(c => !done.includes(c.id));
  // barra delle risorse
  $('resCr').querySelector('b').textContent = (st.crystals || 0).toLocaleString('it-IT');
  { const pp = prof(); $('resLv').querySelector('b').textContent = pp.lv; $('resLv').querySelector('u').style.width = Math.round(100 * pp.xp / XP_NEED(pp.lv)) + '%'; $('resLv').title = `Livello ${pp.lv} · ${pp.xp}/${XP_NEED(pp.lv)} punti esperienza · tocca per aprire il Profilo`; }
  $('resPk').querySelector('b').textContent = st.packs.length; $('resPk').classList.toggle('hot', st.packs.length > 0); $('resPk').disabled = !st.packs.length;
  $('resCol').querySelector('b').textContent = `${Object.keys(st.coll).filter(id => st.coll[id] > 0).length}/${Object.keys(CARDS).length}`;
  // riquadro della storia
  const keyOf = owner => Object.values(CARDS).find(d => d.rarity === 'K' && d.owner === owner);
  const art = keyOf(next ? next.foe : 'orrath') || keyOf('leo');
  $('storyArt').innerHTML = art ? cardArt(art) : '';
  if (!st.started) { $('storyKicker').textContent = 'Storia'; $('storyTitle').textContent = 'Le Cronache di Vael'; $('storySub').textContent = 'Scegli il tuo colore e parti per Vael: 30 capitoli: tre atti e i Racconti di Vael.'; $('storyBtn').textContent = 'Inizia la storia'; }
  else if (next) { $('storyKicker').textContent = `Storia · Capitolo ${next.id} di ${CHAPTERS.length}`; $('storyTitle').textContent = next.title; $('storySub').textContent = `${next.place} · contro ${CHARS[next.foe.replace(/\d$/, '')] ? CHARS[next.foe.replace(/\d$/, '')].name : ''} · ${DIFF_IT[next.diff]}`; $('storyBtn').textContent = 'Continua'; }
  else { $('storyKicker').textContent = 'Storia completata'; $('storyTitle').textContent = 'Le Cronache di Vael'; $('storySub').textContent = 'Hai finito tutti i capitoli: rigiocali o sfida il Torneo.'; $('storyBtn').textContent = 'Apri'; }
  $('storyBar').style.width = Math.round(100 * done.length / CHAPTERS.length) + '%';
  // stato delle modalità
  const t = (id, txt, hot) => { const el = $(id); if (!el) return; el.textContent = txt; el.closest('.mtile').classList.toggle('hot', !!hot); };
  t('tDaily', save.dailyDone === today() ? 'Premio di oggi già vinto' : 'Premio disponibile: 150 ◆ e una Bustina', save.dailyDone !== today() && st.started);
  t('tDraft', save.draft ? `Draft in corso: ${save.draft.stage === 'pick' ? `turno ${save.draft.turn + 1} di ${DRAFT_ROUNDS}` : save.draft.stage === 'build' ? 'costruisci il mazzo' : `incontro ${Math.min(3, save.draft.round + 1)} di 3`}` : save.draftFree !== today() ? 'Il draft di oggi è gratis' : `Prossimo draft: ${DRAFT_COST} ◆`, !!save.draft || (save.draftFree !== today() && st.started));
  { const dm = dayMissions(), nd = dm.list.filter(m => m.done).length; t('tMiss', `Oggi ${nd}/3 · settimana ${weekMissions().list.filter(m => m.done).length}/${weekMissions().list.length}`, nd < 3 && st.started); }
  t('tPuz', `Risolti ${(save.puz || []).length} su ${PUZZLES.length}`);
  t('tTour', st.started ? `Tappa ${Math.min(save.tour.stage + 1, TOURNAMENT.length)} di ${TOURNAMENT.length}` : 'Dopo aver iniziato la storia');
  t('tCup', save.cup ? 'Coppa in corso: riprendila' : `Coppe vinte: ${(save.cupHist || []).filter(h => h.res === 'Campione').length}`, !!save.cup);
  t('tDecks', `${st.decks.length} della storia · ${save.free.decks.length} liberi`);
  t('tShop', st.packs.length ? `${st.packs.length} pacchetti da aprire` : 'Bustine e carte singole', st.packs.length > 0);
  HOOK.home.forEach(f => { try { f(); } catch (e) { console.error(e); } });
}
$('resPk').onclick = () => { if (save.story.packs.length) openPacks('home'); };

// ================= COLLEZIONE / FILTRI =================
const ABIL = [
  ['swift', 'Evocazione Lampo', d => hasKwd(d, 'swift')], ['assault', 'Assalto', d => hasKwd(d, 'assault')], ['clash', 'Scontro', d => hasKwd(d, 'clash')], ['double', 'Doppio colpo', d => hasKwd(d, 'double')], ['armor', 'Armatura', d => hasKwd(d, 'armor')],
  ['aura', 'Bonus colore', d => !!d.aura && !d.aura.family], ['family', 'Famiglia / Branco / Richiamo', d => !!(d.pack || d.kin || (d.aura && d.aura.family) || (d.effects || []).some(e => e.ifFam))], ['change', 'Cambio', d => hasAct(d, 'change')], ['flash', 'Flash', d => (d.effects || []).some(e => e.trigger === 'flash')],
  ['soul', 'Soul Core', d => (d.effects || []).some(e => e.soul)], ['bicolor', 'Bicolore', d => !!d.colors],
  ['destroy', 'Distruggi', d => hasAct(d, 'destroy') || (d.brave && (d.brave.effects || []).some(e => e.actions.some(a => a.do === 'destroy')))],
  ['coreShoot', 'Togli core', d => hasAct(d, 'coreShoot')], ['exhaust', 'Esaurisci', d => hasAct(d, 'exhaust')], ['bounce', 'Rimanda in mano', d => hasAct(d, 'bounce')],
  ['boost', 'Potenzia BP', d => hasAct(d, 'boost')], ['weaken', 'Indebolisci', d => hasAct(d, 'weaken')], ['refresh', 'Ripristina', d => hasAct(d, 'refresh')],
  ['coreCharge', 'Core extra', d => hasAct(d, 'coreCharge')], ['heal', 'Cura vite', d => hasAct(d, 'heal')], ['draw', 'Pesca', d => hasAct(d, 'draw')],
  ['mill', 'Mazzo avversario', d => hasAct(d, 'mill')], ['grant', 'Dà parole chiave', d => hasAct(d, 'grant')],
  ['summon', 'Quando evocato', d => (d.effects || []).some(e => e.trigger === 'summon')], ['attackT', 'Quando attacca', d => (d.effects || []).some(e => e.trigger === 'attack')],
  ['blockT', 'Quando blocca', d => (d.effects || []).some(e => e.trigger === 'block')], ['destroyed', 'Quando distrutto', d => (d.effects || []).some(e => e.trigger === 'destroyed')],
  ['discount', 'Riduzione costi', d => !!d.discount], ['allyT', 'Quando un tuo spirito attacca/blocca', d => (d.effects || []).some(e => e.trigger === 'allyAttack' || e.trigger === 'allyBlock')],
  ['lifeLost', 'Quando perdi vite', d => (d.effects || []).some(e => e.trigger === 'lifeLost')], ['allyDestroyed', 'Quando un tuo spirito è distrutto', d => (d.effects || []).some(e => e.trigger === 'allyDestroyed')],
  ['revive', 'Dal Cimitero', d => hasActA(d, 'revive') || hasActA(d, 'raise')], ['barrier', 'Barriera', d => hasActA(d, 'barrier')], ['smash', 'Distrugge Nexus', d => hasActA(d, 'smashNexus')],
  ['seek', 'Cerca nel mazzo', d => hasActA(d, 'seek')], ['mass', 'Colpisce tutti', d => hasActA(d, 'destroyAll') || (d.effects || []).some(e => e.actions.some(x => x.target === 'all'))],
  ['lv1', 'Abilità al LV1', d => d.tier === 1], ['lv2', 'Abilità al LV2', d => d.tier === 2], ['lv3', 'Abilità al LV3 o Soul', d => d.tier === 3],
];
const setOf = id => +id.slice(1) > 110 ? 'E' : +id.slice(1) > 102 ? 'D' : +id.slice(1) > 99 ? 'Z' : +id.slice(1) === 78 || +id.slice(1) === 80 ? 'T' : +id.slice(1) > 90 ? 'F' : +id.slice(1) > 84 ? 'M' : +id.slice(1) > 80 ? 'K' : +id.slice(1) >= 75 && +id.slice(1) <= 77 ? 'L' : +id.slice(1) > 70 ? 'N' : +id.slice(1) > 50 ? 'C' : +id.slice(1) > 20 ? 'B' : 'A';
const FGROUPS = [
  ['color', 'Colore', COLS.map(c => [c, COLORS[c].it])],
  ['type', 'Tipo', Object.entries(TYPE_IT)],
  ['cost', 'Costo', [0, 1, 2, 3, 4, 5, 6, 7, 8].map(c => [String(c), c === 8 ? '8+' : String(c)])],
  ['rarity', 'Rarità', [['C', 'Comune'], ['R', 'Rara'], ['X', 'X-Rara'], ['K', 'Chiave'], ['Z', 'Zodiaco']]],
  ['set', 'Set', [['A', 'Base'], ['B', 'Espansione'], ['C', 'Scontro'], ['N', 'Nexus'], ['L', 'Lampo'], ['T', 'Assalto'], ['M', 'Arcani'], ['Z', 'Zodiaco'], ['F', 'Famiglie e Alleanze'], ['D', 'Contrasti'], ['E', 'Avanguardia'], ['K', 'Chiave']]],
  ['abil', 'Abilità', ABIL.map(x => [x[0], x[1]])],
];
// filtri a selezione multipla: dentro un gruppo vale «o», tra gruppi vale «e»
// In vista: ricerca, colori e tipo. Il resto sta nel pannello «Altri filtri», con le abilità divise per categoria.
const ABIL_CATS = [
  ['Quando si attiva', ['summon', 'attackT', 'blockT', 'destroyed', 'flash', 'allyT', 'lifeLost', 'allyDestroyed']],
  ['Rimozione e disturbo', ['destroy', 'mass', 'coreShoot', 'exhaust', 'bounce', 'weaken', 'mill', 'smash', 'change']],
  ['Potenziamento e difesa', ['boost', 'refresh', 'grant', 'barrier']],
  ['Risorse', ['draw', 'seek', 'coreCharge', 'heal', 'revive']],
  ['Parole chiave e livelli', ['swift', 'assault', 'clash', 'double', 'armor', 'soul', 'lv1', 'lv2', 'lv3']],
  ['Famiglia, colori e Nexus', ['family', 'aura', 'bicolor', 'discount']],
];
const FAMILIES = [...new Set(Object.values(CARDS).filter(d => d.type === 'spirit' || d.type === 'brave').map(d => d.family).filter(Boolean))].sort((x, y) => x.localeCompare(y, 'it'));
const FLAB = Object.fromEntries(FGROUPS.map(([k, , opts]) => [k, Object.fromEntries(opts)]));
function filterUI(root, state, onChange, extra = '') {
  for (const [k] of FGROUPS) if (!(state[k] instanceof Set)) state[k] = new Set();
  const hiddenN = () => ['rarity', 'cost', 'set', 'abil'].reduce((s, k) => s + state[k].size, 0) + (state.fam ? 1 : 0);
  const anyOn = () => FGROUPS.some(([k]) => state[k].size) || state.fam || state.q;
  const chip = (k, v, t, style = '') => `<button class="chip ${state[k].has(v) ? 'on' : ''}" data-fk="${k}" data-fv="${v}" ${style}>${t}</button>`;
  const draw = () => {
    const ABL = Object.fromEntries(ABIL.map(x => [x[0], x[1]])), used = new Set(ABIL_CATS.flatMap(c => c[1]));
    const cats = [...ABIL_CATS, ['Altro', ABIL.map(x => x[0]).filter(k => !used.has(k))]].filter(c => c[1].some(k => ABL[k]));
    const tags = [...['rarity', 'cost', 'set', 'abil'].flatMap(k => [...state[k]].map(v => `<button class="ftag" data-fk="${k}" data-fv="${v}">${esc((k === 'cost' ? 'Costo ' : '') + (k === 'abil' ? ABL[v] : FLAB[k][v]))} ✕</button>`)),
      state.fam ? `<button class="ftag" data-ffam="1">${esc(state.fam)} ✕</button>` : ''].join('');
    root.innerHTML = `<div class="fbar">
        <input data-k="q" class="fq" type="search" placeholder="Cerca nome, famiglia o effetto" aria-label="Cerca" value="${esc(state.q || '')}">
        <div class="fdots" role="group" aria-label="Colore">${COLS.map(c => `<button class="fdot ${state.color.has(c) ? 'on' : ''}" data-fk="color" data-fv="${c}" style="--cc:${COLORS[c].hex}" title="${COLORS[c].it}" aria-label="${COLORS[c].it}"></button>`).join('')}</div>
        <div class="fseg" role="group" aria-label="Tipo">${Object.entries(TYPE_IT).map(([v, t]) => chip('type', v, t)).join('')}</div>
        <button class="fmore ${state.open ? 'on' : ''}" data-fmore="1">Altri filtri${hiddenN() ? ` <b>${hiddenN()}</b>` : ''} ${state.open ? '▴' : '▾'}</button>
        ${anyOn() ? '<button class="chip clear" data-fclear="1">Azzera</button>' : ''}
        <select class="fsort" data-fsort="1" aria-label="Ordina">${CSORTS.map(([v, t]) => `<option value="${v}" ${(state.sort || '') === v ? 'selected' : ''}>${t}</option>`).join('')}</select>
        ${extra}<span class="mute fcount"></span>
      </div>
      ${!state.open && tags ? `<div class="ftags">${tags}</div>` : ''}
      ${state.open ? `<div class="fpanel">
        <div class="fsec"><h4>Rarità</h4><div>${FGROUPS.find(g => g[0] === 'rarity')[2].map(([v, t]) => chip('rarity', v, t)).join('')}</div></div>
        <div class="fsec"><h4>Costo</h4><div>${FGROUPS.find(g => g[0] === 'cost')[2].map(([v, t]) => chip('cost', v, t)).join('')}</div></div>
        <div class="fsec"><h4>Set</h4><div>${FGROUPS.find(g => g[0] === 'set')[2].map(([v, t]) => chip('set', v, t)).join('')}</div></div>
        <div class="fsec"><h4>Famiglia</h4><div><select data-ffamsel="1" aria-label="Famiglia"><option value="">Tutte le famiglie</option>${FAMILIES.map(f => `<option ${state.fam === f ? 'selected' : ''}>${esc(f)}</option>`).join('')}</select></div></div>
        <div class="fsec wide"><h4>Abilità <span class="mute">(basta che la carta ne abbia una)</span></h4>
          <div class="fcats">${cats.map(([n, ks]) => `<div class="fcat"><h5>${n}</h5><div>${ks.filter(k => ABL[k]).map(k => chip('abil', k, ABL[k])).join('')}</div></div>`).join('')}</div></div>
        <div class="fsec wide fpfoot"><button class="main" data-fmore="1">Fatto</button></div>
      </div>` : ''}`;
    const q = root.querySelector('[data-k=q]'); q.oninput = () => { state.q = q.value; onChange(); const c = root.querySelector('[data-fclear]'); if (!c && q.value) draw(), root.querySelector('[data-k=q]').focus(); };
    const so = root.querySelector('[data-fsort]'); if (so) so.onchange = () => { state.sort = so.value; save.cardSort = so.value; persist(); onChange(); };
    const fs = root.querySelector('[data-ffamsel]'); if (fs) fs.onchange = () => { state.fam = fs.value || ''; draw(); onChange(); };
    for (const el of root.querySelectorAll('input[type=checkbox][data-k]')) { el.checked = !!state[el.dataset.k]; el.onchange = () => { state[el.dataset.k] = el.checked; onChange(); }; }
  };
  root.onclick = e => {
    const b = e.target.closest('[data-fk], [data-fclear], [data-fmore], [data-ffam]'); if (!b) return;
    if (b.dataset.fmore) { state.open = !state.open; draw(); return; }
    if (b.dataset.ffam) state.fam = '';
    else if (b.dataset.fclear) { for (const [k] of FGROUPS) state[k].clear(); state.q = ''; state.fam = ''; }
    else { const s = state[b.dataset.fk], v = b.dataset.fv; s.has(v) ? s.delete(v) : s.add(v); }
    draw(); onChange();
  };
  draw();
}
// v24.2: ordinamento delle carte (collezione, editor, negozio, laboratorio)
const CSORTS = [['', 'Ordine: predefinito'], ['cost-asc', 'Costo: dal più basso'], ['cost-desc', 'Costo: dal più alto'], ['bp-desc', 'BP: dal più alto'], ['name', 'Nome'], ['rarity', 'Rarità'], ['color', 'Colore']];
function sortCards(ids, m) {
  if (!m) return ids;
  const bp = id => { const l = CARDS[id].levels; return l && l[0] && l[0].bp != null ? l[0].bp : (CARDS[id].brave ? CARDS[id].brave.bp : 0); };
  const ci = id => ['red', 'purple', 'green', 'white', 'yellow', 'blue'].indexOf(CARDS[id].color), ri = id => 'KZXRC'.indexOf(CARDS[id].rarity);
  const nm = (a, b) => CARDS[a].name.localeCompare(CARDS[b].name, 'it');
  const f = { 'cost-asc': (a, b) => CARDS[a].cost - CARDS[b].cost || ci(a) - ci(b) || nm(a, b), 'cost-desc': (a, b) => CARDS[b].cost - CARDS[a].cost || ci(a) - ci(b) || nm(a, b),
    'bp-desc': (a, b) => bp(b) - bp(a) || nm(a, b), name: nm, rarity: (a, b) => ri(a) - ri(b) || ci(a) - ci(b) || nm(a, b), color: (a, b) => ci(a) - ci(b) || CARDS[a].cost - CARDS[b].cost || nm(a, b) }[m];
  return f ? [...ids].sort(f) : ids;
}
function applyFilter(ids, f) {
  if (f.sort === undefined) f.sort = save.cardSort || '';
  return sortCards(applyFilter0(ids, f), f.sort);
}
function applyFilter0(ids, f) {
  const q = (f.q || '').toLowerCase(), has = k => f[k] instanceof Set && f[k].size;
  if (f.rel && f.relSet) ids = ids.filter(id => f.relSet.has(id));
  return ids.filter(id => {
    const d = CARDS[id];
    if (has('color') && !colorsOf(d).some(c => f.color.has(c))) return false;
    if (has('type') && !f.type.has(d.type)) return false;
    if (has('rarity') && !f.rarity.has(d.rarity)) return false;
    if (has('cost') && !f.cost.has(String(Math.min(8, d.cost)))) return false;
    if (has('set') && !f.set.has(setOf(id))) return false;
    if (has('abil') && ![...f.abil].some(k => ABIL.find(x => x[0] === k)[2](d))) return false;
    if (f.fam && d.family !== f.fam) return false;
    if (q && !(d.name.toLowerCase().includes(q) || (d.family || '').toLowerCase().includes(q) || cardTexts(d).join(' ').toLowerCase().includes(q))) return false;
    return true;
  });
}
const collF = { owned: false };
function renderColl() {
  filterUI($('collF'), collF, drawColl, save.story.started ? `<label class="row mute" style="font-size:14px"><input type="checkbox" data-k="owned" style="min-height:auto"> Solo possedute nella storia</label>` : '');
  drawColl();
}
function drawColl() {
  let ids = applyFilter(ALL_IDS, collF);
  const coll = save.story.coll, st = save.story.started;
  if (collF.owned) ids = ids.filter(id => coll[id]);
  const owned = Object.keys(coll).filter(id => coll[id]).length;
  $('collInfo').textContent = `${ids.length} carte mostrate su ${ALL_IDS.length}.` + (st ? ` Nella storia ne possiedi ${owned} diverse.` : '');
  lazyGrid($('collGrid'), ids, id => fullCard(CARDS[id], st ? { count: coll[id] || 0 } : {}), '<p class="mute">Nessuna carta con questi filtri.</p>');
}
// v23.9: griglie lunghe a blocchi (prima 600+ carte con illustrazioni insieme facevano scattare l'iPad):
// il primo blocco subito, gli altri quando ci si avvicina al fondo
function lazyGrid(el, items, render, empty = '', first = 30, step = 30) {
  if (el._lazyObs) { el._lazyObs.disconnect(); el._lazyObs = null; }
  if (!items.length) { el.innerHTML = empty; el._lazyKey = null; return; }
  const key = items.length + ':' + items[0] + ':' + items[items.length - 1];
  let n = Math.min(Math.max(first, el._lazyKey === key ? el._lazyN || 0 : 0), items.length);
  el._lazyKey = key; el._lazyN = n;
  el.innerHTML = items.slice(0, n).map(render).join('');
  if (n >= items.length || typeof IntersectionObserver === 'undefined') { if (n < items.length) el.insertAdjacentHTML('beforeend', items.slice(n).map(render).join('')); return; }
  const sent = document.createElement('div'); sent.className = 'lazysent'; el.appendChild(sent);
  const obs = new IntersectionObserver(ents => {
    if (!ents.some(x => x.isIntersecting)) return;
    const m = Math.min(items.length, n + step), html = items.slice(n, m).map(render).join(''); n = m; el._lazyN = n;
    sent.insertAdjacentHTML('beforebegin', html);
    if (n >= items.length) { obs.disconnect(); sent.remove(); el._lazyObs = null; }
  }, { rootMargin: '900px 0px' });
  obs.observe(sent); el._lazyObs = obs;
}
$('collGrid').onclick = e => { const c = e.target.closest('[data-cid]'); if (c) zoom(CARDS[c.dataset.cid]); };

// ================= ORDINAMENTO E % DI VITTORIA =================
const SORTS = [['default', 'Predefinito'], ['wr-desc', 'Vittorie: dalla più alta'], ['wr-asc', 'Vittorie: dalla più bassa'], ['color', 'Colori'], ['name', 'Nome']];
const COL_ORDER = ['red', 'purple', 'green', 'white', 'yellow', 'blue'];
function sortItems(list, get) {
  const m = save.deckSort || 'default'; if (m === 'default') return list;
  const ck = x => { const cs = [...new Set(get(x).colors || [])].map(c => COL_ORDER.indexOf(c)).sort((a, b) => a - b); return cs.length ? cs[0] * 100 + (cs.length > 1 ? 10 + cs[1] : 0) + (cs.length > 2 ? 50 : 0) : 999; };
  const wr = x => get(x).wr;
  return [...list].sort((x, y) => {
    if (m === 'name') return get(x).name.localeCompare(get(y).name, 'it');
    if (m === 'color') return ck(x) - ck(y) || get(x).name.localeCompare(get(y).name, 'it');
    const a = wr(x), b = wr(y); if (a == null && b == null) return 0; if (a == null) return 1; if (b == null) return -1;
    return m === 'wr-desc' ? b - a : a - b;
  });
}
function initSortSelects() {
  for (const el of document.querySelectorAll('.deckSort')) {
    el.innerHTML = SORTS.map(([v, l]) => `<option value="${v}">${l}</option>`).join(''); el.value = save.deckSort || 'default';
    el.onchange = () => { save.deckSort = el.value; persist(); for (const o of document.querySelectorAll('.deckSort')) o.value = el.value; if (el.id === 'fSort') renderFree(); else renderDecks(); };
  }
}
// chiave di un mazzo, per sapere se la % calcolata è ancora valida
const deckKey = ids => { let h = 2166136261; for (const ch of [...ids].sort().join(',')) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };
const myWr = d => d.wr != null && d.wrKey === deckKey(d.ids) ? d.wr : null;
// % di vittoria simulata contro i 50 mazzi competitivi (200 partite tra IA normali)
let simBusy = false;
async function simWinRate(ids, onProgress) {
  const field = COMPETITIVE.map(k => competitiveDeck(k.id)), N = field.length * 4; let w = 0, t = 0;
  for (let r = 0; r < 4; r++) for (let i = 0; i < field.length; i++) {
    const sw = (r + i) % 2;
    const g = new Game(CARDS, sw ? [field[i], ids] : [ids, field[i]], [makeAI('normal'), makeAI('normal')]);
    if (await g.start() === (sw ? 1 : 0)) w++; t++;
    if (t % 8 === 0) { if (onProgress) onProgress(t / N); await new Promise(res => setTimeout(res, 0)); }
  }
  return Math.round(100 * w / t);
}
const wrPill = (wr, label = 'Vittorie') => wr != null ? `<span class="pill wr" title="Contro i 50 mazzi competitivi">${label} ${wr}%</span>` : '';

// ================= MAZZI PRONTI =================
const CN2 = c => COLORS[c].it;
function readyDecks() {
  return [
    ...COMPETITIVE.map(k => ({ key: 'k' + k.id, group: 'Mazzi competitivi', name: k.name, colors: k.colors, desc: k.desc, wr: k.wr, ids: () => competitiveDeck(k.id) })),
    ...PAIRS.map(p => ({ key: 'm' + p.join('-'), group: 'Mazzi misti', name: `Misto ${CN2(p[0])} e ${CN2(p[1])}`, colors: p, desc: `Le carte con la valutazione più alta di ${CN2(p[0])} e ${CN2(p[1])}, con una curva dei costi equilibrata. Strategia: ${COLOR_ID[p[0]]}, unita a ${COLOR_ID[p[1]]}.`, wr: DECK_WR['m' + p.join('-')], ids: () => mixedDeck(p) })),
    ...THEMES.map(t => ({ key: 't' + t.id, group: 'Mazzi a tema', name: t.name, colors: t.colors, desc: t.desc + '.', wr: DECK_WR['t' + t.id], ids: () => themeDeck(t.id) })),
  ];
}
const readyByKey = key => readyDecks().find(d => d.key === key);
function deckListHTML(ids) {
  const cnt = {}; ids.forEach(id => cnt[id] = (cnt[id] || 0) + 1);
  const order = Object.keys(cnt).sort((x, y) => CARDS[x].cost - CARDS[y].cost || x.localeCompare(y));
  const by = t => order.filter(id => CARDS[id].type === t);
  return ['spirit', 'brave', 'magic', 'nexus'].filter(t => by(t).length).map(t => `<h3 class="dkh">${TYPE_IT[t]} (${by(t).reduce((s, id) => s + cnt[id], 0)})</h3><div class="dkgrid">${by(t).map(id => `<div class="dli" data-cid="${id}" style="--c:${COLORS[CARDS[id].color].hex}"><div class="dla">${cardArt(CARDS[id])}</div><div class="dln"><span class="cost" style="width:22px;height:22px;font-size:12px">${CARDS[id].cost}</span>${flashMark(CARDS[id], true)} ${esc(CARDS[id].name)} ${gemsHTML(CARDS[id], true)}</div><b>×${cnt[id]}</b></div>`).join('')}</div>`).join('');
}
function viewDeck(d, opts = {}) {
  const ids = typeof d.ids === 'function' ? d.ids() : d.ids;
  return modal(`<h2>${esc(d.name)}</h2><div class="row mute" style="font-size:14px;margin-top:-6px"><span class="dots6">${(d.colors || []).map(c => `<i style="--c:${COLORS[c].hex}" title="${COLORS[c].it}"></i>`).join('')}</span><span>${ids.length} carte</span>${d.wr ? `<span>Vittorie contro i mazzi competitivi: ${d.wr}%</span>` : ''}</div>
    ${d.desc ? `<p class="ddesc">${esc(d.desc)}</p>` : ''}${opts.note ? `<p class="warn">${esc(opts.note)}</p>` : ''}${deckListHTML(ids)}
    <div class="row" style="margin-top:12px">${opts.copy ? `<button class="main" id="mCopy">${esc(opts.copy)}</button>` : ''}<button id="mNo">Chiudi</button></div>`,
    (box, close) => {
      $('mNo').onclick = () => close(false); if ($('mCopy')) $('mCopy').onclick = () => close(true);
      box.onclick = e => { const c = e.target.closest('.dli'); if (c) { close(false); setTimeout(() => zoom(CARDS[c.dataset.cid]).then(() => viewDeck(d, opts)), 30); } };
      $('mNo').focus();
    }).then(r => { if (r && opts.onCopy) opts.onCopy(ids); return r; });
}

// ================= MAZZI =================
let deckTab = 'free';
const deckStore = tab => tab === 'story' ? save.story.decks : save.free.decks;
const deckColors = ids => [...new Set(ids.map(id => CARDS[id].color))];
function validate(ids, tab) {
  const errs = [], cnt = {};
  ids.forEach(id => cnt[id] = (cnt[id] || 0) + 1);
  if (ids.length < 40) errs.push(`Servono almeno 40 carte (ora ${ids.length}).`);
  if (ids.length > 60) errs.push('Massimo 60 carte.');
  for (const id in cnt) {
    if (cnt[id] > maxCopies(id)) errs.push(maxCopies(id) === 1 ? `«${CARDS[id].name}» è una carta Zodiaco: massimo 1 copia.` : `Massimo 3 copie di «${CARDS[id].name}».`);
    if (tab === 'story' && cnt[id] > (save.story.coll[id] || 0)) errs.push(`Possiedi solo ${save.story.coll[id] || 0} copie di «${CARDS[id].name}».`);
  }
  return errs;
}
function renderDecks(tab) {
  try { renderDecksInner(tab); }
  catch (err) { $('deckList').innerHTML = `<div class="item"><span class="warn">Non riesco a mostrare questi mazzi (${esc(err.message)}). Prova a ricaricare la pagina; se il problema resta, dimmi questo messaggio.</span></div>`; console.error(err); }
}
let deckView = 'mine';
function renderDecksInner(tab) {
  if (tab) deckTab = tab;
  $('tabFree').className = deckTab === 'free' ? 'main' : '';
  $('tabStory').className = deckTab === 'story' ? 'main' : '';
  for (const v of ['mine', 'rec', 'combo', 'ready']) $('dv-' + v).className = 'chip ' + (deckView === v ? 'on' : '');
  $('dv-ready').style.display = deckTab === 'free' ? '' : 'none';
  if (deckView === 'ready' && deckTab !== 'free') deckView = 'mine';
  if (deckView === 'rec') return renderRecommended();
  if (deckView === 'combo') return renderComboDecks();
  if (deckView === 'ready') return renderReady();
  $('deckList').onclick = deckListMine;
  const list = deckStore(deckTab);
  if (deckTab === 'story' && !save.story.started) { $('deckList').innerHTML = `<div class="item"><span>Inizia la storia per ricevere il mazzo iniziale e la tua collezione.</span><button class="main" data-go="story">Vai alla storia</button></div>`; $('newDeck').disabled = true; return; }
  $('newDeck').disabled = false;
  const order = sortItems(list.map((d, i) => ({ d, i })), x => ({ name: x.d.name, colors: deckColors(x.d.ids), wr: myWr(x.d) }));
  const calcAll = list.some(d => !validate(d.ids, deckTab).length && myWr(d) == null) ? `<div class="item"><span class="mute">La % di vittoria si calcola con 200 partite simulate contro i 50 mazzi competitivi.</span><button data-wrall="1" ${simBusy ? 'disabled' : ''}>Calcola % di tutti</button></div>` : '';
  $('deckList').innerHTML = calcAll + order.map(({ d, i }) => {
    const errs = validate(d.ids, deckTab), wr = myWr(d);
    return `<div class="item"><div><h3>${esc(d.name)}${deckTab === 'story' && save.story.active === i ? ' <span class="pill">in uso</span>' : ''}</h3>
      <div class="row mute" style="font-size:14px"><span>${d.ids.length} carte</span><span class="dots6">${deckColors(d.ids).map(c => `<i style="--c:${COLORS[c].hex}" title="${COLORS[c].it}"></i>`).join('')}</span>${wrPill(wr)}${errs.length ? `<span class="warn">${esc(errs[0])}</span>` : ''}</div></div>
      <div class="row">${!errs.length ? `<button class="wrbtn" data-wr="${i}" ${simBusy ? 'disabled' : ''}>${wr == null ? 'Calcola %' : 'Ricalcola %'}</button>` : ''}${deckTab === 'story' ? `<button data-use="${i}" ${save.story.active === i || errs.length ? 'disabled' : ''}>Usa nella storia</button>` : ''}<button data-edit="${i}">Modifica</button><button data-dup="${i}">Duplica</button><button class="danger" data-del="${i}" ${list.length < 2 && deckTab === 'story' ? 'disabled' : ''}>Elimina</button></div></div>`;
  }).join('') || '<p class="mute">Nessun mazzo salvato. Crea il primo con «Nuovo mazzo».</p>';
}
$('decks').addEventListener('click', e => {
  const b = e.target.closest('#tabFree, #tabStory'); if (b) { e.preventDefault(); renderDecks(b.id === 'tabStory' ? 'story' : 'free'); return; }
  const v = e.target.closest('[data-dv]'); if (v) { deckView = v.dataset.dv; renderDecks(); }
});
// mazzo migliore costruibile per ogni colore e coppia di colori
const recWr = {};
function recommendedList() {
  const story = deckTab === 'story', coll = save.story.coll;
  const avail = story ? id => Math.min(3, coll[id] || 0) : () => 3;
  const combos = [...COLS.map(c => [c]), ...PAIRS];
  return combos.map(cs => {
    const ids = recommendedDeck(cs, avail);
    const strength = ids.length ? Math.round(100 * ids.reduce((s, id) => s + (CARD_RATING[id] || .5), 0) / ids.length) : 0;
    const k = bestRecipe(cs), key = deckKey(ids);
    const wr = ids.length < 40 ? null : !story && k ? k.wr : recWr[key] ?? null;
    return { cs, ids, strength, key, wr, colors: cs, name: cs.map(CN2).join(' e ') };
  });
}
function renderRecommended() {
  const story = deckTab === 'story';
  if (story && !save.story.started) { $('deckList').innerHTML = `<div class="item"><span>Inizia la storia per avere una collezione.</span><button class="main" data-go="story">Vai alla storia</button></div>`; return; }
  const base = recommendedList().sort((x, y) => (y.ids.length >= 40) - (x.ids.length >= 40) || y.strength - x.strength);
  const list = sortItems(base, x => x);
  $('deckList').innerHTML = `<p class="mute">${story ? 'Il mazzo migliore che puoi costruire con le carte che possiedi' : 'Il mazzo migliore costruibile con tutte le carte'}, per ogni colore e coppia di colori. La forza è la valutazione media delle carte (50 = nella media).</p>` +
    list.map((r, i) => `<div class="item"><div><h3>${esc(r.name)}</h3><div class="row mute" style="font-size:14px"><span class="dots6">${r.cs.map(c => `<i style="--c:${COLORS[c].hex}"></i>`).join('')}</span><span>Forza ${r.strength}</span>${wrPill(r.wr)}<span>${r.ids.length} carte</span>${r.ids.length < 40 ? '<span class="warn">Ti mancano carte per arrivare a 40</span>' : ''}</div></div>
      <div class="row">${story && r.ids.length >= 40 && r.wr == null ? `<button class="wrbtn" data-recwr="${i}" ${simBusy ? 'disabled' : ''}>Calcola %</button>` : ''}<button data-recv="${i}">Vedi carte</button><button class="main" data-recs="${i}" ${r.ids.length >= 40 ? '' : 'disabled'}>Salva nei miei mazzi</button></div></div>`).join('');
  $('deckList').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.recwr != null) { const r = list[+b.dataset.recwr]; if (!r || simBusy) return; simBusy = true; b.disabled = true;
      simWinRate(r.ids, p => { b.textContent = Math.round(p * 100) + '%…'; }).then(w => { recWr[r.key] = w; }).finally(() => { simBusy = false; renderDecks(); }); return; }
    const r = list[+(b.dataset.recv ?? b.dataset.recs)]; if (!r) return;
    const saveIt = () => { deckStore(deckTab).push({ name: `Consigliato ${r.name}`, ids: [...r.ids].sort() }); persist(); deckView = 'mine'; renderDecks(); };
    if (b.dataset.recs) saveIt();
    else viewDeck({ name: `Consigliato ${r.name}`, colors: r.cs, ids: r.ids, desc: `Forza ${r.strength}. ` + r.cs.map(c => COLOR_ID[c]).join('; ') + '.' }, { copy: r.ids.length >= 40 ? 'Salva nei miei mazzi' : null, onCopy: saveIt, note: r.ids.length < 40 ? 'Ti mancano carte per arrivare a 40.' : '' });
  };
}
// v23.9: mazzi costruiti attorno a una combo (con le carte che possiedi nella storia)
function comboBar(sc) { return `<span class="synb" title="Sinergia: quanto le carte del mazzo lavorano insieme"><i style="width:${sc}%"></i><b>Sinergia ${sc}</b></span>`; }
function renderComboDecks() {
  const story = deckTab === 'story';
  if (story && !save.story.started) { $('deckList').innerHTML = `<div class="item"><span>Inizia la storia per avere una collezione.</span><button class="main" data-go="story">Vai alla storia</button></div>`; return; }
  const avail = story ? id => Math.min(maxCopies(id), save.story.coll[id] || 0) : id => maxCopies(id);
  const list = COMBOS.map(k => { const ids = comboDeck(k.id, avail), r = comboReport(ids), me = r.combos.find(x => x.id === k.id); return { k, ids, sc: r.score, act: me ? me.act : 0 }; });
  // v24.1: con lo studio dello stile attivo, prima le combo adatte a te
  const S0 = save.style; let fitIds = [];
  if (S0 && S0.on && S0.tot && S0.tot.g >= 3) { const f = styFeat(sty().tot); list.sort((a, b) => styComboFit(b.k, f) - styComboFit(a.k, f)); fitIds = list.slice(0, 3).map(x => x.k.id); }
  $('deckList').innerHTML = `<p class="mute">Mazzi costruiti attorno a una combo: due ruoli che si aiutano a vicenda, nello stesso colore o tra due colori.${story ? ' Usano solo le carte che possiedi.' : ''}</p>` + list.map((x, i) => `<div class="item"><div style="flex:1;min-width:240px"><h3>${esc(x.k.name)}${fitIds.includes(x.k.id) ? ' <span class="pill">adatto al tuo stile</span>' : ''}</h3>
    <div class="row mute" style="font-size:14px"><span class="dots6">${x.k.colors.map(c => `<i style="--c:${COLORS[c].hex}"></i>`).join('')}</span>${comboBar(x.sc)}<span>${TAGS[x.k.a].it} + ${TAGS[x.k.b].it}</span>${x.ids.length < 40 ? '<span class="warn">Ti mancano carte</span>' : ''}</div><p class="mute" style="font-size:13px;margin:4px 0 0">${esc(x.k.desc)}</p></div>
    <div class="row"><button data-cv="${i}">Vedi carte</button><button class="main" data-cs="${i}" ${x.ids.length >= 40 ? '' : 'disabled'}>Salva nei miei mazzi</button></div></div>`).join('');
  $('deckList').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const x = list[+(b.dataset.cv ?? b.dataset.cs)]; if (!x) return;
    const saveIt = () => { deckStore(deckTab).push({ name: x.k.name, ids: [...x.ids].sort() }); persist(); deckView = 'mine'; renderDecks(); };
    if (b.dataset.cs) saveIt(); else viewDeck({ name: x.k.name, colors: x.k.colors, ids: x.ids, desc: x.k.desc }, { copy: x.ids.length >= 40 ? 'Salva nei miei mazzi' : null, onCopy: saveIt });
  };
}
function renderReady() {
  const all = readyDecks(); let grp = ''; const sorted = (save.deckSort || 'default') !== 'default';
  const order = sortItems(all.map((d, i) => ({ d, i })), x => x.d);
  $('deckList').innerHTML = order.map(({ d, i }) => { const h = !sorted && d.group !== grp ? `<h3 class="dkh">${d.group}</h3>` : ''; grp = d.group;
    return h + `<div class="item"><div style="flex:1;min-width:240px"><h3>${esc(d.name)}</h3><div class="row mute" style="font-size:14px"><span class="dots6">${d.colors.map(c => `<i style="--c:${COLORS[c].hex}"></i>`).join('')}</span>${wrPill(d.wr)}${sorted ? `<span class="pill">${d.group.replace('Mazzi ', '')}</span>` : ''}</div><p class="mute" style="font-size:14px;margin:4px 0 0">${esc(d.desc)}</p></div>
      <div class="row"><button data-rv="${i}">Vedi carte</button><button data-rc="${i}">Copia nei miei mazzi</button></div></div>`; }).join('');
  $('deckList').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const d = all[+(b.dataset.rv ?? b.dataset.rc)]; if (!d) return;
    const copy = ids => { save.free.decks.push({ name: d.name, ids: [...ids].sort() }); persist(); deckView = 'mine'; renderDecks('free'); };
    if (b.dataset.rc) copy(d.ids()); else viewDeck(d, { copy: 'Copia nei miei mazzi', onCopy: copy });
  };
}
$('newDeck').onclick = () => openEditor(deckTab, -1);
const deckListMine = async e => {
  const b = e.target.closest('button'); if (!b) return;
  const list = deckStore(deckTab);
  if (b.dataset.wr || b.dataset.wrall) {
    if (simBusy) return; simBusy = true;
    const todo = b.dataset.wrall ? list.filter(d => !validate(d.ids, deckTab).length && myWr(d) == null) : [list[+b.dataset.wr]];
    try {
      for (let k = 0; k < todo.length; k++) {
        const d = todo[k];
        b.disabled = true;
        d.wr = await simWinRate(d.ids, p => { b.textContent = `${todo.length > 1 ? `${k + 1}/${todo.length} · ` : ''}${Math.round(p * 100)}%…`; });
        d.wrKey = deckKey(d.ids); persist();
      }
    } finally { simBusy = false; renderDecks(); }
    return;
  }
  if (b.dataset.edit) openEditor(deckTab, +b.dataset.edit);
  if (b.dataset.dup) { const d = list[+b.dataset.dup]; list.push({ name: d.name + ' (copia)', ids: [...d.ids] }); persist(); renderDecks(); }
  if (b.dataset.use) { save.story.active = +b.dataset.use; persist(); renderDecks(); }
  if (b.dataset.del) {
    const i = +b.dataset.del;
    if (await confirmBox(`Eliminare il mazzo «${list[i].name}»? Non si può annullare.`, 'Elimina')) {
      list.splice(i, 1);
      if (deckTab === 'story' && save.story.active >= list.length) save.story.active = 0;
      persist(); renderDecks();
    }
  }
};

// ---- editor ----
let ED = null; const edF = {};
function openEditor(tab, idx) {
  const list = deckStore(tab);
  ED = { tab, idx, ids: idx >= 0 ? [...list[idx].ids] : [], name: idx >= 0 ? list[idx].name : (tab === 'story' ? 'Mazzo della storia' : 'Nuovo mazzo') };
  $('edTitle').textContent = idx >= 0 ? 'Modifica mazzo' : 'Nuovo mazzo';
  $('edName').value = ED.name;
  ED.last = null;
  filterUI($('edF'), edF, drawEditor, `<label class="row mute" style="font-size:14px" title="Mostra solo le carte che si combinano con quelle già nel mazzo"><input type="checkbox" data-k="rel" style="min-height:auto"> Correlate</label>`);
  show('editor'); drawEditor();
}
function drawEditor() {
  const cnt = {}; ED.ids.forEach(id => cnt[id] = (cnt[id] || 0) + 1);
  // v24.2: carte correlate al mazzo (filtro «Correlate») e alla carta appena aggiunta (striscia)
  const dcols = (() => { const n = {}; for (const id of ED.ids) for (const c of CARDS[id].colors || [CARDS[id].color]) n[c] = (n[c] || 0) + 1; return Object.keys(n).sort((a, b) => n[b] - n[a]).slice(0, 2); })();
  if (edF.rel) { const sc = {}; for (const id of new Set(ED.ids)) for (const x of relatedOf(id, dcols, 20)) sc[x.id] = (sc[x.id] || 0) + x.sc; edF.relSet = new Set(Object.keys(sc)); }
  let pool0 = applyFilter(ALL_IDS, edF);
  if (edF.rel && !edF.sort) { const sc = {}; for (const id of new Set(ED.ids)) for (const x of relatedOf(id, dcols, 20)) sc[x.id] = (sc[x.id] || 0) + x.sc; pool0 = [...pool0].sort((a, b) => (sc[b] || 0) - (sc[a] || 0)); }
  drawRel(cnt, dcols);
  if (ED.tab === 'story') pool0 = pool0.filter(id => save.story.coll[id]);
  const ET = ED.type || 'all', TYS = ['spirit', 'magic', 'brave', 'nexus'];
  const tyN = t => pool0.filter(id => CARDS[id].type === t).length, inN = t => ED.ids.filter(id => CARDS[id].type === t).length;
  $('edTabs').innerHTML = [['all', 'Tutte', pool0.length, ED.ids.length], ...TYS.map(t => [t, TYPE_PL[t], tyN(t), inN(t)])].map(([k, l, n, m]) => `<button class="edtab ty-${k} ${ET === k ? 'on' : ''}" data-ty="${k}">${l} <span>${n}</span>${m ? `<em title="nel mazzo">${m}</em>` : ''}</button>`).join('');
  const pool = ET === 'all' ? pool0 : pool0.filter(id => CARDS[id].type === ET);
  lazyGrid($('edPool'), pool, id => {
    const max = ED.tab === 'story' ? Math.min(maxCopies(id), save.story.coll[id] || 0) : maxCopies(id), k = cnt[id] || 0, d = CARDS[id];
    return `<div class="edc ty-${d.type} ${k ? 'in' : ''}"><div class="tyrib">${TYPE_IT[d.type]}</div>${fullCard(d, { attrs: `role="button" tabindex="0" aria-label="Aggiungi ${esc(d.name)}"` })}
      <div class="edq"><button data-rm="${id}" ${k ? '' : 'disabled'} aria-label="Togli">−</button><b>${k}<small>/${max}</small></b><button data-add="${id}" ${k < max && ED.ids.length < 60 ? '' : 'disabled'} aria-label="Aggiungi">+</button></div></div>`;
  }, '<p class="mute">Nessuna carta.</p>');
  const groups0 = Object.keys(cnt).sort((a, b) => CARDS[a].cost - CARDS[b].cost || a.localeCompare(b));
  const row = id => `<li style="--c:${COLORS[CARDS[id].color].hex}"><span class="sw"></span><span class="cost" style="width:22px;height:22px;font-size:12px">${CARDS[id].cost}</span>${flashMark(CARDS[id], true)}<span class="n" data-cid="${id}">${esc(CARDS[id].name)}</span>${gemsHTML(CARDS[id], true)}<b>×${cnt[id]}</b><button data-rm="${id}" aria-label="Togli una copia">−</button><button data-add="${id}" aria-label="Aggiungi una copia">+</button></li>`;
  $('edList').innerHTML = TYS.filter(t => inN(t)).map(t => `<li class="dlh ty-${t}"><b>${TYPE_PL[t]}</b><span>${inN(t)}</span></li>` + groups0.filter(id => CARDS[id].type === t).map(row).join('')).join('');
  const curve = Array(8).fill(0); ED.ids.forEach(id => curve[Math.min(7, CARDS[id].cost)]++);
  const mx = Math.max(1, ...curve);
  $('edCurve').innerHTML = curve.map((n, c) => `<div style="height:${n / mx * 100}%" title="${n} carte di costo ${c}${c === 7 ? '+' : ''}"><span>${c}${c === 7 ? '+' : ''}</span></div>`).join('');
  const errs = validate(ED.ids, ED.tab);
  const types = {}; ED.ids.forEach(id => types[CARDS[id].type] = (types[CARDS[id].type] || 0) + 1);
  $('edInfo').innerHTML = `<p style="margin:8px 0 4px"><b>${ED.ids.length}</b> carte · ${Object.entries(types).map(([k, n]) => `${n} ${TYPE_IT[k].toLowerCase()}`).join(', ') || 'vuoto'}</p>${errs.map(e => `<div class="warn">${esc(e)}</div>`).join('')}<div style="height:20px"></div>`;
  $('edSave').disabled = errs.length > 0;
  drawCombo();
}
// v23.9: pannello delle combo nell'editor: sinergia, combo attive e carte consigliate
function drawCombo() {
  const box = $('edCombo'); if (!box) return;
  if (ED.ids.length < 8) { box.innerHTML = `<p class="mute" style="font-size:13px">Aggiungi qualche carta: qui vedrai le combo del mazzo e le carte che si combinano.</p>`; return; }
  const R = comboReport(ED.ids), avail = ED.tab === 'story' ? id => Math.min(maxCopies(id), save.story.coll[id] || 0) : id => maxCopies(id);
  const sug = comboSuggest(ED.ids, avail, 6);
  box.innerHTML = `<div class="row" style="margin:6px 0">${comboBar(R.score)}<span class="mute" style="font-size:12.5px" title="Gli spiriti con doppio simbolo contano 2 per le riduzioni dei costi e tolgono 2 vite">Doppio simbolo <em class="${R.dbl >= R.symNeed ? 'ok' : ''}" style="font-style:normal;font-weight:700;color:${R.dbl >= R.symNeed ? '#5ad1a0' : '#ffb35c'}">${R.dbl}/${R.symNeed}</em></span></div>` +
    (R.combos.slice(0, 3).map(k => `<div class="cmb"><b>${esc(k.name)}</b> <span class="dots6">${k.colors.map(c => `<i style="--c:${COLORS[c].hex}"></i>`).join('')}</span><div class="cmbs"><span title="${esc(TAGS[k.a].it)}">${esc(TAGS[k.a].it)} <em class="${k.na >= 10 ? 'ok' : ''}">${k.na}/10</em></span><span title="${esc(TAGS[k.b].it)}">${esc(TAGS[k.b].it)} <em class="${k.nb >= 10 ? 'ok' : ''}">${k.nb}/10</em></span>${k.links ? `<span>collegamenti <em class="ok">${k.links}</em></span>` : ''}</div></div>`).join('') || '<p class="mute" style="font-size:13px">Nessuna combo: servono almeno 6 carte per colore.</p>') +
    (sug.length ? `<p class="mute" style="font-size:13px;margin:8px 0 4px">Carte che si combinano:</p><ul class="sugl">${sug.map(x => `<li><span class="sw" style="--c:${COLORS[CARDS[x.id].color].hex}"></span><span class="n" data-cid="${x.id}">${esc(CARDS[x.id].name)}</span><small>${esc(x.why)}</small><button data-add="${x.id}" aria-label="Aggiungi">+</button></li>`).join('')}</ul>` : '');
}
$('edCombo') && ($('edCombo').onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.add) { edAdd(b.dataset.add); return; } const n = e.target.closest('[data-cid]'); if (n) zoom(CARDS[n.dataset.cid]); });
function edAdd(id) {
  const n = ED.ids.filter(x => x === id).length;
  const max = ED.tab === 'story' ? Math.min(maxCopies(id), save.story.coll[id] || 0) : maxCopies(id);
  if (n < max && ED.ids.length < 60) { ED.ids.push(id); ED.last = id; drawEditor(); }
}
// striscia delle carte correlate all'ultima carta aggiunta
function drawRel(cnt, dcols) {
  const box = $('edRel'); if (!box) return;
  const id = ED.last; if (!id || !cnt[id]) { box.innerHTML = ''; box.hidden = true; return; }
  const avail = x => ED.tab === 'story' ? Math.min(maxCopies(x), save.story.coll[x] || 0) : maxCopies(x);
  const list = relatedOf(id, dcols, 14).filter(x => avail(x.id) > (cnt[x.id] || 0)).slice(0, 8);
  box.hidden = !list.length;
  box.innerHTML = list.length ? `<div class="relh"><b>Correlate a «${esc(CARDS[id].name)}»</b><button class="relx" data-relx="1" aria-label="Chiudi">✕</button></div><div class="relrow">${list.map(x => { const d = CARDS[x.id];
    return `<div class="relc" style="--c:${COLORS[d.color].hex}"><span class="cost">${d.cost}</span><span class="n" data-cid="${x.id}">${esc(d.name)}</span><small>${esc(x.why)}</small><button data-add="${x.id}" aria-label="Aggiungi ${esc(d.name)}">+</button></div>`; }).join('')}</div>` : '';
}
$('edRel') && ($('edRel').onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.relx) { ED.last = null; drawRel({}, []); return; } if (b && b.dataset.add) { edAdd(b.dataset.add); return; } const n = e.target.closest('[data-cid]'); if (n) zoom(CARDS[n.dataset.cid]); });
const TYPE_PL = { spirit: 'Spiriti', magic: 'Magie', brave: 'Brave', nexus: 'Nexus' };
$('edTabs').onclick = e => { const b = e.target.closest('[data-ty]'); if (b) { ED.type = b.dataset.ty; drawEditor(); } };
$('edPool').onclick = e => { const b = e.target.closest('button');
  if (b) { if (b.dataset.add) edAdd(b.dataset.add); else if (b.dataset.rm) { const i = ED.ids.indexOf(b.dataset.rm); if (i >= 0) { ED.ids.splice(i, 1); drawEditor(); } } return; }
  const c = e.target.closest('[data-cid]'); if (c) edAdd(c.dataset.cid); };
$('edPool').onkeydown = e => { const c = e.target.closest('[data-cid]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); edAdd(c.dataset.cid); } };
$('edPool').oncontextmenu = e => { const c = e.target.closest('[data-cid]'); if (c) { e.preventDefault(); zoom(CARDS[c.dataset.cid]); } };
$('edList').onclick = e => {
  const b = e.target.closest('button');
  if (b && b.dataset.add) edAdd(b.dataset.add);
  if (b && b.dataset.rm) { ED.ids.splice(ED.ids.indexOf(b.dataset.rm), 1); drawEditor(); }
  const n = e.target.closest('[data-cid]'); if (!b && n) zoom(CARDS[n.dataset.cid]);
};
$('edName').oninput = () => ED.name = $('edName').value;
$('edCancel').onclick = () => show('decks', { tab: ED.tab });
$('edSave').onclick = () => {
  const list = deckStore(ED.tab), d = { name: ED.name.trim() || 'Mazzo', ids: ED.ids.slice().sort() };
  if (ED.idx >= 0) list[ED.idx] = d; else list.push(d);
  persist(); show('decks', { tab: ED.tab });
};

// ================= BUSTINE =================
const keyOwnersUnlocked = () => ['leo', ...save.beaten.map(k => k.replace(/\d$/, ''))];
const unlockedKeys = () => ALL_IDS.filter(id => CARDS[id].rarity === 'K' && keyOwnersUnlocked().includes(CARDS[id].owner));
const buyable = id => CARDS[id].rarity !== 'Z' && (CARDS[id].rarity !== 'K' || unlockedKeys().includes(id));
// garanzia: se nelle ultime 6 bustine non è uscita una X-Rara, la 7ª ne contiene una
function rollPack(kind, col) {
  const ids = rollPack0(kind, col), st = save.story;
  if (ids.some(id => CARDS[id].rarity === 'X' || CARDS[id].rarity === 'Z')) st.pity = 0;
  else if ((st.pity || 0) + 1 >= PITY) { const pool = ALL_IDS.filter(id => CARDS[id].rarity === 'X' && inCol(id, col)); ids[ids.length - 1] = pool[Math.floor(Math.random() * pool.length)]; st.pity = 0; }
  else st.pity = (st.pity || 0) + 1;
  return ids;
}
// col: se indicato, solo carte di quel colore (bicolore comprese)
const inCol = (id, col) => !col || colorsOf(CARDS[id]).includes(col);
function rollPack0(kind, col) {
  const pick = r => { let pool = ALL_IDS.filter(id => CARDS[id].rarity === r && inCol(id, col)); if (!pool.length) pool = ALL_IDS.filter(id => CARDS[id].rarity === r); return pool[Math.floor(Math.random() * pool.length)]; };
  const keys = unlockedKeys().filter(id => inCol(id, col)), R = Math.random;
  const last = (k, x) => { const r = R(); return keys.length && r < k ? keys[Math.floor(R() * keys.length)] : r < k + x ? pick('X') : pick('R'); };
  if (kind === 'X') return [pick('C'), pick('C'), pick('C'), R() < .35 ? pick('R') : pick('C'), pick('X')];
  if (kind === 'S') return [pick('C'), pick('C'), pick('C'), R() < .7 ? pick('R') : pick('C'), last(.06, .18)];
  // carte Zodiaco: rarissime, solo nei pacchetti Oro (3%) e Leggendari (8%), al posto dell'ultima carta
  const zod = p => { if (R() >= p) return null; let z = ALL_IDS.filter(id => CARDS[id].rarity === 'Z' && inCol(id, col)); if (!z.length) z = ALL_IDS.filter(id => CARDS[id].rarity === 'Z'); return z[Math.floor(R() * z.length)]; };
  if (kind === 'G') return [pick('C'), pick('C'), pick('R'), pick('R'), zod(.03) || last(.10, .35)];
  if (kind === 'L') return [pick('C'), pick('R'), pick('R'), pick('X'), zod(.08) || last(.20, .30)];
  return [pick('C'), pick('C'), pick('C'), R() < .35 ? pick('R') : pick('C'), last(.04, .08)];
}
const GOALS = [
  ['g1', 'Prima vittoria', 'Vinci una partita', 100, s => s.wins >= 1],
  ['g2', 'Combattente', 'Vinci 10 partite', 200, s => s.wins >= 10],
  ['g3', 'Veterano', 'Vinci 50 partite', 600, s => s.wins >= 50],
  ['g4', 'Campione', 'Vinci 150 partite', 1500, s => s.wins >= 150],
  ['g5', 'Vittoria perfetta', 'Vinci senza perdere vite', 150, s => s.perfect >= 1],
  ['g6', 'Imbattibile', 'Vinci 10 partite senza perdere vite', 500, s => s.perfect >= 10],
  ['g7', 'Prova di forza', 'Vinci 5 partite a difficoltà difficile', 300, s => s.hardWins >= 5],
  ['g8', 'Cacciatore', 'Distruggi 50 spiriti avversari', 250, s => s.destroyed >= 50],
  ['g9', 'Sterminatore', 'Distruggi 300 spiriti avversari', 800, s => s.destroyed >= 300],
  ['g10', 'Fusione', 'Unisci 10 Brave', 200, s => s.braves >= 10],
  ['g11', 'Cambio di guardia', 'Usa 5 magie Cambio', 200, s => s.changes >= 5],
  ['g12', 'Colpi a segno', 'Togli 100 vite agli avversari', 300, s => s.lives >= 100],
  ['g13', 'Sei colori', 'Vinci con mazzi di tutti e sei i colori', 600, s => s.colors.length >= 6],
  ['g14', 'Collezionista', 'Possiedi 100 carte diverse nella storia', 300, () => Object.keys(save.story.coll).length >= 100],
  ['g15', 'Grande collezionista', 'Possiedi 250 carte diverse nella storia', 800, () => Object.keys(save.story.coll).length >= 250],
  ['g16', 'Custode delle chiavi', 'Possiedi 5 carte chiave', 500, () => Object.keys(save.story.coll).filter(id => CARDS[id] && CARDS[id].rarity === 'K').length >= 5],
  ['g17', 'Eroe di Vael', "Completa l'Atto I della storia", 1000, () => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].every(i => save.story.done.includes(i))],
  ['g19', 'Erede del Portatore', "Completa l'Atto II della storia", 1500, () => [11, 12, 13, 14, 15].every(i => save.story.done.includes(i))],
  ['g18', 'Gran Maestro', 'Vinci il torneo', 500, () => save.tour.stage >= TOURNAMENT.length],
];
function goalsHTML() {
  const s = save.stats;
  return `<p class="mute">Gli obiettivi danno Cristalli una sola volta, appena li raggiungi (serve una storia iniziata). Ogni giorno la prima vittoria dà ◆ 50 in più; ogni vittoria senza perdere vite ◆ 30 in più.</p>
    <div class="list">${GOALS.map(([id, name, desc, r]) => { const ok = s.goals.includes(id); return `<div class="item ${ok ? '' : 'locked'}" style="opacity:${ok ? 1 : .8}"><div><h3>${ok ? '✓ ' : ''}${name}</h3><span class="mute" style="font-size:14px">${desc}</span></div><span class="gems">◆ ${r}</span></div>`; }).join('')}</div>`;
}
// aggiorna le statistiche e assegna bonus e obiettivi; restituisce le righe da mostrare
function afterGame(win, cfg, startLife, endLife, deckIds) {
  const s = save.stats, lines = [];
  if (win) {
    s.wins++; if (cfg.level === 'hard' || cfg.level === 'expert') s.hardWins++;
    const perfect = endLife >= startLife; if (perfect) s.perfect++;
    const col = deckIds && deckIds.length ? Object.entries(deckIds.reduce((m, id) => (m[CARDS[id].color] = (m[CARDS[id].color] || 0) + 1, m), {})).sort((x, y) => y[1] - x[1])[0][0] : null;
    if (col && !s.colors.includes(col)) s.colors.push(col);
    const base = Math.round((WIN[cfg.level] || (String(cfg.level).startsWith('casual') ? 55 : WIN.normal)) * (cfg.half ? .5 : 1));
    if (earn(base)) lines.push(`Vittoria: +${base}`);
    if (perfect && earn(30)) lines.push('Vittoria senza perdere vite: +30');
    const today = new Date().toISOString().slice(0, 10);
    if (s.daily !== today && save.story.started) { s.daily = today; earn(50); lines.push('Prima vittoria del giorno: +50'); }
    if (cfg.bonus && earn(cfg.bonus)) lines.push(`${cfg.bonusLabel}: +${cfg.bonus}`);
  }
  lines.push(...checkGoals());
  persist(); return lines;
}
function checkGoals() {
  const out = [];
  if (!save.story.started) return out;
  for (const [id, name, , r, f] of GOALS) if (!save.stats.goals.includes(id) && f(save.stats)) { save.stats.goals.push(id); earn(r); out.push(`Obiettivo «${name}»: +${r}`); }
  return out;
}
// premi in attesa di essere mostrati nella schermata premio (cristalli guadagnati e pacchetti ricevuti)
let rewardQ = { cr: 0, packs: [] }, rewardBusy = false;
function earn(n) { if (!save.story.started || !n) return 0; save.story.crystals = (save.story.crystals || 0) + n; rewardQ.cr += n; persist(); return n; }
// copie necessarie ai mazzi della storia (non si possono vendere)
function reserved(id) { return Math.max(0, ...save.story.decks.map(d => d.ids.filter(x => x === id).length)); }
function grantPacks(n, x = 0, kind = 'N', quiet = false) { for (let i = 0; i < n; i++) { const k = i < x ? 'X' : kind; save.story.packs.push(k); if (!quiet) rewardQ.packs.push(k); } persist(); }
const PACK_LOOK = { N: ['#3a7bff', 'Bustina'], S: ['#c8d4e6', 'Pacchetto Argento'], G: ['#f5c84a', 'Pacchetto Oro'], L: ['#c47bff', 'Pacchetto Leggendario'], X: ['#ff7af0', 'Bustina speciale'] };
// schermata premio: cristalli che si contano e pacchetti che cadono, poi i cristalli volano verso il contatore; un tocco salta
async function showRewards() {
  if (rewardBusy || (!rewardQ.cr && !rewardQ.packs.length)) return;
  rewardBusy = true;
  const q = rewardQ; rewardQ = { cr: 0, packs: [] };
  const packs = q.packs.map((k0, i) => { const k = packKind(k0); const [c, n] = PACK_LOOK[k] || PACK_LOOK.N; const nm = k === 'N' ? 'Bustina' : (PACKS[k] || {}).name || n;
    return `<div class="rwpack" style="--pc:${c};--d:${300 + i * 180}ms"><div class="rwp"><span>✦</span></div><small>${esc(nm)}</small></div>`; }).join('');
  const html = `<div class="rwglow"></div><div class="rwbox"><div class="rwtitle">Premi ottenuti!</div>
    ${q.cr ? `<div class="rwcr"><span class="rwgem">◆</span><b id="rwNum">0</b><small>cristalli</small></div>` : ''}
    ${packs ? `<div class="rwpacks">${packs}</div>${q.packs.length > 1 ? `<div class="mute" style="font-size:13px;margin-top:4px">${q.packs.length} pacchetti da aprire</div>` : ''}` : ''}</div>`;
  const dur = 1900 + q.packs.length * 180;
  const p = fxOverlay('rwov', html, dur);
  if (q.cr) { const el = document.getElementById('rwNum'), t0 = performance.now(), D = ms(900);
    const step = t => { const k = Math.min(1, (t - t0) / D); if (el && el.isConnected) { el.textContent = Math.round(q.cr * (1 - Math.pow(1 - k, 3))).toLocaleString('it-IT'); if (k < 1) requestAnimationFrame(step); } }; requestAnimationFrame(step); }
  await p;
  // cristalli che volano verso il contatore visibile (menu o negozio)
  const tgt = [...document.querySelectorAll('#resCr, #shopGems')].find(e => e.offsetParent);
  if (q.cr && tgt) {
    const r = tgt.getBoundingClientRect(), n = Math.min(12, 4 + Math.round(q.cr / 50));
    for (let i = 0; i < n; i++) { const g = document.createElement('div'); g.className = 'rwfly'; g.textContent = '◆';
      g.style.left = innerWidth / 2 + (Math.random() - .5) * 120 + 'px'; g.style.top = innerHeight / 2 + (Math.random() - .5) * 80 + 'px'; document.body.appendChild(g);
      setTimeout(() => { g.style.transform = `translate(${r.left + r.width / 2 - parseFloat(g.style.left)}px,${r.top + r.height / 2 - parseFloat(g.style.top)}px) scale(.6)`; g.style.opacity = '.2'; }, 30 + i * 45);
      setTimeout(() => g.remove(), ms(700) + i * 45 + 100); }
    setTimeout(() => { tgt.classList.remove('bump'); void tgt.offsetWidth; tgt.classList.add('bump'); }, ms(650));
  }
  rewardBusy = false;
}
// voci dei pacchetti: 'N' = premio (colore da scegliere all'apertura), 'N:red' = di un colore, 'N:std' = standard
const packKind = e => String(e).split(':')[0], packCol = e => { const c = String(e).split(':')[1]; return c && c !== 'std' ? c : null; };
const packName = e => { const k = packKind(e), c = packCol(e), base = k === 'X' ? 'Bustina speciale' : (PACKS[k] || PACKS.N).name; return c ? `${base} ${COLORS[c].it}` : base; };
function choosePackColor(kind, left) {
  const base = kind === 'X' ? 'Bustina speciale (X-Rara garantita)' : (PACKS[kind] || PACKS.N).name;
  return new Promise(res => modal(`<h2>${esc(base)}</h2><p class="mute">Scegli che pacchetto aprire: standard (tutti i colori) o con le carte di un solo colore (bicolore comprese).${left ? ` Altri pacchetti da aprire dopo questo: ${left}.` : ''}</p>
    <div class="pcgrid"><button class="pcopt std" data-pc="std"><b>Standard</b><span>Tutti i colori</span></button>${COLS.map(c => `<button class="pcopt" data-pc="${c}" style="--cc:${COLORS[c].hex}"><i></i><b>${COLORS[c].it}</b><span>${ALL_IDS.filter(id => inCol(id, c)).length} carte</span></button>`).join('')}</div>`,
    (box, close) => box.querySelectorAll('[data-pc]').forEach(b => b.onclick = () => { close(); res(b.dataset.pc); })));
}
async function openPacks(back) {
  await showRewards();
  while (save.story.packs.length) {
    let entry = save.story.packs[0];
    if (!String(entry).includes(':')) { entry = packKind(entry) + ':' + await choosePackColor(packKind(entry), save.story.packs.length - 1); }
    save.story.packs.shift();
    const kind = packKind(entry), col = packCol(entry);
    const ids = rollPack(kind, col);
    ids.forEach(id => save.story.coll[id] = (save.story.coll[id] || 0) + 1);
    persist();
    await new Promise(res => {
      show('pack');
      $('packTitle').textContent = (kind === 'X' ? packName(entry) + ': X-Rara garantita' : packName(entry)) + (ids.some(id => CARDS[id].rarity === 'K') ? ' · carta chiave!' : '') + (ids.some(id => CARDS[id].rarity === 'Z') ? ' · carta Zodiaco!' : '');
      $('packRow').innerHTML = ids.map((id, i) => `<div class="flip${CARDS[id].rarity === 'Z' ? ' zflip' : ''}" tabindex="0" role="button" aria-label="Scopri la carta ${i + 1}"><div class="bk">✦</div><div class="fr">${fullCard(CARDS[id], { count: save.story.coll[id] })}</div></div>`).join('');
      // prima tocco: scopre la carta; tocco su una carta già scoperta: la mostra ingrandita (testo completo)
      $('packRow').querySelectorAll('.flip').forEach((f, i) => { f.onclick = () => { if (f.classList.contains('open')) zoom(CARDS[ids[i]]); else f.classList.add('open'); }; f.onkeydown = e => { if (e.key === 'Enter') f.click(); }; });
      $('packDone').textContent = save.story.packs.length ? `Apri la prossima (${save.story.packs.length})` : 'Continua';
      $('packDone').onclick = async () => {
        const closed = [...$('packRow').querySelectorAll('.flip:not(.open)')];
        if (closed.length) { for (const f of closed) { f.classList.add('open'); await sleep(140); } await sleep(500); }
        res();
      };
    });
  }
  show(back || 'story');
}
$('openPacks').onclick = () => openPacks('story');

// ================= NEGOZIO =================
let shopTab = 'packs'; const shopF = {};
function renderShop(tab) {
  if (tab) shopTab = tab;
  const st = save.story;
  for (const t of ['packs', 'single', 'sell', 'goals', 'look']) if ($('sh-' + t)) $('sh-' + t).className = shopTab === t ? 'main' : '';
  $('shopGems').textContent = `◆ ${st.crystals || 0} Cristalli`;
  if (!st.started) { $('shopBody').innerHTML = `<div class="item"><span>Il negozio usa la collezione della storia: scegli prima il colore iniziale.</span><button class="main" data-go="story">Vai alla storia</button></div>`; $('shopF').innerHTML = ''; return; }
  if (shopTab === 'packs') {
    $('shopF').innerHTML = '';
    const keys = unlockedKeys();
    $('shopBody').innerHTML = `<p class="mute">Garanzia: X-Rara sicura entro <b>${PITY - (st.pity || 0)}</b> bustin${PITY - (st.pity || 0) === 1 ? 'a' : 'e'} (si azzera quando ne trovi una).</p><div class="list">${Object.entries(PACKS).map(([k, p]) => `<div class="item pack${k}"><div><h3>${p.name}</h3><span class="mute" style="font-size:14px">${p.desc}${keys.length ? '' : ' (le carte chiave escono dopo aver sbloccato un personaggio)'}</span></div>
      <div class="row"><button data-buy="${k}" ${st.crystals >= p.price ? '' : 'disabled'}>Compra · ◆ ${p.price}</button></div></div>`).join('')}
      <div class="item"><div><h3>Bustine di colore</h3><span class="mute" style="font-size:14px">Come la Bustina, ma solo carte di un colore (bicolore comprese).</span></div><div class="row pcbuy">${COLS.map(c => `<button data-buyc="${c}" style="--cc:${COLORS[c].hex}" ${st.crystals >= COLOR_PACK_PRICE ? '' : 'disabled'} title="Bustina ${COLORS[c].it}"><i></i>${COLORS[c].it} · ◆ ${COLOR_PACK_PRICE}</button>`).join('')}</div></div>
      <div class="item"><div><h3>Dove si vincono i pacchetti</h3><span class="mute" style="font-size:14px">${DROP_NOTE}</span></div></div>
      ${st.packs.length ? `<div class="item"><span>Pacchetti da aprire: ${st.packs.length}</span><button class="main" id="shopOpen">Apri (${st.packs.length})</button></div>` : ''}
      <div class="item"><div><h3>Prezzi delle carte singole</h3><span class="mute" style="font-size:14px">Comune ◆ ${PRICE.C} · Rara ◆ ${PRICE.R} · X-Rara ◆ ${PRICE.X} · Chiave ◆ ${PRICE.K}. Vendita: Comune ◆ ${SELL.C} · Rara ◆ ${SELL.R} · X-Rara ◆ ${SELL.X} · Chiave ◆ ${SELL.K}.</span></div></div>
      <div class="item"><div><h3>Carte chiave sbloccate: ${keys.length}/${ALL_IDS.filter(id => CARDS[id].rarity === 'K').length}</h3><span class="mute" style="font-size:14px">Si sbloccano battendo i personaggi della storia; quelle di Leo sono disponibili da subito.</span></div></div></div>`;
    return;
  }
  if (shopTab === 'goals') { $('shopF').innerHTML = ''; $('shopBody').innerHTML = goalsHTML(); return; }
  if (shopTab === 'look') { $('shopF').innerHTML = ''; $('shopBody').innerHTML = lookShopHTML(); return; }
  filterUI($('shopF'), shopF, drawShop); drawShop();
}
function drawShop() {
  const st = save.story;
  if (shopTab === 'single') {
    const ids = applyFilter(ALL_IDS, shopF).filter(buyable);
    $('shopBody').innerHTML = `<div class="grid">${ids.map(id => `<div class="shopc">${fullCard(CARDS[id], { count: st.coll[id] || 0 })}<button data-one="${id}" ${st.crystals >= PRICE[CARDS[id].rarity] ? '' : 'disabled'}>Compra · ◆ ${PRICE[CARDS[id].rarity]}</button></div>`).join('') || '<p class="mute">Nessuna carta.</p>'}</div>`;
  } else {
    const ids = applyFilter(ALL_IDS, shopF).filter(id => st.coll[id]);
    const extra = Object.keys(st.coll).reduce((s, id) => s + Math.max(0, st.coll[id] - Math.max(maxCopies(id), reserved(id))) * SELL[CARDS[id].rarity], 0);
    $('shopBody').innerHTML = `<div class="row" style="margin-bottom:12px"><button class="main" id="sellExtra" ${extra ? '' : 'disabled'}>Vendi tutte le copie oltre la terza · ◆ ${extra}</button><span class="mute" style="font-size:14px">Le copie usate nei mazzi della storia non si possono vendere.</span></div>
      <div class="grid">${ids.map(id => { const free = st.coll[id] - reserved(id); return `<div class="shopc">${fullCard(CARDS[id], { count: st.coll[id] })}<button data-sell="${id}" ${free > 0 ? '' : 'disabled'}>${free > 0 ? `Vendi 1 · ◆ ${SELL[CARDS[id].rarity]}` : 'Usata nei mazzi'}</button></div>`; }).join('') || '<p class="mute">Nessuna carta con questi filtri.</p>'}</div>`;
  }
}
$('shopTabs').onclick = e => { const b = e.target.closest('button'); if (b && b.id.startsWith('sh-')) renderShop(b.id.slice(3)); };
$('shopBody').onclick = async e => {
  const b = e.target.closest('button'); const st = save.story;
  if (!b) { const c = e.target.closest('[data-cid]'); if (c) zoom(CARDS[c.dataset.cid]); return; }
  if (b.dataset.buy) { const p = PACKS[b.dataset.buy]; if (st.crystals >= p.price) { st.crystals -= p.price; grantPacks(1, 0, b.dataset.buy + ':std', true); renderShop(); } }
  if (b.dataset.buyc) { if (st.crystals >= COLOR_PACK_PRICE) { st.crystals -= COLOR_PACK_PRICE; grantPacks(1, 0, 'N:' + b.dataset.buyc, true); renderShop(); } }
  if (b.id === 'shopOpen') openPacks('shop');
  if (b.dataset.one) { const id = b.dataset.one, p = PRICE[CARDS[id].rarity]; if (st.crystals >= p) { st.crystals -= p; st.coll[id] = (st.coll[id] || 0) + 1; persist(); renderShop(); } }
  if (b.dataset.sell) { const id = b.dataset.sell; if (st.coll[id] - reserved(id) > 0) { st.coll[id]--; if (!st.coll[id]) delete st.coll[id]; st.crystals += SELL[CARDS[id].rarity]; persist(); renderShop(); } }
  if (b.id === 'sellExtra') {
    const plan = Object.keys(st.coll).map(id => [id, Math.max(0, st.coll[id] - Math.max(maxCopies(id), reserved(id)))]).filter(x => x[1]);
    const tot = plan.reduce((s, [id, n]) => s + n * SELL[CARDS[id].rarity], 0);
    if (await confirmBox(`Vendere ${plan.reduce((s, x) => s + x[1], 0)} copie oltre la terza per ◆ ${tot}?`, 'Vendi')) { for (const [id, n] of plan) st.coll[id] -= n; st.crystals += tot; persist(); }
    renderShop();
  }
};

// ================= STORIA =================
const COLOR_DESC = {
  red: 'Draghi e bestie di fuoco: distruggono gli spiriti con pochi BP.', purple: 'Spettri e non morti: tolgono i core agli avversari.',
  green: 'Bestie e insetti: core extra ed esaurimento degli avversari.', white: 'Macchine e golem: difese solide e ritorno in mano.',
  yellow: 'Angeli e fate: pescano carte, potenziano e curano.', blue: 'Abissi e giganti: svuotano il mazzo e indeboliscono.',
};
const STARTER_ART = { red: 'r05', purple: 'p05', green: 'g05', white: 'w05', yellow: 'y05', blue: 'b05' };
function renderStory() {
  const st = save.story;
  $('openPacks').style.display = st.packs.length ? '' : 'none';
  $('openPacks').textContent = `Apri bustine (${st.packs.length})`;
  if (!st.started) {
    $('storyBody').innerHTML = `<p style="font-size:17px;max-width:70ch">Un ragazzo trova una carta luminosa nella soffitta del nonno e si risveglia nel mondo di Vael, dove i colori stanno scomparendo. Scegli il colore del tuo primo mazzo: riceverai 40 carte e potrai sbloccarne altre vincendo.</p>
      <div class="colorpick">${COLS.map(c => `<button style="--c:${COLORS[c].hex}" data-start="${c}">${cardArt(CARDS[STARTER_ART[c]])}<b>${COLORS[c].it} · ${FAMN[c]}</b><span>${COLOR_DESC[c]}</span></button>`).join('')}</div>`;
    return;
  }
  const doneN = st.done.length;
  $('storyBody').innerHTML = `<p class="mute"><span class="gems">◆ ${save.story.crystals || 0} Cristalli</span> · Mazzo in uso: <b style="color:var(--ink)">${esc(st.decks[st.active]?.name || '—')}</b> · Carte diverse possedute: ${Object.keys(st.coll).length}/${ALL_IDS.length} · Capitoli completati: ${doneN}/${CHAPTERS.length}</p>
    <div class="list">${CHAPTERS.map(ch => (ch.id === 1 ? '<h3 class="acth">Atto I · Le Cronache di Vael</h3>' : ch.id === 25 ? `<h3 class="acth">Atto III · La Tessitrice dei Varchi${st.done.includes(24) ? '' : ' <span class="mute" style="font-size:13px">(si apre finendo i Racconti di Vael)</span>'}</h3>` : ch.id === 16 ? `<h3 class="acth">Racconti di Vael${st.done.includes(15) ? '' : ' <span class="mute" style="font-size:13px">(si aprono finendo l\'Atto II)</span>'}</h3>` : ch.id === 11 ? `<h3 class="acth">Atto II · Il passato di Leo${st.done.includes(10) ? '' : ' <span class="mute" style="font-size:13px">(si apre finendo l\'Atto I)</span>'}</h3>` : '') + (() => {
      const done = st.done.includes(ch.id), open = ch.id === 1 || st.done.includes(ch.id - 1);
      const foe = CHARS[ch.foe.replace(/\d$/, '')];
      return `<div class="item ${open ? '' : 'locked'}"><div class="who">${portrait(foe)}<div><span class="mute" style="font-size:13px">Capitolo ${ch.id} · ${esc(ch.place)}</span><h3>${esc(ch.title)}</h3>
        <span class="mute" style="font-size:14px">${open ? `Sfidante: ${esc(foe.name)} · ${DIFF_IT[ch.diff]}${ch.rules ? ` · ${ch.rules.life} vite${ch.rules.foe && ch.rules.foe.life ? ` (avversario ${ch.rules.foe.life})` : ''}` : ''}${ch.reward === 'X' ? ' · premio X-Rara' : ''}` : 'Completa il capitolo precedente'}</span>${open && bossText(ch.rules) ? `<span class="boss">Boss: ${bossText(ch.rules)}</span>` : ''}</div></div>
        <div class="row">${done ? '<span class="pill" style="color:var(--ok);border-color:var(--ok)">Completato</span>' : ''}<button class="${open && !done ? 'main' : ''}" data-ch="${ch.id}" ${open ? '' : 'disabled'}>${done ? 'Rigioca' : 'Gioca'}</button></div></div>`;
    })()).join('')}</div>
    <div class="row" style="margin-top:16px"><button class="danger" id="resetStory">Ricomincia la storia da capo</button></div>`;
}
$('storyBody').onclick = async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.start) {
    const c = b.dataset.start, deck = starterDeck(c), coll = {};
    deck.forEach(id => coll[id] = (coll[id] || 0) + 1);
    Object.assign(save.story, { started: true, color: c, done: [], coll, decks: [{ name: `Mazzo iniziale ${COLORS[c].it}`, ids: deck }], active: 0, packs: [] });
    persist(); renderStory();
  }
  if (b.dataset.ch) playChapter(CHAPTERS.find(c => c.id === +b.dataset.ch));
  if (b.id === 'resetStory' && await confirmBox('Ricominciare la storia? Perdi collezione, mazzi della storia e progressi del torneo.', 'Ricomincia')) {
    save.story = blankSave().story; save.tour = blankSave().tour; save.beaten = []; persist(); renderStory();
  }
};
// v25: regole speciali dei boss (Atto III)
function bossText(r) {
  const f = r && r.foe; if (!f) return '';
  const t = [];
  if (f.nexus && CARDS[f.nexus]) t.push(`parte con il Nexus «${CARDS[f.nexus].name}» in campo`);
  if (f.core) t.push(`riceve ${f.core} core in più a ogni turno`);
  if (f.draw) t.push(`pesca ${f.draw} carta in più a ogni turno`);
  if (f.bp) t.push(`i suoi spiriti hanno +${fmtBP(f.bp)} BP`);
  return t.join(' · ');
}
function storyDeck() {
  const d = save.story.decks[save.story.active];
  if (!d || validate(d.ids, 'story').length) return null;
  return d.ids;
}
async function dialog(ch, lines) {
  show('dialog');
  $('scene').innerHTML = `<div class="place">Capitolo ${ch.id} · ${esc(ch.place)}</div><h2>${esc(ch.title)}</h2>`;
  for (const [who, text] of lines) {
    const c = CHARS[who], left = who === 'leo' || who === 'mira';
    const box = $('dbox');
    box.className = 'dbox' + (left ? '' : ' right');
    box.innerHTML = `<div class="pt">${portrait(c)}</div><div><div class="sp">${esc(c.name)}</div><div class="tl" id="tl"></div><div class="nx">Clicca o premi Invio per continuare</div></div>`;
    box.focus();
    let skip = false, done = false;
    const advance = new Promise(res => { box.onclick = () => { if (done) res(); else skip = true; }; box.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); box.onclick(); } }; });
    const tl = $('tl');
    for (let i = 1; i <= text.length; i++) { if (skip) { tl.textContent = text; break; } tl.textContent = text.slice(0, i); await sleep(ms(16)); }
    done = true;
    await advance;
  }
}
async function playChapter(ch) {
  const mine = storyDeck();
  if (!mine) { await confirmBox('Il mazzo della storia non è valido. Sistemalo in «Mazzi».', 'Ok'); return; }
  await dialog(ch, ch.intro);
  const foe = CHARS[ch.foe.replace(/\d$/, '')];
  const firstTime = !save.story.done.includes(ch.id);
  if (bossText(ch.rules)) setTimeout(() => toast('Boss: ' + bossText(ch.rules)), 600);
  const win = await startGame({ mine, foe: RIVAL_DECKS[ch.foe](), foeName: foe.name, level: ch.diff, rules: ch.rules, mode: 'story', deckName: (save.story.decks[save.story.active] || {}).name, bonus: firstTime ? (ch.reward === 'X' ? 300 : 150) : 0, bonusLabel: 'Primo completamento del capitolo' });
  if (win == null) return show('story');
  if (win) {
    const first = !save.story.done.includes(ch.id);
    if (first) save.story.done.push(ch.id);
    if (!save.beaten.includes(ch.foe)) save.beaten.push(ch.foe);
    if (first) { for (const k of STORY_PACKS(ch)) grantPacks(1, 0, k); if (ch.reward === 'X') grantPacks(1, 1); }
    else { save.story.replayWins = (save.story.replayWins || 0) + 1; if (save.story.replayWins % REPLAY_EVERY === 0) grantPacks(1); }
    persist();
    await dialog(ch, ch.outro);
    await openPacks('story');
  } else {
    await dialog(ch, [[ch.foe.replace(/\d$/, ''), 'Non è bastato. Torna quando sarai più forte!'], ['mira', 'Ripensa al mazzo e riprova: possiamo farcela.']]);
    show('story');
  }
}

// ================= TORNEO =================
function renderTour() {
  const t = save.tour;
  if (!save.story.started) { $('tourBody').innerHTML = `<div class="item"><span>Il torneo usa il mazzo e la collezione della storia. Scegli prima il colore iniziale.</span><button class="main" data-go="story">Vai alla storia</button></div>`; return; }
  $('tourBody').innerHTML = `<p class="mute">Vittorie totali: ${t.wins}. Ogni vittoria dà una bustina; il campione finale dà una X-Rara. Se perdi, puoi ritentare la stessa tappa.</p>
    <div class="list">${TOURNAMENT.map((s, i) => `<div class="item ${i > t.stage ? 'locked' : ''}"><div><span class="mute" style="font-size:13px">Tappa ${i + 1}</span><h3>${esc(s.name)}</h3>
      <span class="row mute" style="font-size:14px"><span class="dots6">${s.colors.map(c => `<i style="--c:${COLORS[c].hex}"></i>`).join('')}</span>${FAMN[s.colors[0]]} e ${FAMN[s.colors[1]]} · ${DIFF_IT[s.diff]}${s.rules ? ` · ${s.rules.life} vite` : ''}</span></div>
      <div class="row">${i < t.stage ? '<span class="pill" style="color:var(--ok);border-color:var(--ok)">Superata</span>' : ''}${i === t.stage ? `<button class="main" data-st="${i}">Combatti</button>` : ''}</div></div>`).join('')}</div>
    ${t.stage >= TOURNAMENT.length ? `<div class="item" style="margin-top:12px"><b>Sei il campione di Vael!</b><button class="main" id="tourReset">Ricomincia il torneo</button></div>` : ''}`;
}
$('tourBody').onclick = async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'tourReset') { save.tour.stage = 0; persist(); renderTour(); return; }
  if (b.dataset.st == null) return;
  const s = TOURNAMENT[+b.dataset.st], mine = storyDeck();
  if (!mine) { await confirmBox('Il mazzo della storia non è valido. Sistemalo in «Mazzi».', 'Ok'); return; }
  const champ = +b.dataset.st === TOURNAMENT.length - 1;
  const win = await startGame({ mine, foe: presetDeck(s.colors), foeName: s.name, level: s.diff, rules: s.rules, mode: 'tour', deckName: (save.story.decks[save.story.active] || {}).name, bonus: champ ? 500 : 0, bonusLabel: 'Campione del torneo' });
  if (win == null) return show('tour');
  if (win) { const i = +b.dataset.st; save.tour.stage++; save.tour.wins++; grantPacks(1, 0, TOUR_PACK(i)); if (s.reward === 'X') grantPacks(1, 1); persist(); if (save.story.packs.length) await openPacks('tour'); else show('tour'); }
  else show('tour');
};

// ================= SALVATAGGIO SU FILE =================
// Esporta tutto il salvataggio in un file .json e lo reimporta (copia di sicurezza o passaggio a un altro dispositivo).
function exportSave() {
  const json = JSON.stringify({ game: 'arena-degli-spiriti', version: GAME_VERSION, at: new Date().toISOString(), save }, null, 1);
  const name = `arena-salvataggio-${new Date().toISOString().slice(0, 10)}.json`;
  const blob = new Blob([json], { type: 'application/json' }), file = typeof File === 'function' ? new File([blob], name, { type: 'application/json' }) : null;
  // su iPad il foglio di condivisione permette «Salva in File»; altrove si scarica il file
  if (file && navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file], title: name }).catch(() => {});
  const url = URL.createObjectURL(blob), aEl = document.createElement('a'); aEl.href = url; aEl.download = name; document.body.appendChild(aEl); aEl.click(); aEl.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
}
function importSaveFile(file) {
  return new Promise(res => { const r = new FileReader(); r.onload = () => { try { const o = JSON.parse(r.result); const s = o && o.game === 'arena-degli-spiriti' ? o.save : o; if (!s || typeof s !== 'object' || !s.story) throw 0; res(s); } catch (e) { res(null); } }; r.onerror = () => res(null); r.readAsText(file); });
}
async function saveMenu() {
  const st = save.story, n = (save.games || []).length;
  await modal(`<h2>Salvataggio</h2><p class="mute">Il gioco salva da solo su questo dispositivo. Qui puoi farne una copia su file o caricarne una.</p>
    <div class="list">
      <div class="item"><div><b>Esporta salvataggio</b><div class="mute" style="font-size:13px">Storia ${st.started ? `iniziata (${st.done.length} capitoli), ${Object.keys(st.coll).length} carte diverse, ${st.crystals || 0} cristalli` : 'non iniziata'} · ${save.free.decks.length} mazzi liberi · ${n} partite registrate. Su iPad scegli «Salva in File».</div></div><button class="main" id="svExp">Esporta</button></div>
      <div class="item"><div><b>Importa salvataggio</b><div class="mute" style="font-size:13px">Sostituisce i progressi attuali con quelli del file. Prima viene scaricata una copia di quelli attuali.</div></div><button id="svImp">Importa</button><input type="file" id="svFile" accept="application/json,.json" hidden></div>
    </div><p class="mute" style="font-size:12px">Versione del gioco ${GAME_VERSION}</p><div class="row"><button id="mNo">Chiudi</button></div>`,
    (box, close) => {
      $('mNo').onclick = () => close();
      $('svExp').onclick = () => exportSave();
      $('svImp').onclick = () => $('svFile').click();
      $('svFile').onchange = async () => {
        const f = $('svFile').files[0]; if (!f) return;
        const s = await importSaveFile(f);
        if (!s) { toast('Il file non è un salvataggio di Arena degli Spiriti.'); return; }
        close();
        if (!(await confirmBox(`Caricare il salvataggio «${f.name}»? I progressi attuali verranno sostituiti (ne scarico prima una copia).`, 'Carica'))) return;
        exportSave();
        save = mergeSave(s); persist(); toast('Salvataggio caricato.'); show('home');
      };
    });
}

// ================= MODALITÀ SVILUPPATORE =================
// Nascosta: 5 tocchi sul titolo entro 3 secondi, poi il codice. Prima di attivarla si salva una copia dei progressi.
const DEV_CODE = 'PALLE';
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.classList.add('out'), 2200); setTimeout(() => d.remove(), 2700); }
{ let taps = [];
  $('gameTitle').addEventListener('click', () => { const now = Date.now(); taps = [...taps.filter(t => now - t < 3000), now]; if (taps.length >= 5) { taps = []; devOpen(); } });
}
async function devOpen() {
  if (!save.devOk) {
    const ok = await modal(`<h2>Codice sviluppatore</h2><p class="mute">Inserisci il codice per sbloccare le opzioni.</p><input id="devCode" autocomplete="off" autocapitalize="characters" spellcheck="false" style="font-size:18px;padding:8px 10px;width:100%;max-width:280px"><p class="warn" id="devErr" style="display:none">Codice errato.</p><div class="row" style="margin-top:12px"><button class="main" id="mYes">Sblocca</button><button id="mNo">Annulla</button></div>`,
      (box, close) => { const go = () => { if ($('devCode').value.trim().toUpperCase() === DEV_CODE) close(true); else $('devErr').style.display = ''; };
        $('mYes').onclick = go; $('devCode').onkeydown = e => { if (e.key === 'Enter') go(); }; $('mNo').onclick = () => close(false); setTimeout(() => $('devCode').focus(), 50); });
    if (!ok) return;
    save.devOk = true; persist();
  }
  const bk = save.devBackup;
  await modal(`<h2>Opzioni sviluppatore</h2>
    <div class="list">
      <div class="item"><div><b>Sblocca tutto</b><div class="mute" style="font-size:13px">Storia finita (tutti i capitoli e i personaggi battuti), 3 copie di tutte le carte, cristalli al massimo (999.999). Prima viene salvata una copia dei progressi attuali.</div></div><button class="main" id="devAll">Sblocca</button></div>
      <div class="item"><div><b>Ripristina i progressi</b><div class="mute" style="font-size:13px">${bk ? `Torna ai progressi salvati il ${esc(bk.date)}.` : 'Nessuna copia salvata.'}</div></div><button id="devBack" ${bk ? '' : 'disabled'}>Ripristina</button></div>
      <div class="item"><div><b>Nascondi le opzioni</b><div class="mute" style="font-size:13px">Alla prossima apertura servirà di nuovo il codice.</div></div><button id="devLock">Blocca</button></div>
    </div><div class="row" style="margin-top:12px"><button id="mNo">Chiudi</button></div>`,
    (box, close) => {
      $('mNo').onclick = () => close();
      $('devAll').onclick = () => { devUnlockAll(); close(); };
      $('devBack').onclick = () => { devRestore(); close(); };
      $('devLock').onclick = () => { save.devOk = false; persist(); close(); };
    });
  refreshCurrent();
}
function devUnlockAll() {
  if (!save.devBackup) save.devBackup = { date: new Date().toLocaleString('it-IT'), story: JSON.parse(JSON.stringify(save.story)), beaten: [...save.beaten], tour: { ...save.tour }, stats: JSON.parse(JSON.stringify(save.stats)) };
  const st = save.story;
  if (!st.started) { const c = 'red', deck = starterDeck(c); Object.assign(st, { started: true, color: c, decks: [{ name: `Mazzo iniziale ${COLORS[c].it}`, ids: deck }], active: 0, packs: [] }); }
  st.done = CHAPTERS.map(ch => ch.id);
  for (const id of Object.keys(CARDS)) st.coll[id] = Math.max(3, st.coll[id] || 0);
  st.crystals = 999999;
  save.beaten = [...new Set([...save.beaten, ...Object.keys(RIVAL_DECKS)])];
  persist(); toast('Modalità sviluppatore: tutto sbloccato.');
}
function devRestore() {
  const b = save.devBackup; if (!b) return;
  save.story = b.story; save.beaten = b.beaten; save.tour = b.tour; save.stats = b.stats; save.devBackup = null;
  persist(); toast('Progressi ripristinati.');
}

// ================= STATISTICHE =================
const MODE_IT = { story: 'Storia', tour: 'Torneo delle Sei Terre', cup: 'Coppa', free: 'Sfida libera', daily: 'Sfida del giorno', draft: 'Draft', puzzle: 'Enigmi', tutorial: 'Tutorial' };
function recordGame(win, cfg) {
  if (!G || cfg.mode === 'puzzle' || cfg.mode === 'tutorial') return;
  const cols = deckColors(cfg.mine);
  save.games = save.games || [];
  save.games.push({ ml: G.P(HUMAN).maxLife, d: new Date().toISOString().slice(0, 10), m: cfg.mode || 'free', deck: cfg.deckName || cols.map(c => COLORS[c].it).join('/'), cols, foe: cfg.foeName, lv: cfg.level, w: win ? 1 : 0, t: G.turn, f: G.first === HUMAN ? 1 : 0, life: G.P(HUMAN).life, p: [...new Set(playedIds)] });
  if (save.games.length > 300) save.games = save.games.slice(-300);
  persist();
  missionsOnGame(save.games[save.games.length - 1], playedIds);
  { const dm = dayMissionsOnGame(save.games[save.games.length - 1]); if (dm.length) setTimeout(() => dm.forEach(t => toast(t)), 1500); }
  HOOK.game.forEach(f => { try { f(win, cfg, playedIds); } catch (e) { console.error(e); } });
}
function renderStats() {
  const gs = save.games || [], el = $('statsBody');
  if (!gs.length) { el.innerHTML = '<p class="mute">Ancora nessuna partita registrata: le statistiche compaiono dopo la prima partita (gli enigmi e il tutorial non contano).</p>'; HOOK.stats.forEach(f => f(el)); return; }
  const pct = (w, n) => n ? Math.round(100 * w / n) + '%' : '—';
  const group = (key, label, minN = 1) => { const m = {}; for (const g of gs) { const k = key(g); if (k == null) continue; (m[k] = m[k] || { n: 0, w: 0, t: 0 }); m[k].n++; m[k].w += g.w; m[k].t += g.t; }
    const rows = Object.entries(m).filter(([, v]) => v.n >= minN).sort((x, y) => y[1].n - x[1].n);
    if (!rows.length) return '';
    return `<h3>${label}</h3><table class="stt"><tr><th></th><th>Partite</th><th>Vittorie</th><th>Turni medi</th></tr>${rows.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v.n}</td><td><span class="bar" style="--p:${Math.round(100 * v.w / v.n)}%"></span>${pct(v.w, v.n)}</td><td>${(v.t / v.n).toFixed(1)}</td></tr>`).join('')}</table>`; };
  const W = gs.reduce((s, g) => s + g.w, 0), first = gs.filter(g => g.f), second = gs.filter(g => !g.f);
  // carte giocate: quante partite e con quale percentuale di vittoria
  const cm = {}; for (const g of gs) for (const id of g.p || []) { if (!CARDS[id]) continue; (cm[id] = cm[id] || { n: 0, w: 0 }); cm[id].n++; cm[id].w += g.w; }
  const cards = Object.entries(cm).filter(([, v]) => v.n >= 3).sort((x, y) => y[1].n - x[1].n).slice(0, 15);
  el.innerHTML = `<div class="statgrid">
      <div class="kpi"><b>${gs.length}</b><span>partite</span></div><div class="kpi"><b>${pct(W, gs.length)}</b><span>vittorie</span></div>
      <div class="kpi"><b>${pct(first.reduce((s, g) => s + g.w, 0), first.length)}</b><span>quando inizi (${first.length})</span></div><div class="kpi"><b>${pct(second.reduce((s, g) => s + g.w, 0), second.length)}</b><span>quando giochi per secondo (${second.length})</span></div>
      <div class="kpi"><b>${(gs.reduce((s, g) => s + g.t, 0) / gs.length).toFixed(1)}</b><span>turni medi</span></div></div>
    ${group(g => MODE_IT[g.m] || g.m, 'Per modalità')}${group(g => DIFF_IT[g.lv] || g.lv, 'Per difficoltà')}${group(g => g.deck, 'Per mazzo')}${group(g => g.foe, 'Per avversario', 2)}
    ${cards.length ? `<h3>Carte che giochi di più</h3><table class="stt"><tr><th></th><th>Partite</th><th>Vittorie</th></tr>${cards.map(([id, v]) => `<tr><td><span class="cardlink" data-cid="${id}">${esc(CARDS[id].name)}</span></td><td>${v.n}</td><td><span class="bar" style="--p:${Math.round(100 * v.w / v.n)}%"></span>${pct(v.w, v.n)}</td></tr>`).join('')}</table>` : ''}
    <p class="mute" style="font-size:13px">Sono tenute le ultime 300 partite (enigmi e tutorial esclusi). Le partite abbandonate non sono registrate.</p>
    <div class="row"><button class="ghost" id="statsReset">Azzera le statistiche</button></div>`;
  HOOK.stats.forEach(f => { try { f(el); } catch (e) { console.error(e); } });
}
$('statsBody').onclick = async e => {
  const c = e.target.closest('.cardlink'); if (c) return zoom(CARDS[c.dataset.cid]);
  if (e.target.id === 'statsReset' && await confirmBox('Azzerare tutte le statistiche delle partite?', 'Azzera')) { save.games = []; persist(); renderStats(); }
};

// ================= TUTORIAL =================
function tutorialTip() {
  if (!tutOn || !G || G.winner != null) return '';
  const me = G.P(HUMAN), mine = G.active === HUMAN;
  if (G.flashWindow === HUMAN && G.preBlock) return 'Evocazione Lampo: prima di decidere il blocco puoi evocare uno spirito con [Evocazione Lampo] (pulsante «Evoca» sulla carta). Poi premi «Continua».';
  if (G.flashWindow === HUMAN) return 'Finestra Flash: durante una battaglia puoi usare le magie con [Flash] (pulsante «Flash» sulla carta). Se non ti servono, premi «Continua».';
  if (!mine) return "È il turno dell'avversario. Se attacca, potrai scegliere se bloccare con uno spirito pronto: vince il BP più alto, a parità si distruggono entrambi. Se non blocchi perdi vite.";
  if (G.phase === 'main') {
    const sp = G.spirits(HUMAN);
    if (!sp.length) return 'Evoca uno spirito: tocca «Evoca» sotto una carta in mano. Si paga con i core della Riserva (in alto a sinistra); i simboli dei colori che hai in campo riducono il costo.';
    const canLv = sp.some(c => { const lv = c.def.levels, l = G.level(c); return lv && l < lv.length && lv[l].core - c.cores <= me.reserve; });
    if (me.reserve > 0 && canLv) return 'Hai core in Riserva: con «+◆» li metti su uno spirito. Più core = livello più alto, più BP e abilità che si attivano (le icone spente diventano accese).';
    if (me.hand.some(c => G.canPlay(HUMAN, c))) return 'Puoi ancora giocare carte dalla mano. Le magie si usano con «Usa». Quando hai finito, premi «Fase d\'attacco».';
    return 'Hai finito la fase principale: premi «Fase d\'attacco».';
  }
  if (G.phase === 'attack') {
    if (G.turn === 1) return 'Nel primo turno della partita non si attacca: premi «Fine turno».';
    if (G.spirits(HUMAN).some(c => G.canAttack(HUMAN, c))) return "Premi «Attacca» sotto uno spirito: l'avversario può bloccare. Se non blocca perde 1 vita per ogni simbolo dello spirito. Togli tutte le vite per vincere!";
    return 'Nessuno spirito può più attaccare: premi «Fine turno».';
  }
  return '';
}
async function startTutorial() {
  const intro = [
    ['Benvenuto nell\'Arena', 'In questa partita guidata impari le basi. Vince chi toglie tutte le vite all\'avversario (o se l\'avversario non può più pescare).'],
    ['I core', 'I core (◆) sono la tua risorsa: con quelli della Riserva paghi le carte e alzi il livello degli spiriti. Ogni turno ne ricevi uno in più e quelli spesi tornano.'],
    ['Il turno', 'Ogni turno: pesca, fase principale (giochi carte e sposti core), fase d\'attacco. Durante le battaglie si aprono le finestre Flash.'],
    ['Pronto?', 'Giochi con un mazzo rosso contro un avversario facile. Segui i suggerimenti in basso: puoi abbandonare quando vuoi.'],
  ];
  for (let i = 0; i < intro.length; i++) {
    const ok = await modal(`<h2>${intro[i][0]}</h2><p>${intro[i][1]}</p><p class="mute">${i + 1} / ${intro.length}</p><div class="row"><button class="main" id="mYes">${i < intro.length - 1 ? 'Avanti' : 'Inizia la partita'}</button><button id="mNo">Esci</button></div>`,
      (box, close) => { $('mYes').onclick = () => close(true); $('mNo').onclick = () => close(false); $('mYes').focus(); });
    if (!ok) return;
  }
  const win = await startGame({ mine: starterDeck('red'), foe: starterDeck('green'), foeName: 'Allenatore Bram', level: 'easy', tutorial: true, noReward: true, mode: 'tutorial' });
  if (win != null) { if (!save.tutDone) { save.tutDone = true; persist(); } }
  show('home');
}

// ================= ENIGMI =================
function renderPuz() {
  const done = save.puz || [];
  $('puzBody').innerHTML = `<p class="mute">Ogni enigma è una posizione già pronta: devi togliere tutte le vite all'avversario <b>in questo turno</b>. Premi al primo completamento: 60 cristalli, e una Bustina ogni 3 enigmi risolti${save.story.started ? '' : ' (i premi arrivano quando avrai iniziato la storia)'}. Risolti: ${done.length}/${PUZZLES.length}.</p>
    <div class="list">${PUZZLES.map(z => `<div class="item"><div><span class="mute" style="font-size:13px">Enigma ${z.id} · ${'★'.repeat(z.diff)}${'☆'.repeat(5 - z.diff)}</span><h3>${esc(z.name)}</h3><span class="mute" style="font-size:13px">Vite avversarie: ${z.foe.life} · Riserva: ${z.me.reserve} core</span></div>
      <div class="row">${done.includes(z.id) ? '<span class="pill" style="color:var(--ok);border-color:var(--ok)">Risolto</span>' : ''}<button class="main" data-puz="${z.id}">${done.includes(z.id) ? 'Rigioca' : 'Gioca'}</button></div></div>`).join('')}</div>`;
}
$('tutGo').onclick = () => startTutorial();
$('saveGo').onclick = () => saveMenu();
$('puzBody').onclick = async e => {
  const b = e.target.closest('[data-puz]'); if (!b) return;
  const z = PUZZLES.find(x => x.id === +b.dataset.puz);
  const go = await modal(`<h2>Enigma ${z.id}: ${esc(z.name)}</h2><p>Togli all'avversario le sue ${z.foe.life} vite in questo turno.</p><p class="mute">Suggerimento: ${esc(z.hint)}</p><div class="row"><button class="main" id="mYes">Inizia</button><button id="mNo">Annulla</button></div>`,
    (box, close) => { $('mYes').onclick = () => close(true); $('mNo').onclick = () => close(false); $('mYes').focus(); });
  if (!go) return;
  const win = await startGame({ mine: [], foe: [], foeName: 'Enigma', level: 'normal', puzzle: z, noReward: true, mode: 'puzzle',
    onEnd: w => { const out = []; if (!w) return out; save.puz = save.puz || [];
      if (!save.puz.includes(z.id)) { save.puz.push(z.id); if (earn(60)) out.push('Primo completamento: +60'); if (save.story.started && save.puz.length % 3 === 0) { grantPacks(1); out.push(`${save.puz.length} enigmi risolti: una Bustina in regalo`); } persist(); }
      return out; } });
  if (win && save.story.packs.length) await openPacks('puz'); else show('puz');
};

// ================= SFIDA DEL GIORNO =================
const DAILY_RULES = [
  { name: 'Battaglia breve', desc: 'Si parte con 6 vite a testa.', rules: { life: 6 } },
  { name: 'Riserva ricca', desc: 'Si parte con 6 core in Riserva.', rules: { reserve: 6 } },
  { name: 'Mano piena', desc: 'Si parte con 6 carte in mano.', rules: { hand: 6 } },
  { name: 'Assedio lungo', desc: 'Si parte con 10 vite a testa.', rules: { life: 10 } },
  { name: 'Pochi core', desc: 'Si parte con 3 core in Riserva.', rules: { reserve: 3 } },
  { name: 'Tutto o niente', desc: '5 vite e 6 core in Riserva.', rules: { life: 5, reserve: 6 } },
];
const today = () => new Date().toISOString().slice(0, 10);
function dailyOf(date) {
  let h = 7; for (const ch of date) h = Math.imul(h ^ ch.charCodeAt(0), 2654435761) >>> 0;
  const k = COMPETITIVE[h % COMPETITIVE.length], r = DAILY_RULES[(h >>> 8) % DAILY_RULES.length], name = CUP_NAMES[(h >>> 4) % CUP_NAMES.length];
  return { k, r, name: `${name}, sfidante del giorno` };
}
// v25: Sfida del giorno — regola a rotazione, il tuo mazzo o il mazzo del giorno, premio extra al primo tentativo, serie di giorni
const DAILY_X = [
  { name: 'Piccoli ma tanti', desc: 'Mazzi solo con carte di costo 3 o meno.', rules: {}, ok: id => CARDS[id].cost <= 3 },
  { name: 'Colore puro', desc: 'Mazzi di un solo colore.', rules: {}, deck: ids => deckColors(ids).length === 1 },
  { name: 'Doppia ricarica', desc: 'Tutti ricevono 1 core in più a ogni turno.', rules: { me: { core: 1 }, foe: { core: 1 } } },
  { name: 'Pensieri veloci', desc: 'Tutti pescano 1 carta in più a ogni turno.', rules: { me: { draw: 1 }, foe: { draw: 1 } } },
  { name: 'Giganti', desc: 'Tutti gli spiriti hanno +1.000 BP.', rules: { me: { bp: 1000 }, foe: { bp: 1000 } } },
  { name: 'Niente magie', desc: 'Mazzi senza magie.', rules: {}, ok: id => CARDS[id].type !== 'magic' },
  { name: 'Boss del giorno', desc: "L'avversario ha 1 core in più a ogni turno, tu 2 vite in più.", rules: { me: { life: 10 }, foe: { core: 1 } } },
];
const DAILY_ALL = [...DAILY_RULES, ...DAILY_X];
function dailyOf2(date) {
  let h = 7; for (const ch of date) h = Math.imul(h ^ ch.charCodeAt(0), 2654435761) >>> 0;
  const k = COMPETITIVE[h % COMPETITIVE.length], r = DAILY_ALL[(h >>> 8) % DAILY_ALL.length], name = CUP_NAMES[(h >>> 4) % CUP_NAMES.length];
  const cols = [COLS[(h >>> 12) % 6]]; if (!(r.deck) && (h >>> 16) % 2) { const c2 = COLS[(h >>> 20) % 6]; if (c2 !== cols[0]) cols.push(c2); }
  return { k, r, name: `${name}, sfidante del giorno`, cols };
}
const dailyOkDeck = (r, ids) => (!r.ok || ids.every(r.ok)) && (!r.deck || r.deck(ids));
// mazzo del giorno: uguale per tutti, rispetta la regola
function dailyDeck(d) {
  const pool = ALL_IDS.filter(id => { const c = CARDS[id]; return (c.colors || [c.color]).every(x => d.cols.includes(x)) && c.rarity !== 'Z' && (!d.r.ok || d.r.ok(id)); });
  return bestDeck(pool, { avail: id => maxCopies(id) });
}
function dailyFoeDeck(d) {
  if (!d.r.ok && !d.r.deck) return competitiveDeck(d.k.id);
  const cols = deckColors(competitiveDeck(d.k.id)).slice(0, d.r.deck ? 1 : 2);
  const pool = ALL_IDS.filter(id => { const c = CARDS[id]; return (c.colors || [c.color]).every(x => cols.includes(x)) && c.rarity !== 'Z' && (!d.r.ok || d.r.ok(id)); });
  return bestDeck(pool, { avail: id => maxCopies(id) });
}
function renderDaily() {
  const d = dailyOf2(today()), done = save.dailyDone === today(), tries = save.dailyTry && save.dailyTry.d === today() ? save.dailyTry.n : 0;
  const sk = save.dstreak || { last: '', n: 0 }, yest = new Date(Date.now() - 864e5).toISOString().slice(0, 10), streak = sk.last === today() || sk.last === yest ? sk.n : 0;
  const ch = cupChoices('free').concat(save.story.started ? cupOwnDecks('story').map(x => ({ key: 's' + x.i, name: x.d.name + ' (storia)', ids: () => [...x.d.ids] })) : []).filter(x => dailyOkDeck(d.r, x.ids()));
  const dd = dailyDeck(d);
  $('dailyBody').innerHTML = `<div class="item"><div><span class="mute" style="font-size:13px">${today()} · Difficile</span><h3>${esc(d.name)}</h3><span class="mute">Regola di oggi: <b>${esc(d.r.name)}</b> (${esc(d.r.desc)})</span></div>
    <div>${done ? '<span class="pill" style="color:var(--ok);border-color:var(--ok)">Premio di oggi già vinto</span>' : `<span class="pill">Premio: 150 ◆ e una Bustina${tries ? '' : ' · +100 ◆ se vinci al primo tentativo'}</span>`}</div></div>
    <div class="item"><div><b>Serie di giorni: ${streak}</b><div class="mute" style="font-size:13px">Vinci la sfida in giorni consecutivi: 3 giorni di fila → Pacchetto Argento, 7 giorni → Pacchetto Oro (poi si riparte). Tentativi oggi: ${tries}.</div></div></div>
    <div class="list">
      <div class="item"><div><b>Con il tuo mazzo</b><div class="mute" style="font-size:13px">${ch.length ? 'Solo i mazzi che rispettano la regola di oggi.' : 'Nessuno dei tuoi mazzi rispetta la regola di oggi: usa il mazzo del giorno.'}</div></div>
        <div class="row">${ch.length ? `<select id="dMine">${ch.map(x => `<option value="${x.key}">${esc(x.name)}</option>`).join('')}</select><button class="main" id="dGo">Sfida</button>` : ''}</div></div>
      <div class="item"><div><b>Con il mazzo del giorno</b><div class="mute" style="font-size:13px">Uguale per tutti: ${d.cols.map(c => COLORS[c].it).join('/')}, scelto per la regola di oggi.</div></div><div class="row"><button id="dSee">Vedi</button><button class="main" id="dGo2">Sfida</button></div></div>
    </div>
    <p class="mute" style="font-size:13px">La sfida cambia ogni giorno. Puoi rigiocarla quante volte vuoi, ma il premio si vince una volta al giorno${save.story.started ? '' : ' (serve aver iniziato la storia)'}.</p>`;
  const go = async (ids, name) => {
    save.dailyTry = { d: today(), n: tries + 1 }; persist();
    const first = tries === 0;
    await startGame({ mine: ids, foe: dailyFoeDeck(d), foeName: d.name, level: 'hard', rules: d.r.rules, noReward: true, mode: 'daily', deckName: name,
      onEnd: w => { if (!w || save.dailyDone === today() || !save.story.started) return []; save.dailyDone = today(); earn(150); grantPacks(1); const out = ['Sfida del giorno: +150 e una Bustina'];
        if (first) { earn(100); out.push('Vinta al primo tentativo: +100'); }
        const s0 = save.dstreak || { last: '', n: 0 }, n = s0.last === yest ? s0.n + 1 : 1; save.dstreak = { last: today(), n: n >= 7 ? 0 : n };
        if (n === 3) { grantPacks(1, 0, 'S'); out.push('Serie di 3 giorni: Pacchetto Argento'); } if (n >= 7) { grantPacks(1, 0, 'G'); out.push('Serie di 7 giorni: Pacchetto Oro!'); }
        persist(); return out; } });
    if (save.story.packs.length && save.dailyDone === today()) await openPacks('daily'); else show('daily');
  };
  if ($('dGo')) $('dGo').onclick = () => { const c = ch.find(x => x.key === $('dMine').value); if (c) go(c.ids(), c.name); };
  $('dGo2').onclick = () => go([...dd], 'Mazzo del giorno');
  $('dSee').onclick = () => viewDeck({ name: 'Mazzo del giorno', ids: dd, colors: d.cols });
}

// ================= DRAFT =================
const DRAFT_COST = 300, DRAFT_MIN = 20, DRAFT_ROUNDS = 20, DRAFT_DECK = 40;
// un turno del draft: 3 carte diverse (mai una quarta copia di una carta già presa)
function draftOffer(have, guide) {
  const out = []; let guard = 0;
  while (out.length < 3 && guard++ < 80) { const p = rollPack0('N', guide && out.length < 2 ? guide : undefined), id = p[Math.floor(Math.random() * p.length)];
    if (out.includes(id) || have.filter(x => x === id).length >= 3) continue; out.push(id); }
  return out;
}
// scelta automatica di 2 carte su 3: valore della carta + coerenza con i colori già presi
function draftChoose(offer, have) {
  const cnt = {}; have.forEach(id => (CARDS[id].colors || [CARDS[id].color]).forEach(c => cnt[c] = (cnt[c] || 0) + 1));
  const top = Object.entries(cnt).sort((x, y) => y[1] - x[1]).slice(0, 2).map(x => x[0]), w = Math.min(1, have.length / 8);
  const sc = id => (CARD_RATING[id] || .5) + ((CARDS[id].colors || [CARDS[id].color]).some(c => top.includes(c)) ? .7 * w : 0);
  return [...offer].sort((x, y) => sc(y) - sc(x)).slice(0, 2);
}
function draftOppDeck() { const have = []; for (let r = 0; r < DRAFT_ROUNDS; r++) have.push(...draftChoose(draftOffer(have), have)); return have; }
function draftAutoDeck(pool) {
  const ids = [...pool].sort((x, y) => (CARD_RATING[y] || .5) - (CARD_RATING[x] || .5));
  // si tengono i 2 colori più presenti tra le carte migliori, poi le carte migliori di quei colori
  const cnt = {}; ids.slice(0, 18).forEach(id => (CARDS[id].colors || [CARDS[id].color]).forEach(c => cnt[c] = (cnt[c] || 0) + 1));
  const cols = Object.entries(cnt).sort((x, y) => y[1] - x[1]).slice(0, 2).map(x => x[0]);
  const inC = id => (CARDS[id].colors || [CARDS[id].color]).some(c => cols.includes(c));
  let deck = ids.filter(inC); if (deck.length < 22) deck = deck.concat(ids.filter(id => !inC(id))).slice(0, 22);
  return deck.slice(0, Math.max(DRAFT_MIN, Math.min(26, deck.length)));
}
function renderDraft() {
  const d = save.draft, body = $('draftBody'), st = save.story;
  if (!st.started) { body.innerHTML = `<div class="item"><span>Le carte del draft finiscono nella collezione della storia: inizia prima la storia.</span><button class="main" data-go="story">Vai alla storia</button></div>`; return; }
  if (!d) {
    const free = save.draftFree !== today();
    body.innerHTML = `<p class="mute">${DRAFT_ROUNDS} turni: a ogni turno ti vengono offerte 3 carte e ne prendi 2. Alla fine le ${DRAFT_DECK} carte scelte sono il tuo mazzo, e affronti 3 avversari che hanno fatto lo stesso. Le carte prese restano nella tua collezione. Premi: 50 cristalli per vittoria, e con 3 vittorie su 3 un Pacchetto Argento.</p>
      <div class="item"><div><b>${free ? 'Il draft di oggi è gratis' : `Ingresso: ${DRAFT_COST} cristalli`}</b><div class="mute" style="font-size:13px">${free ? 'Il prossimo, fino a domani, costerà ' + DRAFT_COST + ' cristalli.' : 'Domani il primo draft torna gratis. Hai ' + (st.crystals || 0) + ' cristalli.'}</div></div>
      <button class="main" id="drStart" ${free || (st.crystals || 0) >= DRAFT_COST ? '' : 'disabled'}>Inizia il draft</button></div>`;
    return;
  }
  if (d.stage === 'pick' && d.turn === 7 && !d.guide) {
    const cnt = {}; d.deck.forEach(id => (CARDS[id].colors || [CARDS[id].color]).forEach(c => cnt[c] = (cnt[c] || 0) + 1));
    body.innerHTML = `<div class="item col"><h3>Scegli il colore guida</h3><p class="mute">Da qui alla fine del draft, in ogni turno 2 delle 3 carte offerte saranno di questo colore.</p>
      <div class="row" style="flex-wrap:wrap">${COLS.map(c => `<button data-guide="${c}" style="border-color:${COLORS[c].hex}"><span class="dot" style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${COLORS[c].hex};margin-right:6px"></span>${COLORS[c].it} <span class="mute">(${cnt[c] || 0} prese)</span></button>`).join('')}</div></div>`;
    return;
  }
  if (d.stage === 'pick') {
    const cnt = {}; d.deck.forEach(id => (CARDS[id].colors || [CARDS[id].color]).forEach(c => cnt[c] = (cnt[c] || 0) + 1));
    const ty = t => d.deck.filter(id => CARDS[id].type === t).length;
    body.innerHTML = `<div class="drhead"><div><b>Turno ${d.turn + 1} di ${DRAFT_ROUNDS}</b> · scegli 2 carte su 3</div>
        <div class="drbar"><i style="width:${Math.round(100 * d.turn / DRAFT_ROUNDS)}%"></i></div>
        <div class="mute" style="font-size:13px">Prese: <b>${d.deck.length}</b>/${DRAFT_DECK} · ${Object.entries(cnt).sort((x, y) => y[1] - x[1]).map(([c, n]) => `<span class="dot" style="background:${COLORS[c].hex}"></span>${n}`).join(' ') || 'nessun colore ancora'} · Spiriti ${ty('spirit')} · Magie ${ty('magic')} · Brave ${ty('brave')} · Nexus ${ty('nexus')}</div></div>
      <div class="droffer">${d.offer.map((id, i) => `<div class="drc pick ${d.sel.includes(i) ? 'in' : ''}" data-dp="${i}">${fullCard(CARDS[id])}<span class="drn">${d.sel.includes(i) ? 'Scelta' : 'Tocca per sceglierla'}</span></div>`).join('')}</div>
      <div class="row" style="justify-content:center"><button id="drAuto2">Scegli per me</button><button class="main" id="drTake" ${d.sel.length === 2 ? '' : 'disabled'}>Prendi le 2 carte</button><button id="drView">Guarda le carte prese</button></div>`;
    return;
  }
  if (d.stage === 'build') {
    const inDeck = id => d.deck.filter(x => x === id).length, uniq = [...new Set(d.pool)].sort((x, y) => CARDS[x].color.localeCompare(CARDS[y].color) || CARDS[x].cost - CARDS[y].cost);
    body.innerHTML = `<p>Scegli le carte del mazzo: tocca una carta per aggiungerla o toglierla. Nel mazzo: <b>${d.deck.length}</b> (minimo ${DRAFT_MIN}).</p>
      <div class="row"><button id="drAuto">Scegli per me</button><button id="drClear">Svuota</button><button class="main" id="drGo" ${d.deck.length >= DRAFT_MIN ? '' : 'disabled'}>Conferma il mazzo</button></div>
      <div class="grid drgrid">${uniq.map(id => { const n = d.pool.filter(x => x === id).length, k = inDeck(id); return `<div class="drc ${k ? 'in' : ''}" data-dr="${id}">${fullCard(CARDS[id], { count: n > 1 ? n : undefined })}<span class="drn">${k ? `Nel mazzo: ${k}/${n}` : 'Fuori'}</span></div>`; }).join('')}</div>`;
    return;
  }
  // fase degli incontri
  const next = d.round < 3 ? d.opps[d.round] : null;
  body.innerHTML = `<p class="mute">Il tuo mazzo: ${d.deck.length} carte · ${deckColors(d.deck).map(c => COLORS[c].it).join(', ')} · Vittorie: <b>${d.wins}</b> su ${d.round}</p>
    <div class="list">${d.opps.map((o, i) => `<div class="item ${i === d.round ? 'mine' : ''}"><div><span class="mute" style="font-size:13px">Incontro ${i + 1}</span><h3>${esc(o.name)}</h3><span class="mute" style="font-size:13px">${deckColors(o.deck).map(c => COLORS[c].it).join(', ')}</span></div>
      <div>${d.res[i] != null ? `<span class="pill" style="${d.res[i] ? 'color:var(--ok);border-color:var(--ok)' : ''}">${d.res[i] ? 'Vinto' : 'Perso'}</span>` : i === d.round ? '<button class="main" id="drPlay">Gioca</button>' : ''}</div></div>`).join('')}</div>
    ${next ? '' : `<div class="item" style="margin-top:12px"><b>Draft concluso: ${d.wins} vittori${d.wins === 1 ? 'a' : 'e'} su 3.</b><button class="main" id="drEnd">Chiudi il draft</button></div>`}
    <div class="row" style="margin-top:10px"><button id="drView">Guarda il tuo mazzo</button>${next ? '<button class="ghost" id="drQuit">Abbandona il draft</button>' : ''}</div>`;
}
$('draftBody').onclick = async e => {
  const st = save.story, d = save.draft, t = e.target;
  const card = t.closest('[data-dr]');
  const gd = t.closest('[data-guide]');
  if (gd && d && d.stage === 'pick') { d.guide = gd.dataset.guide; d.offer = draftOffer(d.deck, d.guide); d.sel = []; persist(); renderDraft(); return; }
  const dp = t.closest('[data-dp]');
  if (dp && d && d.stage === 'pick') { const i = +dp.dataset.dp; if (d.sel.includes(i)) d.sel = d.sel.filter(x => x !== i); else { d.sel.push(i); if (d.sel.length > 2) d.sel.shift(); } persist(); renderDraft(); return; }
  if (card && d && d.stage === 'build') { const id = card.dataset.dr, n = d.pool.filter(x => x === id).length, k = d.deck.filter(x => x === id).length;
    if (k < n) d.deck.push(id); else d.deck = d.deck.filter(x => x !== id); persist(); renderDraft(); return; }
  const b = t.closest('button'); if (!b) return;
  if (b.id === 'drStart') {
    const free = save.draftFree !== today();
    if (!free) { if ((st.crystals || 0) < DRAFT_COST) return; st.crystals -= DRAFT_COST; } else save.draftFree = today();
    const names = cupShuffle([...CUP_NAMES]);
    const opps = [0, 1, 2].map(i => ({ name: names[i], deck: draftOppDeck() }));
    save.draft = { stage: 'pick', turn: 0, offer: draftOffer([]), sel: [], deck: [], opps, round: 0, wins: 0, res: [] }; persist();
    renderDraft(); return;
  }
  if (b.id === 'drAuto2' && d && d.stage === 'pick') { const ch = draftChoose(d.offer, d.deck); d.sel = ch.map(id => d.offer.indexOf(id)); persist(); renderDraft(); return; }
  if (b.id === 'drTake' && d && d.stage === 'pick' && d.sel.length === 2) {
    const got = d.sel.map(i => d.offer[i]); d.deck.push(...got); got.forEach(id => st.coll[id] = (st.coll[id] || 0) + 1);
    d.turn++; d.sel = [];
    if (d.turn >= DRAFT_ROUNDS) { d.stage = 'play'; d.offer = []; persist(); renderDraft();
      await modal(`<h2>Il tuo mazzo da ${d.deck.length} carte è pronto</h2><p class="mute">Tutte le carte prese sono nella collezione. Ora affronta i 3 avversari.</p><div class="row" style="margin-top:12px"><button class="main" id="mYes">Avanti</button></div>`, (box, close) => { $('mYes').onclick = () => close(); });
      return; }
    d.offer = d.turn === 7 && !d.guide ? [] : draftOffer(d.deck, d.guide); persist(); renderDraft(); window.scrollTo({ top: 0, behavior: 'smooth' }); return;
  }
  if (b.id === 'drAuto') { d.deck = draftAutoDeck(d.pool); persist(); renderDraft(); return; }
  if (b.id === 'drClear') { d.deck = []; persist(); renderDraft(); return; }
  if (b.id === 'drGo') { if (d.deck.length >= DRAFT_MIN) { d.stage = 'play'; persist(); renderDraft(); } return; }
  if (b.id === 'drView') return viewDeck({ name: 'Mazzo del draft', colors: deckColors(d.deck), ids: d.deck });
  if (b.id === 'drQuit') { if (await confirmBox('Abbandonare il draft? Le carte restano nella collezione, gli incontri non giocati sono persi.', 'Abbandona')) { save.draft = null; persist(); renderDraft(); } return; }
  if (b.id === 'drEnd') { save.draft = null; persist(); if (save.story.packs.length) await openPacks('draft'); renderDraft(); return; }
  if (b.id === 'drPlay') {
    const o = d.opps[d.round];
    const win = await startGame({ mine: [...d.deck], foe: o.deck, foeName: o.name, level: 'normal', noReward: true, mode: 'draft', deckName: 'Mazzo del draft',
      onEnd: w => { const out = []; if (w) { earn(50); out.push('Vittoria nel draft: +50'); } return out; } });
    if (win == null) { show('draft'); return; }
    d.res[d.round] = win ? 1 : 0; if (win) d.wins++; d.round++;
    if (d.round === 3 && d.wins >= 2) grantPacks(1, 0, d.wins === 3 ? 'S' : 'N');
    persist(); show('draft');
  }
};

// ================= MISSIONI SETTIMANALI =================
// 5 missioni a settimana (scelte dalla data del lunedì); premi alla consegna; tutte e 5: Pacchetto Oro
const weekId = () => { const d = new Date(), t = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()), day = (new Date(t).getUTCDay() + 6) % 7; return new Date(t - day * 864e5).toISOString().slice(0, 10); };
const cnt = (ids, f) => ids.filter(id => CARDS[id] && f(CARDS[id])).length;
const MISSIONS = {
  win: { n: 5, txt: () => 'Vinci 5 partite', rw: 'N', inc: g => g.w },
  winCol: { n: 3, txt: c => `Vinci 3 partite con un mazzo ${COLORS[c].it}`, rw: 'N', col: true, inc: (g, ids, c) => g.w && (g.cols || []).includes(c) },
  winHard: { n: 2, txt: () => 'Vinci 2 partite a difficoltà Difficile o Esperto', rw: 200, inc: g => g.w && (g.lv === 'hard' || g.lv === 'expert') },
  magic: { n: 12, txt: () => 'Usa 12 magie', rw: 150, inc: (g, ids) => cnt(ids, d => d.type === 'magic') },
  brave: { n: 4, txt: () => 'Gioca 4 Brave', rw: 150, inc: (g, ids) => cnt(ids, d => d.type === 'brave') },
  nexus: { n: 3, txt: () => 'Schiera 3 Nexus', rw: 100, inc: (g, ids) => cnt(ids, d => d.type === 'nexus') },
  rare: { n: 6, txt: () => 'Gioca 6 X-Rare, carte chiave o Zodiaco', rw: 150, inc: (g, ids) => cnt(ids, d => d.rarity === 'X' || d.rarity === 'K' || d.rarity === 'Z') },
  perfect: { n: 1, txt: () => 'Vinci una partita senza perdere vite', rw: 200, inc: g => g.w && g.life >= (g.ml || 8) },
  fast: { n: 2, txt: () => 'Vinci 2 partite entro il turno 12', rw: 150, inc: g => g.w && g.t <= 12 },
  modes: { n: 2, txt: () => 'Vinci 2 partite tra Torre, Sfide dei personaggi, Coppa e Draft', rw: 'N', inc: g => g.w && ['tower', 'challenge', 'cup', 'draft'].includes(g.m) },
};
function weekMissions() {
  const id = weekId();
  if (!save.week || save.week.id !== id) {
    let h = 9; for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 2654435761) >>> 0;
    const R = () => { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0; return (h >>> 0) / 4294967296; };
    const keys = Object.keys(MISSIONS).filter(k => k !== 'win').sort(() => R() - .5).slice(0, 2);
    save.week = { id, list: ['win', ...keys].map(k => ({ k, c: MISSIONS[k].col ? COLS[Math.floor(R() * 6)] : null, p: 0, done: false })), bonus: false };
    persist();
  }
  return save.week;
}
function missionsOnGame(g, ids) {
  if (!g) return; const w = weekMissions(); let changed = false;
  for (const m of w.list) { if (m.done) continue; const M = MISSIONS[m.k], v = +M.inc(g, ids || [], m.c) || 0; if (v) { m.p = Math.min(M.n, m.p + v); changed = true; }
    if (m.p >= M.n) { m.done = true; if (save.story.started) { if (typeof M.rw === 'number') earn(M.rw); else grantPacks(1, 0, M.rw); } } }
  if (!w.bonus && w.list.every(m => m.done)) { w.bonus = true; if (save.story.started) grantPacks(1, 0, 'G'); }
  if (changed) persist();
}
// v25: 3 missioni giornaliere (premi in cristalli ◆ ed Essenza ◈)
const DMIS = {
  win1: { n: 1, txt: () => 'Vinci 1 partita', cr: 60, es: 15, inc: g => g.w },
  win2: { n: 2, txt: () => 'Vinci 2 partite', cr: 100, es: 25, inc: g => g.w },
  play3: { n: 3, txt: () => 'Gioca 3 partite', cr: 60, es: 15, inc: () => 1 },
  sum: { n: 8, txt: () => 'Evoca 8 spiriti', cr: 50, es: 15, inc: (g, m) => m.sum },
  mag: { n: 4, txt: () => 'Usa 4 magie', cr: 50, es: 15, inc: (g, m) => m.mag },
  flash: { n: 2, txt: () => 'Usa 2 magie durante una battaglia (Flash)', cr: 70, es: 20, inc: (g, m) => m.flash },
  des: { n: 5, txt: () => 'Distruggi 5 spiriti avversari', cr: 60, es: 15, inc: (g, m) => m.des },
  nex: { n: 1, txt: () => 'Distruggi o togli di mezzo 1 Nexus avversario', cr: 80, es: 25, inc: (g, m) => m.nex },
  life: { n: 8, txt: () => "Togli 8 vite all'avversario", cr: 60, es: 15, inc: (g, m) => m.life },
  blk: { n: 4, txt: () => 'Blocca 4 attacchi', cr: 50, es: 15, inc: (g, m) => m.blk },
  brave: { n: 1, txt: () => 'Unisci un Brave a uno spirito', cr: 60, es: 20, inc: (g, m) => m.brave },
  col: { n: 1, txt: c => `Vinci con un mazzo ${COLORS[c].it}`, cr: 80, es: 20, col: true, inc: (g, m, c) => g.w && (g.cols || []).includes(c) },
};
const DMIS_BONUS = { cr: 100, es: 30 };
function dayMissions() {
  const id = today();
  if (!save.dmis || save.dmis.id !== id) {
    let h = 3; for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 2654435761) >>> 0;
    const R = () => { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0; return (h >>> 0) / 4294967296; };
    const keys = Object.keys(DMIS).sort(() => R() - .5).slice(0, 3);
    if (keys.includes('win1') && keys.includes('win2')) keys.splice(keys.indexOf('win1'), 1, 'sum');
    save.dmis = { id, list: keys.map(k => ({ k, c: DMIS[k].col ? COLS[Math.floor(R() * 6)] : null, p: 0, done: false })), bonus: false };
    persist();
  }
  return save.dmis;
}
let MG = null, MG_G = null; // conteggi della partita in corso per le missioni giornaliere
const mgNew = () => ({ sum: 0, mag: 0, flash: 0, des: 0, nex: 0, life: 0, blk: 0, brave: 0 });
function mgFx(e) {
  if (!G) return; if (MG_G !== G) { MG_G = G; MG = mgNew(); }
  if (e.k === 'enter' && e.pid === HUMAN) { const c = G.P(HUMAN).field.find(x => x.uid === e.uid); if (c && c.def.type !== 'nexus') MG.sum++; }
  else if (e.k === 'magic' && e.pid === HUMAN) { MG.mag++; if (G.active !== HUMAN || G.flashWindow === HUMAN) MG.flash++; }
  else if (e.k === 'destroy' && e.pid !== HUMAN) { const d = CARDS[e.id]; if (d && d.type === 'nexus') MG.nex++; else MG.des++; }
  else if (e.k === 'cores' && e.from === 'life' && e.pid !== HUMAN) MG.life += e.n || 0;
  else if (e.k === 'block' && e.pid === HUMAN) MG.blk++;
  else if (e.k === 'braveFly' && e.pid === HUMAN) MG.brave++;
}
function dayMissionsOnGame(g) {
  if (!g) return []; const d = dayMissions(), m = MG_G === G && MG ? MG : mgNew(), out = [];
  for (const x of d.list) { if (x.done) continue; const M = DMIS[x.k], v = +M.inc(g, m, x.c) || 0; if (v) x.p = Math.min(M.n, x.p + v);
    if (x.p >= M.n) { x.done = true; if (save.story.started) { earn(M.cr); save.story.essence = (save.story.essence || 0) + M.es; } out.push(`Missione del giorno: ${M.txt(x.c)}`); } }
  if (!d.bonus && d.list.every(x => x.done)) { d.bonus = true; if (save.story.started) { earn(DMIS_BONUS.cr); save.story.essence = (save.story.essence || 0) + DMIS_BONUS.es; } out.push('Tutte le missioni del giorno completate!'); }
  MG = null; MG_G = null; persist(); return out;
}
function renderMissions() {
  const dm = dayMissions(), dmHTML = `<h3 class="acth">Missioni del giorno</h3><p class="mute" style="font-size:13.5px">Cambiano ogni giorno a mezzanotte. Premi in cristalli ◆ ed Essenza ◈ (per creare carte nel Laboratorio). Tutte e 3: ◆ ${DMIS_BONUS.cr} e ◈ ${DMIS_BONUS.es} in più.</p>
    <div class="list">${dm.list.map(m => { const M = DMIS[m.k]; return `<div class="item mis ${m.done ? 'done' : ''}"><div style="flex:1"><b>${esc(M.txt(m.c))}</b><div class="mbar"><i style="width:${Math.round(100 * m.p / M.n)}%"></i></div><span class="mute" style="font-size:13px">${m.p}/${M.n}</span></div><span class="pill">${m.done ? '✓ ' : ''}◆ ${M.cr} · ◈ ${M.es}</span></div>`; }).join('')}
    <div class="item mis ${dm.bonus ? 'done' : ''}"><div style="flex:1"><b>Tutte e 3 completate</b><span class="mute" style="font-size:13px;display:block">${dm.list.filter(m => m.done).length}/3</span></div><span class="pill">${dm.bonus ? '✓ ' : ''}◆ ${DMIS_BONUS.cr} · ◈ ${DMIS_BONUS.es}</span></div></div>
    <h3 class="acth">Missioni della settimana</h3>`;
  renderMissions0(); $('missBody').insertAdjacentHTML('afterbegin', dmHTML);
}
function renderMissions0() {
  const w = weekMissions(), end = new Date(new Date(w.id).getTime() + 7 * 864e5);
  const rwTxt = M => typeof M.rw === 'number' ? `◆ ${M.rw}` : 'Bustina';
  $('missBody').innerHTML = `<p class="mute">Le missioni cambiano ogni lunedì (prossime: ${end.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })}). Contano tutte le partite tranne enigmi e tutorial. Completale tutte per un <b>Pacchetto Oro</b>${save.story.started ? '' : ' (i premi arrivano quando avrai iniziato la storia)'}.</p>
    <div class="list">${w.list.map(m => { const M = MISSIONS[m.k]; return `<div class="item mis ${m.done ? 'done' : ''}"><div style="flex:1"><b>${esc(M.txt(m.c))}</b><div class="mbar"><i style="width:${Math.round(100 * m.p / M.n)}%"></i></div><span class="mute" style="font-size:13px">${m.p}/${M.n}</span></div><span class="pill">${m.done ? '✓ ' : ''}${rwTxt(M)}</span></div>`; }).join('')}
    <div class="item mis ${w.bonus ? 'done' : ''}"><div style="flex:1"><b>Tutte completate</b><span class="mute" style="font-size:13px;display:block">${w.list.filter(m => m.done).length}/${w.list.length}</span></div><span class="pill">${w.bonus ? '✓ ' : ''}Pacchetto Oro</span></div></div>`;
}

// ================= SFIDE DEI PERSONAGGI =================
// ogni personaggio battuto nella storia propone 3 sfide; premi in pacchetti del suo colore
const CHALLENGES = [
  { n: 'Duello senza sconti', d: "Il suo mazzo al completo, a difficoltà Difficile.", lv: 'hard', rules: {}, rw: 'N' },
  { n: 'In svantaggio', d: 'Tu parti con 5 vite, lui con 8 e 2 core in più.', lv: 'normal', rules: { me: { life: 5 }, foe: { reserve: 6 } }, rw: 'N' },
  { n: 'Prova suprema', d: 'Lui parte con 10 vite e una carta in più, a difficoltà Esperto.', lv: 'expert', rules: { foe: { life: 10, hand: 5 } }, rw: 'S' },
];
const charColor = k => (CHARS[k] || {}).color || 'red';
function renderChal() {
  const st = save.story, beaten = save.beaten.filter(k => CHARS[k] && RIVAL_DECKS[k] && k !== 'leo'), done = save.chal || {};
  if (!st.started) { $('chalBody').innerHTML = '<div class="item"><span>Le sfide si sbloccano battendo i personaggi nella storia.</span><button class="main" data-go="story">Vai alla storia</button></div>'; return; }
  $('chalBody').innerHTML = `<p class="mute">Ogni personaggio che hai battuto nella storia ti lancia 3 sfide con il suo mazzo. Giochi con il mazzo della storia in uso. Premi al primo successo: Bustina del suo colore per le prime due, Pacchetto Argento del suo colore per la terza.</p>
    ${beaten.length ? `<div class="list">${beaten.map(k => { const c = CHARS[k], col = charColor(k);
      return `<div class="item chal"><div class="who">${portrait(c)}<div><h3>${esc(c.name)}</h3><span class="mute" style="font-size:13px">${(c.colors || [col]).map(x => COLORS[x].it).join("/")} · ${CHALLENGES.filter((_, i) => (done[k] || []).includes(i)).length}/3 sfide vinte</span></div></div>
        <div class="chrow">${CHALLENGES.map((x, i) => { const ok = (done[k] || []).includes(i); return `<button class="chbtn ${ok ? 'ok' : ''}" data-chal="${k}" data-i="${i}" title="${esc(x.d)}"><b>${'I'.repeat(i + 1).replace('III', 'III')} · ${esc(x.n)}</b><span>${esc(x.d)}</span><em>${ok ? '✓ vinta' : (x.rw === 'S' ? 'Argento ' : 'Bustina ') + COLORS[col].it}</em></button>`; }).join('')}</div></div>`; }).join('')}</div>` : '<p>Non hai ancora battuto nessun personaggio.</p>'}`;
}
$('chalBody').onclick = async e => {
  const b = e.target.closest('[data-chal]'); if (!b) return;
  const k = b.dataset.chal, i = +b.dataset.i, x = CHALLENGES[i], mine = storyDeck();
  if (!mine) { await confirmBox('Il mazzo della storia non è valido. Sistemalo in «Mazzi».', 'Ok'); return; }
  const win = await startGame({ mine, foe: RIVAL_DECKS[k](), foeName: CHARS[k].name, level: x.lv, rules: x.rules, mode: 'challenge', deckName: (save.story.decks[save.story.active] || {}).name, half: true });
  if (win) { save.chal = save.chal || {}; const l = save.chal[k] = save.chal[k] || [];
    if (!l.includes(i)) { l.push(i); grantPacks(1, 0, x.rw + ':' + charColor(k)); } persist(); }
  if (save.story.packs.length) await openPacks('chal'); else show('chal');
};

// ================= TORRE DEGLI SPIRITI =================
// Una scalata: ogni piano ha una regola speciale; ogni 5 piani un boss (personaggio della storia potenziato).
// Se perdi la scalata finisce. Pacchetto a ogni piano superato oltre il tuo record (livello in base al piano), uno in più ai boss, del suo colore.
const TOWER_MODS = [
  { n: 'Nessuna regola speciale', r: {} },
  { n: 'Battaglia breve: 6 vite a testa', r: { life: 6 } },
  { n: 'Riserva ricca: 6 core a testa', r: { reserve: 6 } },
  { n: 'Mano piena: 6 carte a testa', r: { hand: 6 } },
  { n: 'Nemico corazzato: lui ha 2 vite in più', r: { foe: { life: 10 } } },
  { n: 'Nemico in vantaggio: lui ha 2 core in più', r: { foe: { reserve: 6 } } },
  { n: 'Corsa: 5 vite e 6 core a testa', r: { life: 5, reserve: 6 } },
  { n: 'Tu in svantaggio: hai 6 vite, lui 8', r: { me: { life: 6 } } },
];
const towerTier = f => f >= 30 ? 'L' : f >= 20 ? 'G' : f >= 10 ? 'S' : 'N';
const towerLevel = f => f >= 30 ? 'expert' : f >= 20 ? 'hard' : f >= 8 ? 'normal' : f >= 4 ? 'casual-35' : 'casual-60';
function towerFloor(f) {
  let h = 77 + f * 7919; const R = () => { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0; return (h >>> 0) / 4294967296; };
  const boss = f % 5 === 0, bosses = Object.keys(RIVAL_DECKS).filter(k => !/\d$/.test(k));
  if (boss) { const k = bosses[(f / 5 - 1) % bosses.length]; return { f, boss: true, k, name: `${CHARS[k].name} (boss)`, col: charColor(k), mod: TOWER_MODS[Math.floor(R() * TOWER_MODS.length)], lv: f >= 15 ? (f >= 30 ? 'expert' : 'hard') : 'normal' }; }
  const comp = COMPETITIVE[Math.floor(R() * COMPETITIVE.length)];
  return { f, boss: false, comp: comp.id, name: `${CUP_NAMES[Math.floor(R() * CUP_NAMES.length)]}, guardiano del piano ${f}`, col: comp.colors[0], cols: comp.colors, mod: f < 3 ? TOWER_MODS[0] : TOWER_MODS[Math.floor(R() * TOWER_MODS.length)], lv: towerLevel(f) };
}
function towerFoeDeck(fl) {
  if (fl.boss) { const base = RIVAL_DECKS[fl.k](); return base; }
  return competitiveDeck(fl.comp);
}
// stagione mensile: il record della stagione si azzera ogni mese; superare il record della stagione precedente dà un Leggendario
function towerSeason() {
  const t = save.tower, id = new Date().toISOString().slice(0, 7);
  if (!t.season) t.season = { id, best: 0, prize: false };
  if (t.season.id !== id) { t.prevSeason = { id: t.season.id, best: t.season.best }; t.season = { id, best: 0, prize: false }; }
  return t.season;
}
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const seasonName = id => id ? `${MESI[+id.slice(5, 7) - 1]} ${id.slice(0, 4)}` : '';
// bonus da scegliere dopo ogni boss, validi per il resto della scalata
const TOWER_BONUS = [['life', '+1 vita', 'Parti con una vita in più'], ['reserve', '+1 core', 'Un core in più nella Riserva iniziale (una volta per scalata)'], ['hand', '+2 carte', 'Due carte in più nella mano iniziale'], ['foeLife', 'Avversari −1 vita', 'Gli avversari partono con una vita in meno']];
function towerRules(fl, bonus = {}) {
  const r = { ...(fl.mod.r || {}) }, me = { ...(r.me || {}) }, foe = { ...(r.foe || {}) };
  const L = me.life ?? r.life ?? 8, R = me.reserve ?? r.reserve ?? 4, H = me.hand ?? r.hand ?? 4, FL = foe.life ?? r.life ?? 8;
  if (bonus.life) me.life = L + bonus.life; if (bonus.reserve) me.reserve = R + bonus.reserve; if (bonus.hand) me.hand = H + 2 * bonus.hand; if (bonus.foeLife) foe.life = Math.max(1, FL - bonus.foeLife);
  if (Object.keys(me).length) r.me = me; if (Object.keys(foe).length) r.foe = foe;
  return r;
}
function renderTower() {
  const st = save.story, t = save.tower = save.tower || { best: 0, run: null, hist: [] };
  const se = towerSeason();
  if (!st.started) { $('towerBody').innerHTML = '<div class="item"><span>La Torre usa il mazzo della storia: inizia prima la storia.</span><button class="main" data-go="story">Vai alla storia</button></div>'; return; }
  const ckpt = Math.floor(se.best / 5) * 5, prev = t.prevSeason;
  const seasonKpi = `<div class="kpi"><b>${se.best}</b><span>record della stagione (${seasonName(se.id)})</span></div><div class="kpi"><b>${t.best}</b><span>record di sempre</span></div>${prev ? `<div class="kpi"><b>${prev.best}</b><span>stagione precedente (${seasonName(prev.id)})${se.prize ? ' · superata!' : ''}</span></div>` : ''}`;
  if (t.run && t.run.pick) {
    $('towerBody').innerHTML = `<div class="item col"><h3>Boss sconfitto! Scegli un bonus</h3><p class="mute">Vale per tutti i prossimi piani di questa scalata.</p>
      <div class="row" style="flex-wrap:wrap">${t.run.pick.map(k => { const b = TOWER_BONUS.find(x => x[0] === k); return `<button class="main" data-twb="${k}" style="flex:1;min-width:180px"><b>${b[1]}</b><br><span style="font-size:12.5px;font-weight:400">${b[2]}</span></button>`; }).join('')}</div></div>`;
    return;
  }
  if (!t.run) {
    $('towerBody').innerHTML = `<p class="mute">Sali piano dopo piano con il mazzo della storia in uso. Ogni piano ha una regola speciale; ogni 5 piani c'è un boss, un personaggio della storia. Se perdi, la scalata finisce. Ogni piano superato <b>oltre il record della stagione</b> dà un pacchetto (i piani già superati in stagioni passate danno pacchetti solo ai boss) (Bustina fino al 9, Argento dal 10, Oro dal 20, Leggendario dal 30); i boss ne danno uno in più del loro colore. I boss dei piani 10, 20, 30… danno anche una <b>carta Zodiaco</b> che non hai ancora. I piani già superati danno 30 cristalli.</p>
      <p class="mute" style="font-size:13.5px"><b>Stagione mensile:</b> il record della stagione si azzera all'inizio di ogni mese, e i pacchetti dei piani tornano a ogni stagione. Se superi il record della stagione precedente ricevi un Pacchetto Leggendario. Dopo ogni boss scegli un bonus per il resto della scalata.</p>
      <div class="statgrid">${seasonKpi}<div class="kpi"><b>${(t.hist || []).length}</b><span>scalate fatte</span></div></div>
      <div class="row"><button class="main" data-tw="1">Inizia dal piano 1</button>${ckpt >= 5 ? `<button data-tw="${ckpt + 1}">Riparti dal piano ${ckpt + 1} (dopo l'ultimo boss battuto)</button>` : ''}</div>
      ${(t.hist || []).length ? `<h3 style="margin-top:18px">Ultime scalate</h3><div class="list">${t.hist.slice(0, 10).map(h => `<div class="item"><span>${esc(h.d)} · partenza dal piano ${h.from}</span><b>arrivato al piano ${h.to}${h.rec ? ' · nuovo record!' : ''}</b></div>`).join('')}</div>` : ''}`;
    return;
  }
  const fl = towerFloor(t.run.floor), next = [1, 2, 3].map(i => towerFloor(t.run.floor + i));
  const bon = t.run.bonus || {}, bonTxt = TOWER_BONUS.filter(b => bon[b[0]]).map(b => b[1] + (bon[b[0]] > 1 ? ' ×' + bon[b[0]] : '')).join(', ');
  $('towerBody').innerHTML = `${bonTxt ? `<p class="pill" style="display:inline-block">Bonus della scalata: ${esc(bonTxt)}</p>` : ''}<div class="statgrid"><div class="kpi"><b>${t.run.floor}</b><span>piano attuale</span></div><div class="kpi"><b>${se.best}</b><span>record della stagione</span></div><div class="kpi"><b>${t.run.floor - t.run.from}</b><span>piani superati in questa scalata</span></div></div>
    <div class="item tower ${fl.boss ? 'boss' : ''}"><div><span class="mute" style="font-size:13px">Piano ${fl.f}${fl.boss ? ' · BOSS' : ''} · ${DIFF_IT[fl.lv]}</span><h3>${esc(fl.name)}</h3><span class="mute">Regola: <b>${esc(fl.mod.n)}</b> · Premio: ${fl.f > se.best && (fl.f > t.best || fl.boss) ? `${PACKS[towerTier(fl.f)].name}${fl.boss ? ` + ${PACKS[towerTier(fl.f)].name} ${COLORS[fl.col].it}` : ''}` : '30 cristalli (piano già superato)'}</span></div><button class="main" id="twPlay">Combatti</button></div>
    <h3 style="margin-top:16px">Prossimi piani</h3><div class="list">${next.map(n => `<div class="item"><span>Piano ${n.f}${n.boss ? ' · BOSS ' + esc(CHARS[n.k].name) : ''}</span><span class="mute">${esc(n.mod.n)}</span></div>`).join('')}</div>
    <div class="row" style="margin-top:10px"><button class="ghost" id="twQuit">Abbandona la scalata</button></div>`;
}
function towerEnd() {
  const t = save.tower, r = t.run; if (!r) return;
  const reached = r.floor - 1; t.hist = [{ d: new Date().toISOString().slice(0, 10), from: r.from, to: Math.max(reached, r.from - 1), rec: reached > r.best0 }, ...(t.hist || [])].slice(0, 20);
  t.run = null; persist();
}
$('towerBody').onclick = async e => {
  const b = e.target.closest('button'); if (!b) return;
  const t = save.tower;
  if (b.dataset.tw) { t.run = { floor: +b.dataset.tw, from: +b.dataset.tw, best0: towerSeason().best, bonus: {} }; persist(); renderTower(); return; }
  if (b.dataset.twb) { const k = b.dataset.twb; t.run.bonus = t.run.bonus || {}; t.run.bonus[k] = (t.run.bonus[k] || 0) + 1; t.run.pick = null; persist(); renderTower(); return; }
  if (b.id === 'twQuit') { if (await confirmBox('Abbandonare la scalata? Il record resta.', 'Abbandona')) { towerEnd(); renderTower(); } return; }
  if (b.id === 'twPlay') {
    const mine = storyDeck(); if (!mine) { await confirmBox('Il mazzo della storia non è valido. Sistemalo in «Mazzi».', 'Ok'); return; }
    const fl = towerFloor(t.run.floor);
    const se = towerSeason();
    const win = await startGame({ mine, foe: towerFoeDeck(fl), foeName: fl.name, level: fl.lv, rules: towerRules(fl, t.run.bonus), mode: 'tower', deckName: (save.story.decks[save.story.active] || {}).name, noReward: true,
      onEnd: w => { const out = []; if (!w) return out;
        if (fl.f > se.best) { se.best = fl.f; const k = towerTier(fl.f), fresh = fl.f > t.best;
          // piani mai superati prima: pacchetto a ogni piano; piani già superati in stagioni passate: pacchetti solo ai boss
          if (fresh || fl.boss) grantPacks(1, 0, k); if (fl.boss) grantPacks(1, 0, k + ':' + fl.col); out.push(fresh || fl.boss ? `Piano ${fl.f} superato: nuovo record della stagione!` : `Piano ${fl.f} superato: record della stagione (+30)`); if (!fresh && !fl.boss) earn(30);
          if (t.prevSeason && t.prevSeason.best > 0 && se.best > t.prevSeason.best && !se.prize) { se.prize = true; grantPacks(1, 0, 'L'); out.push('Hai superato il record della stagione precedente: Pacchetto Leggendario!'); } }
        else { earn(30); out.push(`Piano ${fl.f} superato: +30`); }
        if (fl.boss) { const opts = cupShuffle(TOWER_BONUS.map(b => b[0]).filter(k => !(k === 'reserve' && (t.run.bonus || {}).reserve))).slice(0, 3); t.run.pick = opts; }
        if (fl.f > t.best) { t.best = fl.f;
          // ogni 10 piani (boss) superati per la prima volta: una carta Zodiaco che non hai ancora (del colore del boss se possibile)
          if (fl.boss && fl.f % 10 === 0) { const all = ALL_IDS.filter(id => CARDS[id].rarity === 'Z'), miss = all.filter(id => !save.story.coll[id]), pool = miss.filter(id => CARDS[id].color === fl.col).length ? miss.filter(id => CARDS[id].color === fl.col) : miss.length ? miss : all;
            const z = pool[Math.floor(Math.random() * pool.length)]; save.story.coll[z] = (save.story.coll[z] || 0) + 1; out.push(`${CARDS[z].glyph} Carta Zodiaco: «${CARDS[z].name}»!`); setTimeout(() => zoom(CARDS[z]), 600); } }
        t.run.floor++; persist(); return out; } });
    if (win == null) { show('tower'); return; }
    if (!win) towerEnd();
    if (save.story.packs.length) await openPacks('tower'); else show('tower');
  }
};

// ================= COPPA A ELIMINAZIONE =================
// Tabellone da 8 o 16. Al meglio di 3: ognuno ha 3 mazzi e in ogni partita ne usa uno diverso. Partita secca: un mazzo.
const CUP_NAMES = ['Lysa', 'Doran', 'Ilia', 'Feno', 'Marek', 'Saya', 'Teodor', 'Vesna', 'Kiro', 'Nalo', 'Aris', 'Brina', 'Orsola', 'Tarek', 'Ylva', 'Cassio', 'Mirto', 'Elan', 'Runa', 'Gaspar'];
const CUP_ROUND = n => n === 2 ? 'Finale' : n === 4 ? 'Semifinali' : n === 8 ? 'Quarti di finale' : 'Ottavi di finale';
const cupShuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let cupForm = { src: 'free', size: 8, bo: 3, diff: 'normal', comp: true, chars: true, mine: true };
function cupOwnDecks(src) {
  const list = src === 'story' ? save.story.decks : save.free.decks;
  return list.map((d, i) => ({ d, i })).filter(x => !validate(x.d.ids, src).length);
}
// i mazzi tra cui scegliere: i tuoi (storia o liberi); per i liberi anche i mazzi pronti
function cupChoices(src) {
  const own = cupOwnDecks(src).map(x => ({ key: 'o' + x.i, name: x.d.name, ids: () => [...x.d.ids], colors: deckColors(x.d.ids) }));
  if (src === 'story') return own;
  return [...own, ...COMPETITIVE.map(k => ({ key: 'k' + k.id, name: k.name + ' (pronto)', ids: () => competitiveDeck(k.id), colors: k.colors }))];
}
const compSharing = (colors, n, avoid = []) => cupShuffle(COMPETITIVE.filter(k => k.colors.some(c => colors.includes(c)) && !avoid.includes(k.id))).slice(0, n);
function cupEntrants(f, myKeys) {
  const need = f.size - 1, out = [], names = cupShuffle([...CUP_NAMES]);
  const nDecks = f.bo === 3 ? 3 : 1;
  const add = (name, kind, decks, deckNames) => out.push({ name, kind, decks, deckNames, colors: [...new Set(decks.flatMap(ids => deckColors(ids)))].slice(0, 3) });
  const pools = [];
  if (f.chars) for (const k of save.beaten.filter(k => RIVAL_DECKS[k] && !/\d$/.test(k) && CHARS[k])) pools.push(() => {
    const main = RIVAL_DECKS[k](), cols = deckColors(main), extra = compSharing(cols, nDecks - 1);
    add(CHARS[k].name, 'Personaggio', [main, ...extra.map(e => competitiveDeck(e.id))], ['Mazzo di ' + CHARS[k].name, ...extra.map(e => e.name)]);
  });
  if (f.mine) for (const x of cupOwnDecks(f.src)) if (!myKeys.includes('o' + x.i)) pools.push(() => {
    const cols = deckColors(x.d.ids), extra = compSharing(cols, nDecks - 1);
    add(`IA con «${x.d.name}»`, 'Tuo mazzo', [[...x.d.ids], ...extra.map(e => competitiveDeck(e.id))], [x.d.name, ...extra.map(e => e.name)]);
  });
  const compN = () => {
    const k = COMPETITIVE[Math.floor(Math.random() * COMPETITIVE.length)], extra = compSharing(k.colors, nDecks - 1, [k.id]);
    add(names.pop() || 'Sfidante', 'Competitivo', [competitiveDeck(k.id), ...extra.map(e => competitiveDeck(e.id))], [k.name, ...extra.map(e => e.name)]);
  };
  cupShuffle(pools);
  // metà circa dai personaggi e dai tuoi mazzi, il resto competitivi (o tutto ciò che è disponibile)
  const special = f.comp ? Math.min(pools.length, Math.ceil(need / 2)) : Math.min(pools.length, need);
  for (let i = 0; i < special; i++) pools[i]();
  while (out.length < need && f.comp) compN();
  for (let i = special; out.length < need && i < pools.length; i++) pools[i]();
  while (out.length < need) compN(); // riempimento se le fonti scelte non bastano
  return out;
}
function cupStart(f, myPicks) {
  const ch = cupChoices(f.src), myDecks = myPicks.map(k => ch.find(c => c.key === k));
  const me = { name: 'Tu', kind: 'Tu', me: true, decks: myDecks.map(c => c.ids()), deckNames: myDecks.map(c => c.name), colors: [...new Set(myDecks.flatMap(c => c.colors))].slice(0, 3) };
  const players = [me, ...cupEntrants(f, myPicks)];
  const order = [0, ...cupShuffle(players.slice(1).map((_, i) => i + 1))];
  // il giocatore umano finisce in una posizione a caso del tabellone
  const seat = Math.floor(Math.random() * f.size); [order[0], order[seat]] = [order[seat], order[0]];
  const first = []; for (let i = 0; i < f.size; i += 2) first.push({ a: order[i], b: order[i + 1], w: [0, 0], used: [[], []], winner: null });
  save.cup = { ...f, players, rounds: [first], date: new Date().toISOString().slice(0, 10), out: null };
  persist();
}
function cupMyMatch() { const c = save.cup, r = c.rounds[c.rounds.length - 1]; return r.find(m => m.winner == null && (c.players[m.a].me || c.players[m.b].me)); }
const cupNeed = c => c.bo === 3 ? 2 : 1;
// un incontro tra due IA, simulato senza animazioni
async function cupSimMatch(c, m) {
  const A = c.players[m.a], B = c.players[m.b];
  for (let g = 0; m.winner == null && g < 3; g++) {
    const ia = c.bo === 3 ? g : 0, ib = c.bo === 3 ? g : 0;
    const game = new Game(CARDS, [A.decks[ia], B.decks[ib]], [makeAI('normal'), makeAI('normal')], { names: [A.name, B.name] });
    let w = 0; try { w = await game.start(); } catch (e) { w = Math.random() < .5 ? 0 : 1; }
    m.w[w === 0 ? 0 : 1]++; m.used[0].push(ia); m.used[1].push(ib);
    if (m.w[0] >= cupNeed(c)) m.winner = m.a; else if (m.w[1] >= cupNeed(c)) m.winner = m.b;
    await new Promise(r => setTimeout(r, 0));
  }
}
async function cupAdvance() {
  const c = save.cup;
  while (true) {
    const r = c.rounds[c.rounds.length - 1];
    for (const m of r) if (m.winner == null && !c.players[m.a].me && !c.players[m.b].me) await cupSimMatch(c, m);
    if (r.some(m => m.winner == null)) break; // tocca a te
    if (r.length === 1) { c.champion = r[0].winner; break; }
    const next = []; for (let i = 0; i < r.length; i += 2) next.push({ a: r[i].winner, b: r[i + 1].winner, w: [0, 0], used: [[], []], winner: null });
    c.rounds.push(next);
    const meIn = next.some(m => c.players[m.a].me || c.players[m.b].me);
    if (!meIn && c.out == null) c.out = c.rounds.length - 2;
  }
  persist();
}
function cupResultText(c) {
  if (c.champion != null && c.players[c.champion].me) return 'Campione';
  const lastIn = c.rounds.findLastIndex ? c.rounds.findLastIndex(r => r.some(m => c.players[m.a].me || c.players[m.b].me)) : c.rounds.map(r => r.some(m => c.players[m.a].me || c.players[m.b].me)).lastIndexOf(true);
  const size = c.rounds[lastIn].length * 2;
  return size === 2 ? 'Finalista' : 'Eliminato in ' + CUP_ROUND(size).toLowerCase().replace('finale', 'finale');
}
async function cupFinish() {
  const c = save.cup;
  const res = cupResultText(c), champ = c.players[c.champion];
  save.cupHist.unshift({ date: c.date, src: c.src, size: c.size, bo: c.bo, diff: c.diff, res, champion: champ.me ? 'Tu' : champ.name, decks: c.players[0] && c.players.find(p => p.me).deckNames });
  save.cupHist = save.cupHist.slice(0, 30);
  const lines = [];
  if (save.story.started) {
    // premi a scalare: 16 sfidanti Leggendario / Oro / Argento / Bustina; 8 sfidanti Oro / Argento / Bustina (con i mazzi liberi un livello sotto)
    const st = c.src === 'story', LAD = ['N', 'S', 'G', 'L'];
    const rank = res === 'Campione' ? 0 : res === 'Finalista' ? 1 : /semifinali/.test(res) ? 2 : /quarti/.test(res) ? 3 : 9;
    const top = c.size === 16 ? 3 : 2, tier = top - rank - (st ? 0 : 1);
    const CR = c.size === 16 ? [400, 200, 100, 50] : [200, 100, 50];
    if (rank < CR.length) { const cr = CR[rank] / (st ? 1 : 2); earn(cr); let txt = `${res}: +${cr} cristalli`;
      if (tier >= 0) { const k = LAD[tier]; grantPacks(1, 0, k); txt += ` e ${k === 'N' ? 'una Bustina' : 'un ' + PACKS[k].name}`; }
      lines.push(txt); }
  }
  save.cup = null; persist();
  await modal(`<div class="end"><h2>${res === 'Campione' ? 'Hai vinto la coppa!' : 'Coppa conclusa'}</h2><p class="mute">${res === 'Campione' ? 'Sei il campione del tabellone.' : `Risultato: ${esc(res)}. Ha vinto ${esc(champ.name)}.`}</p>${lines.map(l => `<p>${esc(l)}</p>`).join('')}${!save.story.started ? '<p class="mute">I premi in cristalli e pacchetti arrivano quando avrai iniziato la storia.</p>' : ''}<div class="row"><button class="main" id="mYes">Continua</button></div></div>`, (box, close) => { $('mYes').onclick = () => close(); $('mYes').focus(); });
  if (save.story.packs.length) await openPacks('cup'); else show('cup');
}
function cupDots(colors) { return `<span class="dots6">${(colors || []).map(cc => `<i style="--c:${COLORS[cc].hex}"></i>`).join('')}</span>`; }
function cupBracketHTML(c) {
  const total = Math.log2(c.size);
  const cols = [];
  for (let ri = 0; ri < total; ri++) {
    const r = c.rounds[ri], n = c.size / Math.pow(2, ri + 1);
    const ms = r || Array.from({ length: n }, () => null);
    cols.push(`<div class="cupr"><div class="cuprt">${CUP_ROUND(n * 2)}</div><div class="cupb">${ms.map(m => {
      if (!m) return `<div class="cupm empty"><div class="cupp">—</div><div class="cupp">—</div></div>`;
      const row = (pi, side) => { const p = c.players[pi], won = m.winner === pi, lost = m.winner != null && !won;
        return `<div class="cupp ${p.me ? 'me' : ''} ${won ? 'won' : ''} ${lost ? 'lost' : ''}" title="${esc(p.kind)}: ${esc(p.deckNames.join(' · '))}">${cupDots(p.colors)}<span class="cn">${esc(p.name)}</span><b>${c.bo === 3 || m.winner != null ? m.w[side] : ''}</b></div>`; };
      return `<div class="cupm ${c.players[m.a].me || c.players[m.b].me ? 'mine' : ''}">${row(m.a, 0)}${row(m.b, 1)}</div>`;
    }).join('')}</div></div>`);
  }
  const champ = c.champion != null ? c.players[c.champion] : null;
  cols.push(`<div class="cupr"><div class="cuprt">Campione</div><div class="cupb"><div class="cupm champ"><div class="cupp ${champ && champ.me ? 'me won' : champ ? 'won' : ''}">${champ ? cupDots(champ.colors) + `<span class="cn">${esc(champ.name)}</span>🏆` : '?'}</div></div></div></div>`);
  return `<div class="bracket">${cols.join('')}</div>`;
}
function renderCup() {
  const c = save.cup, body = $('cupBody');
  if (!c) {
    const f = cupForm, storyOk = save.story.started;
    if (f.src === 'story' && !storyOk) f.src = 'free';
    const ch = cupChoices(f.src), n = f.bo === 3 ? 3 : 1;
    const sel = i => `<select class="cupdeck" data-i="${i}">${ch.map((x, k) => `<option value="${x.key}" ${k === Math.min(i, ch.length - 1) ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>`;
    const chip = (k, v, label, on) => `<button class="chip ${on ? 'on' : ''}" data-cf="${k}" data-v="${v}">${label}</button>`;
    body.innerHTML = `<p class="mute">Tabellone a eliminazione diretta: chi perde un incontro è fuori. Gli incontri tra gli altri sfidanti vengono simulati. ${f.bo === 3 ? 'Al meglio di 3: vince chi arriva a 2 vittorie; in ogni partita usi un mazzo diverso, scelto prima di ogni partita.' : 'Partita secca: una sola partita per incontro.'}</p>
      <div class="cupform">
        <div><h3>Mazzi</h3><div class="row">${chip('src', 'free', 'Mazzi liberi', f.src === 'free')}${storyOk ? chip('src', 'story', 'Mazzi della storia', f.src === 'story') : '<span class="mute" style="font-size:13px">Mazzi della storia: inizia prima la storia</span>'}</div>
          <p class="mute" style="font-size:13px">${f.src === 'story' ? 'Con i mazzi della storia vinci cristalli a ogni vittoria e un pacchetto in base a dove arrivi: con 16 sfidanti campione Leggendario, finale Oro, semifinali Argento, quarti Bustina; con 8 sfidanti campione Oro, finale Argento, semifinali Bustina.' : 'Con i mazzi liberi i premi sono ridotti: metà cristalli e pacchetti di un livello più basso. Puoi usare i tuoi mazzi o quelli pronti.'}</p></div>
        <div><h3>Formato</h3><div class="row">${chip('bo', 3, 'Al meglio di 3 (3 mazzi)', f.bo === 3)}${chip('bo', 1, 'Partita secca (1 mazzo)', f.bo === 1)}</div></div>
        <div><h3>Sfidanti</h3><div class="row">${chip('size', 8, '8', f.size === 8)}${chip('size', 16, '16', f.size === 16)}</div></div>
        <div><h3>Difficoltà dei tuoi avversari</h3><div class="row">${['easy', 'normal', 'hard', 'expert'].map(d => chip('diff', d, DIFF_IT[d], f.diff === d)).join('')}</div></div>
        <div><h3>Avversari</h3><div class="row">${chip('comp', 'x', 'Mazzi competitivi', f.comp)}${chip('chars', 'x', `Personaggi della storia (${save.beaten.filter(k => RIVAL_DECKS[k] && !/\d$/.test(k) && CHARS[k]).length} già battuti)`, f.chars)}${chip('mine', 'x', 'I tuoi altri mazzi (giocati dall\'IA)', f.mine)}</div></div>
        <div><h3>${n === 3 ? 'I tuoi 3 mazzi' : 'Il tuo mazzo'}</h3>${ch.length ? `<div class="row">${Array.from({ length: n }, (_, i) => sel(i)).join('')}</div>${n === 3 && ch.length < 3 ? '<p class="mute" style="font-size:13px">Hai meno di 3 mazzi validi: puoi usare lo stesso mazzo più volte.</p>' : ''}` : `<p class="warn">Non hai mazzi validi ${f.src === 'story' ? 'per la storia' : 'liberi'}: creane uno in «Mazzi».</p>`}</div>
      </div>
      <div class="row" style="margin-top:14px"><button class="main" id="cupGo" ${ch.length ? '' : 'disabled'}>Inizia la coppa</button></div>
      ${save.cupHist.length ? `<h3 style="margin-top:22px">Albo d'oro</h3><div class="list">${save.cupHist.map(h => `<div class="item"><div><b>${esc(h.res)}</b> <span class="mute">· ${h.size} sfidanti · ${h.bo === 3 ? 'al meglio di 3' : 'partita secca'} · ${DIFF_IT[h.diff]} · ${h.src === 'story' ? 'mazzi della storia' : 'mazzi liberi'}</span><div class="mute" style="font-size:13px">${esc(h.date)} · Campione: ${esc(h.champion)}${h.decks ? ' · I tuoi mazzi: ' + esc(h.decks.join(', ')) : ''}</div></div>${h.res === 'Campione' ? '<span style="font-size:22px">🏆</span>' : ''}</div>`).join('')}</div>` : ''}`;
    return;
  }
  const mm = cupMyMatch(), me = c.players.findIndex(p => p.me);
  let action = '';
  if (c.champion != null) action = `<button class="main" id="cupEnd">Concludi la coppa</button>`;
  else if (mm) {
    const side = c.players[mm.a].me ? 0 : 1, foe = c.players[side ? mm.a : mm.b];
    action = `<div class="item mine"><div><span class="mute" style="font-size:13px">${CUP_ROUND(c.rounds[c.rounds.length - 1].length * 2)} · ${c.bo === 3 ? `partita ${mm.w[0] + mm.w[1] + 1} · ${mm.w[side]}–${mm.w[1 - side]}` : 'partita secca'}</span><h3>Tu contro ${esc(foe.name)}</h3><span class="mute" style="font-size:13px">${esc(foe.kind)} · ${cupDots(foe.colors)} ${esc(foe.deckNames.join(' · '))}</span></div><button class="main" id="cupPlay">Gioca</button></div>`;
  } else action = `<div class="item"><span>Sei stato eliminato. Puoi vedere come va a finire.</span><button class="main" id="cupSim">Simula il resto</button></div>`;
  body.innerHTML = `<p class="mute">${c.size} sfidanti · ${c.bo === 3 ? 'al meglio di 3' : 'partita secca'} · ${DIFF_IT[c.diff]} · ${c.src === 'story' ? 'mazzi della storia' : 'mazzi liberi'} · I tuoi mazzi: ${esc(c.players[me].deckNames.join(', '))}</p>
    ${action}${cupBracketHTML(c)}<p class="mute" style="font-size:13px">Tocca o passa sopra un nome per vedere i suoi mazzi.</p>
    ${c.champion == null ? '<div class="row" style="margin-top:10px"><button class="ghost" id="cupQuit">Abbandona la coppa</button></div>' : ''}`;
}
$('cupBody').onclick = async e => {
  const b = e.target.closest('button'); if (!b) {
    const p = e.target.closest('.cupp[title]'); if (p) await modal(`<h2>${esc(p.querySelector('.cn') ? p.querySelector('.cn').textContent : '')}</h2><p>${esc(p.title)}</p><div class="row"><button id="mNo">Chiudi</button></div>`, (box, close) => { $('mNo').onclick = () => close(); });
    return; }
  if (b.dataset.cf) { const k = b.dataset.cf, v = b.dataset.v; if (['comp', 'chars', 'mine'].includes(k)) cupForm[k] = !cupForm[k]; else cupForm[k] = ['size', 'bo'].includes(k) ? +v : v; renderCup(); return; }
  if (b.id === 'cupGo') {
    const picks = [...document.querySelectorAll('.cupdeck')].map(s => s.value);
    b.disabled = true; b.textContent = 'Preparo il tabellone…';
    cupStart({ ...cupForm }, picks); await cupAdvance(); renderCup(); return;
  }
  if (b.id === 'cupQuit') { if (await confirmBox('Abbandonare la coppa? Il tabellone andrà perso.', 'Abbandona')) { save.cup = null; persist(); renderCup(); } return; }
  if (b.id === 'cupSim') { b.disabled = true; b.textContent = 'Simulo…'; await cupAdvance(); renderCup(); if (save.cup.champion != null) await cupFinish(); return; }
  if (b.id === 'cupEnd') { await cupFinish(); return; }
  if (b.id === 'cupPlay') {
    const c = save.cup, m = cupMyMatch(); if (!m) return;
    const side = c.players[m.a].me ? 0 : 1, meP = c.players[side ? m.b : m.a], foe = c.players[side ? m.a : m.b];
    // scelta del mazzo tra quelli non ancora usati in questo incontro
    let my = 0;
    if (c.bo === 3) {
      const free = [0, 1, 2].filter(i => !m.used[side].includes(i));
      my = free.length === 1 ? free[0] : await new Promise(res => modal(`<h2>Con quale mazzo giochi?</h2><p class="mute">In ogni partita dell'incontro usi un mazzo diverso.</p><div class="list">${[0, 1, 2].map(i => `<div class="item"><div>${cupDots(deckColors(meP.decks[i]))} <b>${esc(meP.deckNames[i])}</b></div><button class="main" data-pick="${i}" ${free.includes(i) ? '' : 'disabled'}>${free.includes(i) ? 'Gioca' : 'Già usato'}</button></div>`).join('')}</div><div class="row"><button id="mNo">Annulla</button></div>`,
        (box, close) => { $('mNo').onclick = () => { close(); res(null); }; box.querySelectorAll('[data-pick]').forEach(x => x.onclick = () => { close(); res(+x.dataset.pick); }); }));
      if (my == null) return;
    }
    const foeFree = c.bo === 3 ? [0, 1, 2].filter(i => !m.used[1 - side].includes(i)) : [0], fi = foeFree[Math.floor(Math.random() * foeFree.length)];
    const win = await startGame({ mine: meP.decks[my], foe: foe.decks[fi], foeName: foe.name, level: c.diff, half: c.src !== 'story', mode: 'cup', deckName: meP.deckNames[my] });
    if (win == null) { show('cup'); return; } // partita abbandonata: l'incontro resta da giocare
    m.used[side].push(my); m.used[1 - side].push(fi); m.w[win ? side : 1 - side]++;
    if (m.w[side] >= cupNeed(c)) { m.winner = side ? m.b : m.a; earn((c.bo === 3 ? 60 : 40) / (c.src === 'story' ? 1 : 2)); }
    else if (m.w[1 - side] >= cupNeed(c)) m.winner = side ? m.a : m.b;
    persist(); show('cup');
    if (m.winner != null) { renderCup(); await cupAdvance(); renderCup(); if (save.cup && save.cup.champion != null && save.cup.players[save.cup.champion].me) await cupFinish(); }
  }
};

// ================= SFIDA LIBERA =================

function renderFree() {
  const keepMine = $('fMine').value, keepFoe = $('fFoe').value;
  const pc = wr => wr != null ? ` (${wr}%)` : '';
  const fd = sortItems(save.free.decks.map((d, i) => ({ d, i })).filter(x => !validate(x.d.ids, 'free').length), x => ({ name: x.d.name, colors: deckColors(x.d.ids), wr: myWr(x.d) }));
  const comp = `<optgroup label="Mazzi competitivi">${sortItems(COMPETITIVE, k => k).map(k => `<option value="k${k.id}">${esc(k.name)}${pc(k.wr)}</option>`).join('')}</optgroup>`;
  const mixed = `<optgroup label="Mazzi misti a due colori">${sortItems(PAIRS.map(p => ({ p, name: `${FAMN[p[0]]} e ${FAMN[p[1]]}`, colors: p, wr: DECK_WR['m' + p.join('-')] })), x => x).map(x => `<option value="m${x.p.join('-')}">${x.name}${pc(x.wr)}</option>`).join('')}</optgroup>`;
  const themes = `<optgroup label="Mazzi a tema">${sortItems(THEMES.map(t => ({ t, name: t.name, colors: t.colors, wr: DECK_WR['t' + t.id] })), x => x).map(x => `<option value="t${x.t.id}">${esc(x.t.name)}${pc(x.wr)}: ${esc(x.t.desc)}</option>`).join('')}</optgroup>`;
  $('fMine').innerHTML = `<optgroup label="I tuoi mazzi">${fd.map(x => `<option value="d${x.i}">${esc(x.d.name)}${pc(myWr(x.d))}</option>`).join('') || '<option disabled>Nessun mazzo valido</option>'}</optgroup>${comp}${mixed}${themes}`;
  const beaten = save.beaten.filter(k => RIVAL_DECKS[k]);
  $('fFoe').innerHTML = `<option value="random">Mazzo a caso</option>${comp}${mixed}${themes}
    <optgroup label="Personaggi della storia">${sortItems(beaten.map(k => ({ k, name: CHARS[k.replace(/\d$/, '')].name + (k.endsWith('2') ? ' (rivincita)' : k.endsWith('3') ? ' (racconto)' : ''), colors: (RIVAL_DECKS[k]() || []).map(id => CARDS[id].color).filter((c, i, a) => a.indexOf(c) === i && a.filter(x => x === c).length >= 8), wr: DECK_WR['c' + k] })), x => x).map(x => `<option value="c${x.k}">${esc(x.name)}${pc(x.wr)}</option>`).join('') || '<option disabled>Battili nella storia per sbloccarli</option>'}</optgroup>`;
  if ([...$('fMine').options].some(o => o.value === keepMine)) $('fMine').value = keepMine;
  if ([...$('fFoe').options].some(o => o.value === keepFoe)) $('fFoe').value = keepFoe;
  const opt = (id, from, to, def) => { $(id).innerHTML = Array.from({ length: to - from + 1 }, (_, i) => `<option ${from + i === def ? 'selected' : ''}>${from + i}</option>`).join(''); };
  opt('fLife', 1, 12, 8); opt('fRes', 2, 10, 4); opt('fHand', 2, 8, 4);
}
function viewSelected(sel) {
  const v = $(sel).value;
  if (v.startsWith('d')) { const d = save.free.decks[+v.slice(1)]; return viewDeck({ name: d.name, colors: deckColors(d.ids), ids: d.ids }); }
  if (v.startsWith('c')) { const k = v.slice(1); return viewDeck({ name: CHARS[k.replace(/\d$/, '')].name, colors: [], ids: RIVAL_DECKS[k](), desc: 'Mazzo del personaggio, con le sue carte chiave.' }); }
  if (v === 'random') return;
  const d = readyByKey(v); if (d) viewDeck(d, { copy: 'Copia nei miei mazzi', onCopy: ids => { save.free.decks.push({ name: d.name, ids: [...ids].sort() }); persist(); renderFree(); } });
}
$('fViewMine').onclick = () => viewSelected('fMine');
$('fViewFoe').onclick = () => viewSelected('fFoe');
$('fStart').onclick = async () => {
  const m = $('fMine').value, f = $('fFoe').value;
  const parseP = v => {
    if (v.startsWith('k')) { const k = COMPETITIVE.find(x => x.id === v.slice(1)); return { deck: competitiveDeck(k.id), name: `IA · ${k.name}` }; }
    if (v.startsWith('t')) { const t = THEMES.find(x => x.id === v.slice(1)); return { deck: themeDeck(t.id), name: `IA · ${t.name}` }; }
    const [c1, c2] = v.slice(1).split('-'); return { deck: mixedDeck([c1, c2]), name: `IA · ${FAMN[c1]} e ${FAMN[c2]}` };
  };
  const mine = m.startsWith('d') ? save.free.decks[+m.slice(1)].ids : isClassic() ? classicize(parseP(m).deck) : parseP(m).deck;
  let foe, foeName;
  if (f === 'random') { const opts = [...COMPETITIVE.map(k => 'k' + k.id), ...PAIRS.map(p => 'm' + p.join('-')), ...THEMES.map(t => 't' + t.id)]; ({ deck: foe, name: foeName } = parseP(opts[Math.floor(Math.random() * opts.length)])); }
  else if (f.startsWith('m') || f.startsWith('t') || f.startsWith('k')) ({ deck: foe, name: foeName } = parseP(f));
  else { const k = f.slice(1); foe = RIVAL_DECKS[k](); foeName = CHARS[k.replace(/\d$/, '')].name; }
  await startGame({ mine, foe, foeName, level: $('fDiff').value, half: true, mode: 'free', deckName: $('fMine').selectedOptions[0] ? $('fMine').selectedOptions[0].textContent.replace(/ \(\d+%\)$/, '') : '', rules: { life: +$('fLife').value, reserve: +$('fRes').value, hand: +$('fHand').value } });
  show('free');
};

// ================= PARTITA =================
let undoStack = [], playedIds = [], tutOn = false;
let G = null, gameId = 0, mainDone = null, attackDone = null, flashDone = null, busy = false, flashBusy = false, endResolve = null;
const anims = new Map(); // uid -> {cls, t0, dur}
const fxq = []; let fxRunning = null;
function setAnim(uid, cls, dur) { anims.set(String(uid), { cls, t0: performance.now(), dur: ms(dur) }); scheduleRender(); }
function animAttr(uid) {
  const a = anims.get(String(uid)); if (!a) return { cls: '', style: '' };
  const el = performance.now() - a.t0; if (el > a.dur) { anims.delete(String(uid)); return { cls: '', style: '' }; }
  return { cls: a.cls, style: `animation-delay:-${Math.round(el)}ms;animation-duration:${Math.round(a.dur)}ms;` };
}
function zoneRect(pid, where) {
  if (typeof where === 'number' || /^\d+$/.test(String(where))) { const el = document.querySelector(`.mc[data-uid="${where}"]`); if (el) return el.getBoundingClientRect(); return $('f' + pid).getBoundingClientRect(); }
  if (where === 'void') { const r = $('f' + pid).getBoundingClientRect(); return { left: r.left + r.width / 2, top: pid === HUMAN ? window.innerHeight : -20, width: 0, height: 0 }; }
  const el = $(`z${pid}-${where}`); return el ? el.getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 };
}
const center = r => [r.left + r.width / 2, r.top + r.height / 2];
// i core volano uno alla volta: ognuno lascia la sua zona (il numero scende) e arriva nell'altra (il numero sale)
async function flyCores(fromFn, toFn, n, cls, onArrive, onLeave) {
  const layer = $('fx'), dur = ms(520), gap = ms(170), shownN = Math.min(n, 12), jobs = [];
  if (!n) { if (onArrive) onArrive(0); return; }
  for (let i = 0; i < shownN; i++) {
    const last = i === shownN - 1, m = last ? n - i : 1;
    jobs.push((async () => {
      await sleep(i * gap);
      if (onLeave) onLeave(m);
      const fr = center(fromFn()), to = center(toFn());
      const d = document.createElement('div'); d.className = 'fly ' + (cls || ''); layer.appendChild(d); d.style.left = '0'; d.style.top = '0';
      const mx = (fr[0] + to[0]) / 2 + (Math.random() - .5) * 50, my = Math.min(fr[1], to[1]) - 40 - Math.random() * 30;
      await d.animate([{ transform: `translate(${fr[0]}px,${fr[1]}px) scale(.6)` }, { transform: `translate(${mx}px,${my}px) scale(1.3)`, offset: .5 }, { transform: `translate(${to[0]}px,${to[1]}px) scale(1)` }],
        { duration: dur, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' }).finished;
      d.remove(); if (onArrive) onArrive(m);
    })());
  }
  await Promise.all(jobs);
}
// una carta (dorso o fronte in miniatura) vola da una zona all'altra
async function flyCard(fromRect, toRect, html, d0 = 0) {
  const d = document.createElement('div'); d.className = 'flycard'; d.innerHTML = html; $('fx').appendChild(d);
  const [fx, fy] = center(fromRect), [tx, ty] = center(toRect);
  await d.animate([{ transform: `translate(${fx - 30}px,${fy - 42}px) scale(.7) rotate(-8deg)`, opacity: .2 }, { transform: `translate(${(fx + tx) / 2 - 30}px,${Math.min(fy, ty) - 70}px) scale(1.1) rotate(4deg)`, opacity: 1, offset: .5 }, { transform: `translate(${tx - 30}px,${ty - 42}px) scale(.8)`, opacity: 1 }],
    { duration: ms(560), delay: d0, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' }).finished;
  d.remove();
}
const BACK = '<div class="cback"></div>', miniFace = id => `<div class="mini">${fullCard(CARDS[id])}</div>`;
const rectOf = id => { const el = $(id); return el ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 }; };
const handRect = pid => pid === HUMAN ? rectOf('hand') : rectOf(`z${pid}-hand`);
// core in volo: il numero di arrivo cresce solo quando ogni core finisce l'animazione
// pend = core in arrivo non ancora atterrati, pout = core che devono ancora partire: i numeri cambiano un core alla volta
let pend = {}, pout = {}, pdraw = { 0: 0, 1: 0 }, ptrash = { 0: 0, 1: 0 };
const pkey = (pid, z) => pid + ':' + z;
const shown = (pid, z, real) => Math.max(0, real - (pend[pkey(pid, z)] || 0) + (pout[pkey(pid, z)] || 0));
// magie usate da ciascun giocatore, impilate a destra del campo
let magicPile = { 0: [], 1: [] };
// overlay saltabile con un tocco: resta per `dur` ms oppure finché non si tocca
function fxOverlay(cls, html, dur) {
  return new Promise(res => {
    const d = document.createElement('div'); d.className = 'fxov ' + cls; d.innerHTML = html + '<div class="fxskip">Tocca per continuare</div>';
    let done = false; const end = () => { if (done) return; done = true; d.classList.add('out'); setTimeout(() => { d.remove(); res(); }, ms(260)); };
    d.addEventListener('pointerdown', e => { e.preventDefault(); end(); });
    document.body.appendChild(d); setTimeout(end, ms(dur));
  });
}
function castNotice(pid, def) {
  return fxOverlay('castov', `<div class="caststripe"><span>Magia</span></div><div class="castwho">${esc(G.P(pid).name)} usa</div><div class="castcard">${fullCard(def, { big: true })}</div>`, 1900);
}
function sparks(n, cls) { let h = ''; for (let i = 0; i < n; i++) { const a = (i / n) * 360 + Math.random() * 12, dist = 180 + Math.random() * 260, dl = Math.random() * 300, sz = 4 + Math.random() * 7; h += `<i class="${cls}" style="--a:${a.toFixed(0)}deg;--d:${dist.toFixed(0)}px;--dl:${dl.toFixed(0)}ms;--s:${sz.toFixed(1)}px"></i>`; } return h; }
function revealRare(def, pid) {
  const who = pid === HUMAN ? 'Evochi' : esc(G.P(pid).name) + ' evoca';
  if (def.rarity === 'K') {
    let motes = ''; for (let i = 0; i < 26; i++) motes += `<i class="mote" style="left:${(Math.random() * 100).toFixed(1)}%;--dl:${(Math.random() * 1600).toFixed(0)}ms;--s:${(3 + Math.random() * 6).toFixed(1)}px;--dur:${(1800 + Math.random() * 1400).toFixed(0)}ms"></i>`;
    const runes = Array.from({ length: 16 }, (_, i) => { const t = i / 16 * Math.PI * 2; return `<text x="${(200 + Math.cos(t) * 168).toFixed(1)}" y="${(200 + Math.sin(t) * 168 + 6).toFixed(1)}" text-anchor="middle" transform="rotate(${(i / 16 * 360 + 90).toFixed(0)} ${(200 + Math.cos(t) * 168).toFixed(1)} ${(200 + Math.sin(t) * 168).toFixed(1)})">${'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊ'[i]}</text>`; }).join('');
    const circle = `<svg class="kcircle" viewBox="0 0 400 400"><circle cx="200" cy="200" r="190"/><circle cx="200" cy="200" r="146"/><polygon points="${Array.from({ length: 6 }, (_, i) => { const t = i / 6 * Math.PI * 2 - Math.PI / 2; return (200 + Math.cos(t) * 146).toFixed(1) + ',' + (200 + Math.sin(t) * 146).toFixed(1); }).join(' ')}"/><polygon points="${Array.from({ length: 6 }, (_, i) => { const t = i / 6 * Math.PI * 2 + Math.PI / 2; return (200 + Math.cos(t) * 146).toFixed(1) + ',' + (200 + Math.sin(t) * 146).toFixed(1); }).join(' ')}"/>${runes}</svg>`;
    return fxOverlay('kreveal', `<div class="kveil"></div>${circle}<div class="kpillar"></div>${motes}<div class="kcap"><small>${who}</small>Carta chiave</div><div class="kcard">${fullCard(def, { big: true })}</div><div class="kname">${esc(def.name)}</div>`, 3000);
  }
  return fxOverlay('xreveal2', `<div class="xflash"></div><div class="xrays"></div><div class="xring"></div><div class="xring r2"></div>${sparks(30, 'spark')}<div class="xcap2"><small>${who}</small>${def.rarity === 'Z' ? `${def.glyph} Zodiaco · ${def.sign}` : 'X-Rara'}</div><div class="xcard2">${fullCard(def, { big: true })}</div><div class="xname">${esc(def.name)}</div>`, 2400);
}
function onFx(e) {
  if (!G) return;
  if (HOOK.fx) HOOK.fx.forEach(f => { try { f(e); } catch (err) {} });
  if (e.pid === HUMAN && (e.k === 'enter' || e.k === 'magic' || e.k === 'brave')) { const id = e.id || (findCard(e.uid) || {}).def && findCard(e.uid).def.id; if (id) playedIds.push(id); }
  const st = save.stats;
  if (e.k === 'destroy' && e.pid !== HUMAN) st.destroyed++;
  if (e.k === 'braveFly' && e.pid === HUMAN) st.braves++;
  if (e.k === 'change' && e.pid === HUMAN) st.changes++;
  if (e.k === 'lifeLoss' && e.pid !== HUMAN) st.lives += e.n;
  if (e.k === 'cores') {
    const from0 = zoneRect(e.pid, e.from), k = e.to !== 'void' ? pkey(e.pid, e.to) : null, kf = e.from !== 'void' ? pkey(e.pid, e.from) : null;
    if (k) pend[k] = (pend[k] || 0) + e.n;
    if (kf) pout[kf] = (pout[kf] || 0) + e.n;
    fxq.push(async () => {
      await flyCores(() => { const r = zoneRect(e.pid, e.from); return r.width ? r : from0; }, () => zoneRect(e.pid, e.to), e.n, e.soul ? 'soul' : e.hit || e.from === 'life' || e.to === 'life' ? 'hit' : '',
        k ? m => { pend[k] = Math.max(0, (pend[k] || 0) - m); scheduleRender(); } : null,
        kf ? m => { pout[kf] = Math.max(0, (pout[kf] || 0) - m); scheduleRender(); } : null);
      if (e.hit) { const z = $(`z${e.pid}-life`); z && z.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 300 }); }
    });
  } else if (e.k === 'destroy') {
    const el = document.querySelector(`.mcwrap:has(.mc[data-uid="${e.uid}"]), .mc[data-uid="${e.uid}"]`);
    if (el) { const r = el.getBoundingClientRect(), html = el.outerHTML; fxq.push(async () => {
      const g = document.createElement('div'); g.className = 'shatterfx'; g.style.left = r.left + 'px'; g.style.top = r.top + 'px'; g.style.width = r.width + 'px'; g.style.animationDuration = ms(700) + 'ms';
      g.innerHTML = html; $('fx').appendChild(g); burstAt(r, e.id); await sleep(ms(500)); g.remove();
      await flyCard(r, rectOf(`z${e.pid}-gy`), e.id ? miniFace(e.id) : BACK); ptrash[e.pid] = Math.max(0, ptrash[e.pid] - 1); scheduleRender(); });
      ptrash[e.pid]++; }
  } else if (e.k === 'hit') {
    const fr = cardRect(e.src) || (e.tpid === e.pid ? null : rectOf(`mp${e.pid}`)), job = actFx(e.src === e.tgt ? null : fr, cardRect(e.tgt) || (e.tpid != null ? rectOf('f' + e.tpid) : null), e.kind, e.txt, e.group);
    if (job) fxq.push(job);
  } else if (e.k === 'lifeLoss') { fxq.push(async () => shakeFx(e.n)); const job = actFx(cardRect(e.src), rectOf(`z${e.pid}-life`), 'life', `−${e.n} vit${e.n === 1 ? 'a' : 'e'}`); if (job) fxq.push(job); fxq.push(() => banner(e.pid === HUMAN ? `Perdi ${e.n} vit${e.n === 1 ? 'a' : 'e'}!` : `${G.P(e.pid).name}: −${e.n} vit${e.n === 1 ? 'a' : 'e'}`));
  } else if (e.k === 'attack') { setAnim(e.uid, e.pid === HUMAN ? 'lungeUp' : 'lungeDown', 650); const job = actFx(cardRect(e.uid), rectOf('f' + G.opp(e.pid)), 'attack', 'Attacca'); fxq.push(job || (() => sleep(ms(550)))); }
  else if (e.k === 'block') { setAnim(e.uid, 'guard', 520); const job = actFx(cardRect(e.uid), cardRect(e.vs), 'block', 'Blocca'); fxq.push(job || (() => sleep(ms(420)))); }
  else if (e.k === 'enter') {
    const c = findCard(e.uid);
    if (c && (c.def.rarity === 'X' || c.def.rarity === 'K' || c.def.rarity === 'Z')) fxq.push(async () => { await revealRare(c.def, e.pid); setAnim(e.uid, 'enter', 620); });
    else setAnim(e.uid, 'enter', 620);
  }
  else if (e.k === 'brave') { setAnim(e.uid, 'braved', 750); fxq.push(() => sleep(ms(500))); }
  else if (e.k === 'magic') {
    // le tue magie volano dalla mano alla pila; quelle dell'avversario mostrano prima un avviso al centro
    const el = e.pid === HUMAN && e.uid != null ? document.querySelector(`#hand .mc[data-uid="${e.uid}"]`) : null, from = el ? el.getBoundingClientRect() : null;
    fxq.push(async () => {
      if (e.pid !== HUMAN) await castNotice(e.pid, CARDS[e.id]);
      await flyCard(from || { left: innerWidth / 2 - 60, top: innerHeight / 2 - 80, width: 120, height: 160 }, rectOf(`mp${e.pid}`), miniFace(e.id));
      magicPile[e.pid].push(e.id); scheduleRender();
    });
  }
  else if (e.k === 'draw') { pdraw[e.pid]++; fxq.push(async () => { await flyCard(rectOf(`z${e.pid}-deck`), handRect(e.pid), BACK); pdraw[e.pid] = Math.max(0, pdraw[e.pid] - 1); scheduleRender(); }); }
  else if (e.k === 'toTrash') {
    const el = e.uid != null ? document.querySelector(`.mc[data-uid="${e.uid}"]`) : null, fr = el ? el.getBoundingClientRect() : handRect(e.pid);
    ptrash[e.pid]++; fxq.push(async () => { await flyCard(fr, rectOf(`z${e.pid}-gy`), miniFace(e.id)); ptrash[e.pid] = Math.max(0, ptrash[e.pid] - 1); scheduleRender(); });
  }
  else if (e.k === 'mill') { ptrash[e.pid] += e.n; fxq.push(async () => { const jobs = []; for (let i = 0; i < Math.min(e.n, 6); i++) jobs.push(flyCard(rectOf(`z${e.pid}-deck`), rectOf(`z${e.pid}-gy`), BACK, i * ms(120)).then(() => { ptrash[e.pid] = Math.max(0, ptrash[e.pid] - (i === Math.min(e.n, 6) - 1 ? e.n - i : 1)); scheduleRender(); })); await Promise.all(jobs); }); }
  else if (e.k === 'fromTrash') fxq.push(() => flyCard(rectOf(`z${e.pid}-gy`), handRect(e.pid), miniFace(e.id)));
  else if (e.k === 'barrier') fxq.push(() => banner(`Barriera di ${G.P(e.pid).name}!`));
  else if (e.k === 'braveFly') {
    const from = e.from ? zoneRect(e.pid, e.from) : null;
    fxq.push(async () => {
      const t = document.querySelector(`.mc[data-uid="${e.uid}"]`); if (!t) return;
      const tr = t.getBoundingClientRect(), d = document.createElement('div'); d.className = 'braveFly';
      d.innerHTML = fullCard(CARDS[e.id]); $('fx').appendChild(d);
      const sx = from ? from.left + from.width / 2 : window.innerWidth / 2, sy = from ? from.top : window.innerHeight / 2;
      await d.animate([{ transform: `translate(${sx - 75}px,${sy - 100}px) scale(.9) rotate(-8deg)`, opacity: 0 }, { transform: `translate(${window.innerWidth / 2 - 100}px,${window.innerHeight / 2 - 160}px) scale(1.25)`, opacity: 1, offset: .45 }, { transform: `translate(${tr.left - 10}px,${tr.top - 30}px) scale(.75) rotate(8deg)`, opacity: .9 }], { duration: ms(1300), easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'forwards' }).finished;
      d.remove(); setAnim(e.uid, 'braved', 800); await sleep(ms(600));
    });
  }
  runFx();
}
// --- frecce delle azioni: chi agisce → bersaglio, con icona e scritta sul bersaglio ---
const ACT_ICON = { destroy: '✖', shoot: '◆', exhaust: '⏸', bounce: '↩', boost: '▲', weaken: '▼', refresh: '↻', attack: '⚔', block: '🛡', life: '♥' };
const actK = () => save.actFx == null ? 1 : +save.actFx;
const cardRect = uid => { const el = uid != null && document.querySelector(`.mc[data-uid="${uid}"]`); return el ? el.getBoundingClientRect() : null; };
function actFx(fromR, toR, kind, txt, short) {
  const K = actK(); if (!K || !toR || !toR.width) return null;
  const dur = ms(900) * K;
  return async () => {
    const layer = $('fx'), [tx, ty] = center(toR), NS = 'http://www.w3.org/2000/svg';
    let svg = null;
    if (fromR && fromR.width && Math.hypot(center(fromR)[0] - tx, center(fromR)[1] - ty) > 30) {
      const [fx, fy] = center(fromR), dx = tx - fx, dy = ty - fy, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      const sx = fx + ux * Math.min(40, L * .2), sy = fy + uy * Math.min(40, L * .2), ex = tx - ux * Math.min(34, L * .2), ey = ty - uy * Math.min(34, L * .2);
      const mx = (sx + ex) / 2 - uy * L * .12, my = (sy + ey) / 2 + ux * L * .12;
      svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', `actsvg k-${kind}`); svg.setAttribute('width', innerWidth); svg.setAttribute('height', innerHeight);
      svg.innerHTML = `<defs><marker id="ah-${kind}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ahp"/></marker></defs><path class="actp" d="M${sx} ${sy} Q${mx} ${my} ${ex} ${ey}"/>`;
      layer.appendChild(svg);
      const p = svg.querySelector('.actp'), len = p.getTotalLength(); p.style.strokeDasharray = len; p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: dur * .35, fill: 'forwards', easing: 'ease-out' }).onfinish = () => p.setAttribute('marker-end', `url(#ah-${kind})`);
    }
    await sleep(svg ? dur * .3 : 0);
    const tag = document.createElement('div'); tag.className = `acttag k-${kind}`; tag.style.left = tx + 'px'; tag.style.top = ty + 'px'; tag.style.animationDuration = dur * .8 + 'ms';
    tag.innerHTML = `<i>${ACT_ICON[kind] || '•'}</i>${txt ? `<b>${esc(txt)}</b>` : ''}`; layer.appendChild(tag);
    const t = document.elementFromPoint(tx, ty), mc = t && t.closest && t.closest('.mc'); if (mc) mc.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(1.8)' }, { filter: 'brightness(1)' }], { duration: dur * .4 });
    await sleep(short ? dur * .25 : dur * .7);
    setTimeout(() => { tag.remove(); svg && svg.remove(); }, short ? dur * .6 : dur * .2);
  };
}
function runFx() {
  if (fxRunning || !fxq.length) return;
  let p; p = fxRunning = (async () => { await null; while (fxq.length) { try { await fxq.shift()(); } catch (err) {} } if (fxRunning === p) fxRunning = null; })();
}
async function fxIdle() { for (let i = 0; fxRunning && i < 200; i++) await fxRunning; }
async function banner(text) { const d = document.createElement('div'); d.className = 'banner'; d.textContent = text; d.style.animationDuration = ms(1300) + 'ms'; $('fx').appendChild(d); await sleep(ms(1250)); d.remove(); }

let rq = false;
function scheduleRender() { if (rq) return; rq = true; requestAnimationFrame(() => { rq = false; renderGame(); }); }
const findCard = uid => { if (!G) return null; for (const p of G.players) for (const c of [...p.hand, ...p.field]) if (String(c.uid) === String(uid)) return c; return null; };


// ================= icone delle abilità (carte piccole) =================
const ABI = (() => {
  const s = (p, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${p}</svg>`;
  const A = {
    destroy: s('<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-6 1-9z" fill="currentColor" fill-opacity=".35"/>'),
    destroyAll: s('<path d="M7 9c.5 2 3 3 3 5.5a3 3 0 0 1-6 0C4 12 6 11 7 9zM17 9c.5 2 3 3 3 5.5a3 3 0 0 1-6 0c0-2.5 2-3.5 3-5.5zM12 3c.5 2 3 3 3 5.5a3 3 0 0 1-6 0C9 6 11 5 12 3z"/>'),
    coreShoot: s('<circle cx="9" cy="14" r="5" fill="currentColor" fill-opacity=".3"/><path d="M13 10l7-7M15 3h5v5"/>'),
    coreCharge: s('<circle cx="10" cy="14" r="6" fill="currentColor" fill-opacity=".3"/><path d="M19 3v6M16 6h6"/>'),
    exhaust: s('<path d="M4 6h6L4 13h6M14 11h6l-6 8h6"/>'),
    bounce: s('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
    boost: s('<path d="M12 20V5M5 11l7-7 7 7"/>'),
    weaken: s('<path d="M12 4v15M5 13l7 7 7-7"/>'),
    refresh: s('<path d="M20 11a8 8 0 0 0-14-5L4 8M4 3v5h5M4 13a8 8 0 0 0 14 5l2-2M20 21v-5h-5"/>'),
    rally: s('<path d="M20 11a8 8 0 0 0-14-5L4 8M4 3v5h5M4 13a8 8 0 0 0 14 5l2-2M20 21v-5h-5"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>'),
    heal: s('<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z" fill="currentColor" fill-opacity=".35"/>'),
    draw: s('<rect x="4" y="6" width="10" height="14" rx="2" transform="rotate(-10 9 13)"/><rect x="10" y="4" width="10" height="14" rx="2" fill="currentColor" fill-opacity=".3"/>'),
    discard: s('<rect x="6" y="3" width="10" height="14" rx="2"/><path d="M4 21l16-6"/>'),
    seek: s('<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>'),
    mill: s('<path d="M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0"/>'),
    revive: s('<path d="M7 21V10a5 5 0 0 1 10 0v11z"/><path d="M12 18v-6M9.5 14.5L12 12l2.5 2.5"/>'),
    raise: s('<path d="M7 12a5 5 0 0 1 10 0c0 2-1 3-2 3.5V18H9v-2.5C8 15 7 14 7 12z"/><circle cx="10" cy="12" r=".8" fill="currentColor"/><circle cx="14" cy="12" r=".8" fill="currentColor"/><path d="M4 21h16"/>'),
    barrier: s('<path d="M3 19a9 9 0 0 1 18 0z" fill="currentColor" fill-opacity=".3"/>'),
    smashNexus: s('<path d="M7 21l1-14h8l1 14zM12 3l-2 6 3 2-2 6"/>'),
    change: s('<path d="M4 8h14l-4-4M20 16H6l4 4"/>'),
    grant: s('<path d="M12 3l2.6 5.6 6 .7-4.5 4 1.3 6L12 16.3 6.6 19.3l1.3-6-4.5-4 6-.7z" fill="currentColor" fill-opacity=".3"/>'),
    steal: s('<path d="M4 12h12M12 8l4 4-4 4M20 5v14"/>'),
  };
  const K = {
    clash: s('<path d="M4 4l10 10M14 20l6-6M17 17l3 3M20 4L10 14M4 14l6 6M7 17l-3 3"/>'),
    armor: s('<path d="M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" fill="currentColor" fill-opacity=".3"/>'),
    double: s('<path d="M5 7l6 5-6 5M13 7l6 5-6 5"/>'),
    swift: s('<path d="M13 2L5 13h6l-1 9 8-12h-6z" fill="currentColor" fill-opacity=".35"/>'),
    assault: s('<path d="M4 20L14 10M14 10l-3-1 4-5 5 5-5 4-1-3z" fill="currentColor" fill-opacity=".3"/><path d="M17 17a5 5 0 0 1-8 1"/>'),
    pack: s('<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="9" r="2"/><path d="M8 18c0-3 2-6 4-6s4 3 4 6c0 2-8 2-8 0z" fill="currentColor" fill-opacity=".35"/>'),
    kin: s('<path d="M12 21V8M7 13l5-5 5 5"/><circle cx="12" cy="4" r="2"/><path d="M4 21h16"/>'),
    fam: s('<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M3 20c0-3 2-6 5-6s5 3 5 6M11 20c0-3 2-6 5-6s5 3 5 6"/>'),
    aura: s('<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>'),
  };
  const T = { summon: s('<path d="M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z" fill="currentColor"/>'), attack: s('<path d="M14 4h6v6L9 21l-6-6z" fill="currentColor"/>'), block: s('<path d="M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" fill="currentColor"/>'),
    destroyed: s('<path d="M6 11a6 6 0 0 1 12 0c0 2.5-1 3.5-2 4v3H8v-3c-1-.5-2-1.5-2-4z" fill="currentColor"/>'), flash: s('<path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="currentColor"/>'), turnStart: s('<circle cx="12" cy="12" r="6" fill="currentColor"/>'), main: s('<circle cx="12" cy="12" r="6" fill="currentColor"/>') };
  return { A, K, T };
})();
const shortK = n => n >= 1000 ? (n / 1000) + 'k' : String(n);
function abilVal(a) {
  if (a.maxBP != null) return '≤' + shortK(a.maxBP);
  if (a.maxCost != null) return '≤' + a.maxCost + '◆';
  if (a.bp != null) return (a.do === 'weaken' ? '−' : '+') + shortK(a.bp);
  if (a.n != null && a.n > 1) return '×' + a.n;
  return '';
}
// riga di icone: una per abilità; spente se non attive (livello o Soul Core); il testo completo resta nella scheda
// lvF: se indicato, solo le icone delle abilità che si attivano da quel livello ('x' = Brave e effetti temporanei)
function abilIcons(d, inst, pid, lvF) {
  const nLv = d.levels ? d.levels.length : 1; let curL = 1; const L = x => { curL = Math.min(nLv, (x && x.level) || 1); };
  const lv = inst ? G.level(inst) : 0, soulHere = inst && pid != null && G.P(pid).soul === inst;
  const dblSym = Object.values(d.symbols || {}).reduce((x, y) => x + y, 0) >= 2;
  const out = [];
  const tag = (cls, svg, title, val, need, on, trig) => `<span data-l="${curL}" class="ab ${cls} ${on ? '' : 'off'}" title="${esc(title)}">${trig ? `<i class="tg">${ABI.T[trig] || ''}</i>` : ''}${svg}${val ? `<b>${esc(val)}</b>` : ''}${need ? `<sup>${need}</sup>` : ''}</span>`;
  const isOn = x => !inst || (lv >= (x.level || 1) && (!x.soul || soulHere));
  const need = x => (x.level > 1 ? x.level : '') + (x.soul ? '●' : '');
  for (const e of d.effects || []) {
    L(e);
    const a0 = e.actions[0] || {}, svg = e.actions.length > 1 && e.actions.every(a => a.do === a0.do) ? ABI.A[a0.do] + `<b>×${e.actions.length}</b>` : ABI.A[a0.do] || ABI.A.grant;
    const famOk = !e.ifFam || !inst || pid == null || G.famCount(pid, e.ifFam, inst) > 0;
    out.push(tag('t-' + e.trigger + (e.ifFam ? ' iff' : ''), svg, effectText(e), e.actions.length === 1 ? abilVal(a0) : '', need(e) + (e.ifFam ? '+' : ''), isOn(e) && famOk, e.trigger));
  }
  for (const k of d.kw || []) {
    if (k.k === 'double' && dblSym) continue;
    L(k);
    const ttl = k.k === 'assault' ? 'Assalto: quando attacca paga 1 core e si ripristina (1/turno)' : k.k === 'swift' ? 'Evocazione Lampo: si può evocare nella fase Flash, anche prima di bloccare' : k.k === 'armor' ? 'Armatura: immune agli effetti avversari ' + k.colors.map(x => COLORS[x].it).join('/') : k.k === 'clash' ? 'Scontro: quando attacca, l\'avversario deve bloccare se può' : 'Doppio colpo';
    const dots = k.k === 'armor' ? `<i class="dots">${k.colors.map(x => `<i style="background:${COLORS[x].hex}"></i>`).join('')}</i>` : '';
    out.push(tag('kw', ABI.K[k.k] + dots, (k.level > 1 ? `[LV${k.level}] ` : '') + ttl, '', need(k), isOn(k)));
  }
  if (d.aura) L(d.aura);
  if (d.aura && d.aura.family) out.push(tag('kw', ABI.K.fam, `Famiglia: gli altri tuoi spiriti ${d.aura.family} ricevono +${fmtBP(d.aura.bp)} BP`, '+' + shortK(d.aura.bp), need(d.aura), isOn(d.aura)));
  else if (d.aura) out.push(tag('kw', ABI.K.aura, `Aura: gli spiriti ${COLORS[d.aura.color].it} ricevono +${fmtBP(d.aura.bp)} BP`, '+' + shortK(d.aura.bp), need(d.aura), isOn(d.aura)));
  if (d.pack) L(d.pack);
  if (d.pack) { const n = inst && G ? G.packBP(inst) : 0; out.push(tag('kw', ABI.K.pack, `Branco: +${fmtBP(d.pack.bp)} BP per ogni altro tuo spirito ${d.pack.family} (massimo ${d.pack.max || 3})`, inst ? (n ? '+' + shortK(n) : '') : '+' + shortK(d.pack.bp), need(d.pack), !inst || n > 0)); }
  L(null);
  if (d.kin) out.push(tag('kw', ABI.K.kin, `Richiamo: costa ${d.kin.n} in meno se hai uno spirito ${d.kin.family} in campo`, '−' + d.kin.n, '', !inst || true));
  curL = 'x';
  if (inst && inst.brave) for (const e of inst.brave.def.brave.effects || []) out.push(tag('t-' + e.trigger + ' bv', ABI.A[(e.actions[0] || {}).do] || ABI.A.grant, 'Brave: ' + effectText(e), abilVal(e.actions[0] || {}), '', true, e.trigger));
  if (inst && inst.tempKw) for (const k of inst.tempKw) if (ABI.K[k.k]) out.push(tag('kw tmp', ABI.K[k.k], 'Fino a fine turno: ' + (k.k === 'clash' ? 'Scontro' : k.k === 'double' ? 'Doppio colpo' : 'Armatura'), '', '', true));
  const list = lvF == null ? out : out.filter(h => h.startsWith(`<span data-l="${lvF}"`));
  return list.length ? `<div class="abil">${list.join('')}</div>` : '';
}
function renderAbiLegend() {
  const el = $('abiLegend'); if (!el || el.dataset.done) return; el.dataset.done = 1;
  const T = [['summon', 'Quando evocato', '#ffd75a'], ['attack', 'Quando attacca', '#ff6b5a'], ['block', 'Quando blocca', '#6ab8ff'], ['destroyed', 'Quando distrutto', '#b48cff'], ['flash', 'Flash', '#fff36b'], ['main', 'Magia / Nexus', '#8fe3a0']];
  const A = [['destroy', 'Distruggi'], ['destroyAll', 'Distruggi tutti'], ['coreShoot', 'Togli core'], ['coreCharge', 'Core extra'], ['exhaust', 'Esaurisci'], ['bounce', 'Torna in mano'], ['boost', '+BP'], ['weaken', '−BP'], ['refresh', 'Ripristina'], ['rally', 'Ripristina alleati'], ['heal', 'Cura vite'], ['draw', 'Pesca'], ['discard', 'Scarta'], ['seek', 'Cerca nel mazzo'], ['mill', 'Macina il mazzo'], ['revive', 'Riprendi dal Cimitero'], ['raise', 'Rianima'], ['barrier', 'Barriera'], ['smashNexus', 'Distruggi Nexus'], ['change', 'Cambio'], ['grant', 'Conferisci abilità'], ['steal', 'Ruba']];
  const K = [['swift', 'Evocazione Lampo'], ['assault', 'Assalto'], ['clash', 'Scontro'], ['armor', 'Armatura'], ['double', 'Doppio colpo'], ['aura', 'Aura di colore'], ['fam', 'Famiglia'], ['pack', 'Branco'], ['kin', 'Richiamo']];
  el.innerHTML = `<div class="mc" style="width:auto;border:0;background:none;cursor:default"><div class="abil">${T.map(([k, n, c]) => `<span class="ab" style="--tc:${c}"><i class="tg" style="position:static;width:12px;height:12px">${ABI.T[k]}</i>&nbsp;${n}</span>`).join('')}</div>
    <div class="abil">${A.map(([k, n]) => `<span class="ab">${ABI.A[k]}&nbsp;${n}</span>`).join('')}${K.map(([k, n]) => `<span class="ab kw">${ABI.K[k]}&nbsp;${n}</span>`).join('')}</div>
    <p class="mute" style="font-size:13px">Il bordo indica quando si attiva; il segno piccolo in alto è il livello richiesto (● = serve il Soul Core, + = serve un altro spirito della stessa famiglia). Le icone spente non sono ancora attive.</p></div>`;
}
function miniCard(c, pid, mode) {
  const d = c.def, col = COLORS[d.color].hex, lv = G.level(c), cols = colorsOf(d), col2 = cols[1] ? COLORS[cols[1]].hex : col;
  const cost = mode === 'hand' ? G.costFor(pid, d) : d.cost;
  // stesso schema della carta grande, in piccolo: tipo/famiglia, poi una riga per livello con BP, core e icone delle abilità
  let body = '';
  const onField = mode === 'field' || mode === 'pick', inst = onField ? c : null;
  let right = '';
  if (onField && d.type !== 'nexus') { const bp = G.bp(c), base = lv ? d.levels[lv - 1].bp : 0; right = `<span class="bp ${bp > base ? 'up' : bp < base ? 'dn' : ''}">${fmtBP(bp)}</span>`; }
  body += `<div class="mty"><span>${d.type === 'spirit' || d.type === 'brave' ? (d.type === 'brave' ? 'Brave · ' : '') + esc(d.family || '') : TYPE_IT[d.type]}</span>${flashMark(d, true)}${right}</div>`;
  if (d.levels) body += `<div class="mlvs">${d.levels.map((l, i) => `<div class="mlv ${onField ? (lv === i + 1 ? 'cur' : lv > i ? 'past' : 'off') : ''}"><b>LV${i + 1}</b>${l.bp != null ? `<span>${shortK(l.bp)}</span>` : ''}<i>${l.core}◆</i>${abilIcons(d, inst, pid, i + 1)}</div>`).join('')}</div>`;
  else body += `<div class="mlvs">${abilIcons(d, null, pid) || ''}</div>`;
  if (onField) {
    const soulHere = G.P(pid).soul === c, cs = shown(pid, c.uid, c.cores);
    body += `<div class="cores">${soulHere ? '<i class="core soul" title="Soul Core"></i>' : ''}${'<i class="core"></i>'.repeat(Math.max(0, cs - (soulHere ? 1 : 0)))}</div>`;
    body += abilIcons(d, c, pid, 'x');
    if (c.brave) body += `<div class="brv" style="--bc:${COLORS[c.brave.def.color].hex}" data-cid="${c.brave.def.id}" data-uid="${c.uid}">Brave: ${esc(c.brave.def.name)} +${fmtBP(c.brave.def.brave.bp)}</div>`;
  }
  let acts = '', ok = false;
  if (pid === HUMAN && G.winner == null && mode !== 'pick') {
    if (mode === 'hand' && G.flashWindow === HUMAN && (G.isFlash(d) || G.isSwift(d))) {
      const can = G.canPlay(HUMAN, c); ok = can; acts += `<button data-flash="${c.uid}" ${can ? '' : 'disabled'}>${G.isSwift(d) ? 'Evoca' : 'Flash'}</button>`;
    } else if (!busy && G.active === HUMAN && G.flashWindow == null) {
      if (mode === 'hand' && G.phase === 'main') {
        const can = G.canPlay(HUMAN, c); ok = can;
        const full = (d.type === 'spirit' || d.type === 'brave') && G.spirits(HUMAN).length >= MAX_SPIRITS, curNx = d.type === 'nexus' && G.P(HUMAN).field.find(x => x.def.type === 'nexus');
        acts += `<button data-play="${c.uid}" ${can ? '' : 'disabled'} ${full ? `title="Hai già ${MAX_SPIRITS} spiriti in campo"` : curNx ? `title="Sostituisce «${esc(curNx.def.name)}», che va nel Cimitero"` : ''}>${d.type === 'magic' ? 'Usa' : d.type === 'nexus' ? (curNx ? 'Sostituisci' : 'Schiera') : 'Evoca'}</button>`;
        if (d.type === 'brave') { const cb = G.canPlay(HUMAN, c, 'brave'); ok = ok || cb; if (cb) acts += `<button data-brave="${c.uid}" title="Evoca unendolo a un tuo spirito">Unisci</button>`; }
      }
      if (mode === 'field' && G.phase === 'main') {
        const me = G.P(HUMAN), soulHere = me.soul === c, soulFree = me.soul === 'reserve' || (me.soul && me.soul.def);
        if (d.type === 'brave' && G.canFuseField(HUMAN, c)) body += `<button class="fuseic" data-fusef="${c.uid}" title="Unisci questo Brave a un tuo spirito: i suoi core tornano nella Riserva" aria-label="Unisci a uno spirito"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg></button>`;
        if (c.brave) { const cs2 = G.canSeparate(HUMAN, c); acts += `<button data-sep="${c.uid}" ${cs2 ? '' : 'disabled'} title="Separa il Brave: torna in campo come spirito con ${G.minCores(c.brave.def)} core dalla Riserva">Separa</button>`; }
        acts += `<button data-core="${c.uid}" data-d="-1" ${c.cores ? '' : 'disabled'} aria-label="Togli un core">−◆</button><button data-core="${c.uid}" data-d="1" ${me.reserve ? '' : 'disabled'} aria-label="Aggiungi un core">+◆</button>`;
        acts += `<button data-soul="${c.uid}" ${soulHere || soulFree ? '' : 'disabled'} title="${soulHere ? 'Togli il Soul Core' : 'Metti il Soul Core'}" aria-label="${soulHere ? 'Togli il Soul Core' : 'Metti il Soul Core'}">${soulHere ? '−' : '+'}<i class="core soul" style="display:inline-block;vertical-align:middle"></i></button>`;
      }
      if (mode === 'field' && G.phase === 'attack' && d.type !== 'nexus') { const can = G.canAttack(HUMAN, c); ok = can; acts += `<button data-atk="${c.uid}" ${can ? '' : 'disabled'}>Attacca</button>`; }
    }
  }
  const an = animAttr(c.uid);
  const tuck = c.brave && mode === 'field' ? `<div class="tuck" style="--c:${COLORS[c.brave.def.color].hex}" data-cid="${c.brave.def.id}" data-uid="${c.uid}" title="Brave unito: ${esc(c.brave.def.name)}"><div class="art">${cardArt(c.brave.def)}</div><div class="tn">${esc(c.brave.def.name)}</div></div>` : '';
  if (tuck) return `<div class="mcwrap ${c.exhausted ? 'ex' : ''}">${tuck}${miniInner(c, d, col, col2, cols, cost, body, acts, ok, an, mode)}</div>`;
  return miniInner(c, d, col, col2, cols, cost, body, acts, ok, an, mode);
}
function miniInner(c, d, col, col2, cols, cost, body, acts, ok, an, mode) {
  return `<div class="mc r${d.rarity} ${mode === 'field' ? 'onf c-' + d.color : ''} ${cols[1] ? 'bi' : ''} ${mode === 'hand' ? 'hand' : ''} ${c.exhausted && mode !== 'hand' ? 'ex' : ''} ${ok ? 'ok' : ''} ${d.rarity === 'X' ? 'X' : ''} ${an.cls}" style="--c:${col};--c2:${col2};${an.style}" data-uid="${c.uid}" data-cid="${d.id}" ${mode === 'pick' ? 'tabindex="0" role="button"' : ''}>
    <div class="top"><div class="cost ${cost < d.cost ? 'down' : ''}">${cost}</div><div class="nm">${esc(d.name)}</div>${gemsHTML(d, true)}</div>
    <div class="art">${cardArt(d)}</div>${body}${acts ? `<div class="acts">${acts}</div>` : ''}</div>`;
}
const pile = (n, cls, soul) => { const shown = Math.min(n, 14); let h = soul ? '<i class="core soul"></i>' : ''; h += `<i class="core ${cls}"></i>`.repeat(Math.max(0, shown - (soul ? 1 : 0))); if (n > shown) h += `<span class="more">+${n - shown}</span>`; return h; };
function sideColHTML(pid) {
  const p = G.P(pid), nx = p.field.find(c => c.def.type === 'nexus'), pileIds = magicPile[pid], top = pileIds[pileIds.length - 1];
  const layers = Array.from({ length: Math.min(3, Math.max(0, pileIds.length - 1)) }, (_, i) => `<div class="layer" style="transform:translate(${(i + 1) * 3}px,${(i + 1) * 3}px) rotate(${(i % 2 ? 3 : -3)}deg)"></div>`).reverse().join('');
  return `<div class="lbl">Nexus</div><div class="nxslot">${nx ? miniCard(nx, pid, 'field') : '<div class="empty">Nessun Nexus<br>(massimo 1)</div>'}</div>
    <div class="lbl">Magie usate</div><button class="mpile" id="mp${pid}" data-mpile="${pid}" ${pileIds.length ? '' : 'disabled'} title="${pileIds.length ? 'Guarda tutte le magie usate' : ''}">${top ? layers + `<div class="mtop">${fullCard(CARDS[top])}</div><span class="n">${pileIds.length}</span>` : '<span class="empty">Nessuna</span>'}</button>`;
}
function zonesHTML(pid) {
  const p = G.P(pid);
  return `<div class="who2 ${pid === HUMAN && typeof profFrame === 'function' ? profFrame() : ''}">${esc(p.name)}${pid === HUMAN && typeof profTitle === 'function' ? `<small class="ptitle">${esc(profTitle())}</small>` : ''}</div>
    <div class="zn">Vite <b>${shown(pid, 'life', p.life)}</b></div><div class="pile life" id="z${pid}-life">${pile(shown(pid, 'life', p.life), 'life')}</div>
    <div class="zn">Riserva <b>${shown(pid, 'reserve', p.reserve)}</b></div><div class="pile" id="z${pid}-reserve">${pile(shown(pid, 'reserve', p.reserve), '', p.soul === 'reserve')}</div>
    <div class="zn">Cimitero core <b>${shown(pid, 'ctrash', p.coreTrash)}</b></div><div class="pile" id="z${pid}-ctrash">${pile(shown(pid, 'ctrash', p.coreTrash), '', p.soul === 'trash')}</div>
    <div class="zn2"><div class="zn" id="z${pid}-deck">Mazzo&nbsp;<b>${p.deck.length}</b></div><button class="gy" id="z${pid}-gy" data-gy="${pid}" ${p.trash.length ? '' : 'disabled'} title="Guarda il Cimitero">Cimitero&nbsp;<b>${Math.max(0, p.trash.length - ptrash[pid])}</b></button>${pid !== HUMAN ? `<div class="zn" id="z${pid}-hand">Mano&nbsp;<b>${Math.max(0, p.hand.length - pdraw[pid])}</b></div>` : ''}</div>`;
}
const PH = { start: 'Inizio', main: 'Principale', attack: 'Attacco', end: 'Fine' };
function renderGame() {
  if (!G || current !== 'game') return;
  for (const pid of [0, 1]) {
    $(`z${pid}w`).innerHTML = zonesHTML(pid);
    const f = $('f' + pid), p = G.P(pid);
    const sp = p.field.filter(c => c.def.type !== 'nexus');
    f.innerHTML = sp.map(c => miniCard(c, pid, 'field')).join('');
    f.classList.toggle('empty', !sp.length);
    $('x' + pid).innerHTML = sideColHTML(pid);
  }
  const hv = G.P(HUMAN).hand.slice(0, Math.max(0, G.P(HUMAN).hand.length - pdraw[HUMAN])); // le carte in volo compaiono quando arrivano
  $('hand').innerHTML = hv.map(c => miniCard(c, HUMAN, 'hand')).join('') || '<p class="mute">Nessuna carta in mano</p>';
  const mine = G.active === HUMAN;
  let title = G.winner != null ? (G.winner === HUMAN ? 'Vittoria!' : 'Sconfitta') : `Turno ${G.turn} · ${mine ? 'Tocca a te' : 'Tocca a ' + G.P(1).name}`;
  $('steps').innerHTML = ['start', 'main', 'attack', 'end'].map(k => `<span class="${G.phase === k ? 'on' : ''}">${PH[k]}</span>`).join('');
  let b = '', hint = '';
  if (G.flashWindow === HUMAN && G.preBlock) { title = 'Evocazione Lampo'; b = `<button class="main" id="flashOk">Continua</button>`; hint = 'Puoi evocare uno spirito con [Evocazione Lampo] e usarlo subito per bloccare.'; }
  else if (G.flashWindow === HUMAN) { title = 'Finestra Flash'; b = `<button class="main" id="flashOk">Continua</button>`; hint = 'Puoi usare le magie con [Flash] prima che la battaglia si risolva.'; }
  else if (G.winner == null && mine && !busy) {
    if (G.phase === 'main') { b = `${undoStack.length ? '<button id="undo" title="Annulla l\'ultima mossa">↶ Annulla</button>' : ''}<button class="main" id="toAtk">Fase d'attacco ›</button>`; hint = 'Gioca carte dalla mano e sposta i core (◆) tra Riserva e spiriti per alzarne il livello.'; }
    if (G.phase === 'attack') { b = `<button class="main" id="endT">Fine turno ›</button>`; hint = "Scegli gli spiriti da mandare all'attacco."; }
  }
  $('ph').textContent = title; $('pbtn').innerHTML = b; $('hint').textContent = hint;
  const tip = tutorialTip(); $('tutTip').innerHTML = tip ? `<b>Tutorial</b> ${tip}` : ''; $('tutTip').classList.toggle('on', !!tip);
  const log = $('log'), atEnd = log.scrollTop + log.clientHeight >= log.scrollHeight - 30;
  log.innerHTML = G.logLines.slice(-120).map(l => `<div class="${l.s.startsWith('—') ? 't' : ''}">${esc(l.s)}</div>`).join('');
  if (atEnd) log.scrollTop = log.scrollHeight;
}
// Annulla: si torna allo stato prima dell'ultima mossa (core, Soul Core, Brave, carte senza effetti all'evocazione).
// Magie e carte con effetti quando evocate non si possono annullare: azzerano la cronologia.
function remember(card) {
  if (!G || G.phase !== 'main' || G.active !== HUMAN) return;
  const d = card && card.def;
  if (d && (d.type === 'magic' || (d.effects || []).some(e => e.trigger === 'summon'))) { undoStack = []; return; }
  undoStack.push(G.snapshot()); if (undoStack.length > 30) undoStack.shift();
}
function doUndo() {
  if (busy || !undoStack.length || !G || G.phase !== 'main') return;
  G.restore(undoStack.pop()); pend = {}; pout = {}; pdraw = { 0: 0, 1: 0 }; ptrash = { 0: 0, 1: 0 }; anims.clear(); renderGame();
}
// avviso tra fase principale e fase d'attacco se restano cose da fare
async function beforeAttack() {
  const me = G.P(HUMAN), notes = [];
  const playable = me.hand.filter(c => G.canPlay(HUMAN, c) && !G.isFlash(c.def));
  if (playable.length) notes.push(`${playable.length === 1 ? 'una carta che puoi' : playable.length + ' carte che puoi'} giocare`);
  const lvUp = me.field.filter(c => { const lv = c.def.levels, l = G.level(c); return lv && l < lv.length && lv[l].bp != null && lv[l].core - c.cores <= me.reserve; });
  if (me.reserve > 0 && lvUp.length) notes.push(`${me.reserve} core in Riserva che possono alzare di livello ${lvUp.length === 1 ? 'uno spirito' : lvUp.length + ' spiriti'}`);
  if (notes.length && !save.noAtkWarn) {
    const r = await modal(`<h2>Passare alla fase d'attacco?</h2><p>Hai ancora ${notes.join(' e ')}.</p><label class="row mute" style="font-size:14px"><input type="checkbox" id="mNever" style="min-height:auto"> Non chiedermelo più</label>
      <div class="row" style="margin-top:12px"><button class="main" id="mYes">Vai all'attacco</button><button id="mNo">Resta</button></div>`,
      (box, close) => { $('mYes').onclick = () => { if ($('mNever').checked) { save.noAtkWarn = true; persist(); } close(true); }; $('mNo').onclick = () => close(false); $('mYes').focus(); });
    if (!r) return;
  }
  if (mainDone) { const r = mainDone; mainDone = null; undoStack = []; r(); }
}
async function act(fn) { if (busy) return; busy = true; renderGame(); try { await fn(); } finally { busy = false; renderGame(); } }
$('game').addEventListener('click', e => {
  // tocco sulla carta (non sui suoi pulsanti): apre la scheda con tutte le specifiche quando la colonna delle informazioni non è visibile o si usa il dito
  if (!e.target.closest('button') && G) {
    const card = e.target.closest('[data-cid]');
    if (card && !card.closest('#preview') && !card.closest('#modal') && (lastPtr !== 'mouse' || getComputedStyle($('preview')).display === 'none')) { openCardSheet(card); return; }
  }
  const t = e.target.closest('button'); if (!t || !G) return;
  if (t.dataset.play) { const c = findCard(t.dataset.play); remember(c); act(() => G.play(HUMAN, c, 'summon')); }
  else if (t.dataset.brave) { const c = findCard(t.dataset.brave); remember(c); act(() => G.play(HUMAN, c, 'brave')); }
  else if (t.dataset.fusef) { remember(); act(() => G.fuseField(HUMAN, findCard(t.dataset.fusef))); }
  else if (t.dataset.sep) { remember(); G.separate(HUMAN, findCard(t.dataset.sep)); renderGame(); }
  else if (t.dataset.core) { remember(); G.moveCore(HUMAN, findCard(t.dataset.core), +t.dataset.d); }
  else if (t.dataset.soul) { remember(); G.moveSoul(HUMAN, findCard(t.dataset.soul)); }
  else if (t.id === 'undo') doUndo();
  else if (t.dataset.atk) act(() => G.attack(HUMAN, findCard(t.dataset.atk)));
  else if (t.dataset.flash && !flashBusy) { flashBusy = true; G.play(HUMAN, findCard(t.dataset.flash)).finally(() => { flashBusy = false; renderGame(); }); }
  else if (t.dataset.mpile != null) { const pid = +t.dataset.mpile, list = [...magicPile[pid]].reverse();
    modal(`<h2>Magie usate da ${pid === HUMAN ? 'te' : esc(G.P(pid).name)} (${list.length})</h2><p class="mute" style="margin-top:-6px">Dalla più recente. Clic su una carta per ingrandirla.</p><div class="grid gygrid">${list.map(id => fullCard(CARDS[id])).join('')}</div><div class="row" style="margin-top:12px"><button id="mNo">Chiudi</button></div>`,
      (box, close) => { $('mNo').onclick = () => close(); box.onclick = ev => { const c = ev.target.closest('.gygrid [data-cid]'); if (c) { const id = c.dataset.cid; close(); setTimeout(() => zoom(CARDS[id]), 50); } }; $('mNo').focus(); }); }
  else if (t.id === 'flashOk' && flashDone && !flashBusy) { const r = flashDone; flashDone = null; r(); }
  else if (t.id === 'toAtk' && mainDone) beforeAttack();
  else if (t.id === 'endT' && attackDone) { const r = attackDone; attackDone = null; r(); }
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-gy]'); if (!b || !G) return;
  const p = G.P(+b.dataset.gy);
  modal(`<h2>${+b.dataset.gy === HUMAN ? 'Il tuo Cimitero' : 'Cimitero di ' + esc(p.name)} (${p.trash.length} carte)</h2><p class="mute" style="margin-top:-6px">Dalla più recente alla più vecchia. Clic su una carta per ingrandirla.</p>
    <div class="grid gygrid">${[...p.trash].reverse().map(c => fullCard(c.def)).join('')}</div><div class="row" style="margin-top:12px"><button id="mNo">Chiudi</button></div>`,
    (box, close) => { $('mNo').onclick = () => close(); box.onclick = ev => { const c = ev.target.closest('.gygrid [data-cid]'); if (c) { const id = c.dataset.cid; close(); setTimeout(() => zoom(CARDS[id]), 50); } }; $('mNo').focus(); });
});
$('quit').onclick = async () => { if (await confirmBox('Abbandonare la partita? Conta come una resa.', 'Abbandona')) { const r = endResolve; endGame(); r && r(null); } };

function chooseUI(g, pid, prompt, options, optional, ctx = {}) {
  return new Promise(async res => {
    await fxIdle(); // lascia finire l'animazione della magia prima di aprire la scelta
    const owner = c => g.players.find(p => p.field.includes(c))?.id ?? pid;
    const att = ctx.attacker;
    const dmg = att ? Math.min(g.damageOf(att), g.P(pid).life) : 0;
    const warn = att ? `<div class="lifewarn">Se non blocchi perdi <b>${dmg} vit${dmg === 1 ? 'a' : 'e'}</b>${g.hasKw(att, 'double') ? ' (Doppio colpo)' : ''}: ti ${g.P(pid).life - dmg === 1 ? 'resterebbe 1 vita' : 'resterebbero ' + (g.P(pid).life - dmg) + ' vite'}.${g.P(pid).life - dmg <= 0 ? ' <b>Perderesti la partita!</b>' : ''}</div>` : '';
    const attPanel = att ? warn + `<div class="attp"><div>${miniCard(att, owner(att), 'pick').replace('tabindex="0" role="button"', '').replace('data-uid=', 'data-x=')}</div><div class="pinfo"><p><b>Attaccante: ${esc(att.def.name)}</b></p>${infoHTML(att.def, att)}</div></div><h3 style="margin:10px 0 4px">${ctx.forced ? 'Scegli con chi bloccare (Scontro: il blocco è obbligatorio)' : 'Scegli con chi bloccare'}</h3>` : '';
    $('box').innerHTML = `<h2>${esc(prompt)}</h2>${attPanel}<div class="opts">${ctx.discard || ctx.cards ? options.map(c => fullCard(c.def, { attrs: `data-uid="${c.uid}" tabindex="0" role="button"` })).join('') : options.map(c => miniCard(c, owner(c), 'pick')).join('')}</div>${optional ? `<button id="none">${att ? `Non bloccare (−${dmg} vit${dmg === 1 ? 'a' : 'e'})` : 'Nessuno'}</button>` : ''}`;
    $('modal').classList.add('on');
    const done = i => { $('modal').classList.remove('on'); $('box').innerHTML = ''; $('box').onclick = null; $('box').onkeydown = null; res(i); };
    $('box').onclick = e => { const el = e.target.closest('[data-uid]'); if (el) done(options.findIndex(c => String(c.uid) === el.dataset.uid)); else if (e.target.id === 'none') done(-1); };
    $('box').onkeydown = e => { const el = e.target.closest('[data-uid]'); if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); el.click(); } };
    ($('box').querySelector('[data-uid]') || $('box').querySelector('button'))?.focus();
  });
}
function summonCoresUI(g, pid, card, need, opts, sumLv) {
  return new Promise(async res => {
    await fxIdle();
    const eff = (card.def.effects || []).filter(e => e.trigger === 'summon').map(e => `<li>${esc(effectText(e))}</li>`).join('');
    $('box').innerHTML = `<h2>Con quanti core evochi «${esc(card.def.name)}»?</h2><div class="pinfo"><p>Il suo effetto all'evocazione richiede il LV${sumLv}:</p><ul class="effl">${eff}</ul><p>Riserva disponibile: ${g.P(pid).reserve} core.</p></div>
      <div class="row" style="margin-top:12px"><button id="sc0">${need} core (LV1, senza effetto)</button>${opts.map(o => `<button class="${o.lv >= sumLv ? 'main' : ''}" data-sc="${o.core - need}">${o.core} core (LV${o.lv}${o.lv >= sumLv ? ', effetto attivo' : ''})</button>`).join('')}</div>`;
    $('modal').classList.add('on');
    const done = v => { $('modal').classList.remove('on'); $('box').innerHTML = ''; $('box').onclick = null; res(v); };
    $('box').onclick = e => { const b = e.target.closest('button'); if (!b) return; done(b.id === 'sc0' ? 0 : +b.dataset.sc); };
    $('box').querySelector('button.main, button')?.focus();
  });
}
const Human = {
  mulligan: g => new Promise(res => { renderGame();
    modal(`<h2>La tua mano iniziale</h2><p class="mute">Puoi cambiarla una volta: le carte tornano nel mazzo e ne peschi altrettante.</p><div class="grid gygrid">${g.P(HUMAN).hand.map(c => fullCard(c.def)).join('')}</div>
      <div class="row" style="margin-top:12px"><button class="main" id="mYes">Tieni la mano</button><button id="mMul">Cambia mano</button></div>`,
      (box, close) => { $('mYes').onclick = () => { close(); res(false); }; $('mMul').onclick = () => { close(); res(true); }; $('mYes').focus(); }); }),
  summonCores: summonCoresUI,
  choose: chooseUI,
  main: () => new Promise(r => { mainDone = r; undoStack = []; renderGame(); }),
  attack: g => new Promise(r => { attackDone = r; renderGame(); }),
  flash: g => g.P(HUMAN).hand.some(c => g.canPlay(HUMAN, c)) ? new Promise(r => { flashDone = r; renderGame(); }) : Promise.resolve(),
};
function botFor(level, mods) {
  const base = makeAI(level, mods);
  const origChoose = base.choose;
  base.choose = async function (...a) { await fxIdle(); await sleep(ms(380)); return origChoose.apply(this, a); };
  return base;
}
function endGame() { gameId++; G = null; document.querySelectorAll('.fxov').forEach(x => x.remove()); mainDone = attackDone = flashDone = null; busy = flashBusy = false; $('modal').classList.remove('on'); fxq.length = 0; $('fx').innerHTML = ''; endResolve = null; }
function startGame(cfg) {
  HOOK.start.forEach(f => { try { const r = f(cfg); if (r) cfg = r; } catch (e) { console.error(e); } });
  if (isClassic() && FMT_MODES.includes(cfg.mode)) cfg = { ...cfg, rules: classicRules(cfg.rules, cfg.mode), foe: classicize(cfg.foe), classic: true };
  return new Promise(async resolve => {
    endGame(); const id = gameId; endResolve = resolve;
    show('game');
    $('preview').innerHTML = '<p class="mute"><span class="hv">Passa sopra una carta per vederla per intero</span><span class="tc">Tocca una carta per vedere tutte le sue specifiche</span></p>';
    let lastTurn = -1;
    pend = {}; pout = {}; pdraw = { 0: 0, 1: 0 }; ptrash = { 0: 0, 1: 0 }; magicPile = { 0: [], 1: [] }; playedIds = []; tutOn = !!cfg.tutorial;
    G = new Game(CARDS, [cfg.mine, cfg.foe], [Human, botFor(cfg.level, cfg.aiMods)], {
      names: ['Tu', cfg.foeName], rules: cfg.rules,
      onChange: () => { if (id !== gameId) return; scheduleRender(); if (G && G.winner != null) for (const k of ['mainDone', 'attackDone', 'flashDone']) { const r = { mainDone, attackDone, flashDone }[k]; if (r) { if (k === 'mainDone') mainDone = null; if (k === 'attackDone') attackDone = null; if (k === 'flashDone') flashDone = null; setTimeout(r); } } if (G && G.turn !== lastTurn && G.phase === 'start') { lastTurn = G.turn; HOOK.turn.forEach(f => { try { f(G, cfg); } catch (e) { console.error(e); } }); fxq.push(() => banner(G.active === HUMAN ? 'Il tuo turno' : `Turno di ${G.P(1).name}`)); runFx(); } },
      fx: e => { if (id === gameId) onFx(e); },
      pause: async pid => { if (id !== gameId) return; await fxIdle(); if (pid !== HUMAN) await sleep(ms(420)); },
    });
    renderGame();
    let winner = null;
    try { winner = await (cfg.puzzle ? G.startPuzzle(cfg.puzzle) : G.start()); } catch (e) { if (id !== gameId) return; console.error(e); }
    if (id !== gameId) return;
    await fxIdle(); renderGame();
    const win = winner === HUMAN;
    if (!cfg.puzzle && !cfg.tutorial) await endFx(win);
    const lines = cfg.noReward ? [] : afterGame(win, cfg, G.P(HUMAN).maxLife || G.rules.life, G.P(HUMAN).life, cfg.mine);
    if (cfg.onEnd) lines.push(...(cfg.onEnd(win) || []));
    recordGame(win, cfg);
    LAST_LOG = { foe: cfg.foeName, win, puzzle: !!cfg.puzzle, turns: G.turn, me: G.P(HUMAN).life, foeLife: G.P(1 - HUMAN).life, lines: G.logLines.map(l => ({ t: l.t, s: l.s })) };
    await modal(`<div class="end"><h2>${cfg.puzzle ? (win ? 'Enigma risolto!' : 'Enigma non risolto') : win ? 'Vittoria!' : 'Sconfitta'}</h2><p class="mute">${cfg.puzzle ? (win ? 'Ottimo lavoro.' : 'Riprova: rileggi il suggerimento.') : `${win ? 'Hai battuto ' : 'Ha vinto '}${esc(cfg.foeName)}${win ? '.' : '. Ritenta!'}`}</p>${save.story.started && lines.length ? `<div class="gains">${lines.map(l => `<p class="gems">◆ ${esc(l)}</p>`).join('')}</div>` : ''}<div class="row" style="justify-content:center"><button class="main" id="mOk">Continua</button><button id="mLog">Rivedi la partita</button></div></div>`, (b, close) => { $('mOk').onclick = () => close(); $('mLog').onclick = () => close('log'); $('mOk').focus(); }).then(r => r === 'log' ? showLog(LAST_LOG) : null);
    endGame(); resolve(win);
  });
}

// ===== Arena degli Spiriti · funzioni aggiuntive (v23.5) =====
// Livello del giocatore e aspetto, Laboratorio carte, premi dei set, testo grande, audio,
// riassunto del turno avversario, consiglio della mossa, statistiche per carta, codici di mazzo e salvataggio.
window.EXTRA_SCREENS = window.EXTRA_SCREENS || {};

// ---------------- profilo: livello, aspetto ----------------
function prof() {
  const p = save.prof = save.prof || {};
  if (p.xp == null) p.xp = 0; if (p.lv == null) p.lv = 1;
  p.back = p.back || 'std'; p.frame = p.frame || 'std'; p.title = p.title || 'apprendista'; p.field = p.field || 'std';
  p.gold = p.gold || {}; p.sets = p.sets || {}; p.cstats = p.cstats || {};
  return p;
}
const XP_NEED = lv => 300 + 100 * (lv - 1);           // punti per passare dal livello lv al successivo
const XP_GAME = (win, cfg) => (win ? 120 : 50) + ({ hard: 30, expert: 60 }[cfg.level] || 0) + (cfg.mode === 'story' && win ? 30 : 0);
let BACKS = [['std', 'Classico', 1], ['fire', 'Brace', 3], ['night', 'Notte', 6], ['forest', 'Foresta', 9], ['star', 'Stelle', 12], ['gold', 'Oro', 20], ['zod', 'Zodiaco', 30]];
const FRAMES = [['std', 'Nessuna', 1], ['silver', 'Argento', 4], ['gold', 'Oro', 8], ['flame', 'Fiamma', 15], ['prism', 'Prisma', 25]];
const TITLES = [['apprendista', 'Apprendista', 1], ['evocatore', 'Evocatore', 2], ['portatore', 'Portatore', 5], ['guardiano', 'Guardiano di Vael', 10], ['maestro', 'Maestro degli Spiriti', 15], ['campione', 'Campione delle Sei Terre', 20], ['leggenda', 'Leggenda', 30], ['zodiaco', "Signore dello Zodiaco", 40]];
let FIELDS = [['std', 'Arena', 1], ['volcano', 'Vulcano', 5], ['forest', 'Foresta', 7], ['abyss', 'Abisso', 11], ['sky', 'Cielo', 14], ['cosmos', 'Cosmo', 18]];
// v25: dorsi e campi solo del negozio (livello 0) + acquisto anticipato di quelli a livello
BACKS.push(['wave', 'Onde', 0], ['ruby', 'Rubino', 0], ['aurora', 'Aurora', 0], ['varco', 'Varco', 0]);
FIELDS.push(['glacier', 'Ghiacciaio', 0], ['sanctum', 'Santuario', 0], ['tela', 'Tela dei Mondi', 0]);
const lookOwned = (key, id) => !!(prof().owned || {})[key + ':' + id];
const lookLocked = (key, id, lv) => (lv === 0 || prof().lv < lv) && !lookOwned(key, id);
const lookPrice = lv => lv === 0 ? 600 : 150 + 40 * lv;
function profFrame() { return 'pf-' + prof().frame; }
function profTitle() { const t = TITLES.find(x => x[0] === prof().title); return t ? t[1] : ''; }
function applyLook() {
  const p = prof(); document.body.dataset.back = p.back; document.body.dataset.field = p.field;
  document.body.classList.toggle('bigtext', !!save.bigText);
}
function gainXP(n) {
  const p = prof(), ups = [];
  p.xp += n;
  while (p.xp >= XP_NEED(p.lv) && p.lv < 60) {
    p.xp -= XP_NEED(p.lv); p.lv++;
    const kind = p.lv % 10 === 0 ? 'L' : p.lv % 5 === 0 ? 'G' : p.lv % 2 === 0 ? 'N' : null;
    if (kind) grantPacks(1, 0, kind, true); else earn(100);
    const un = [...BACKS.map(x => ['dorso', x]), ...FRAMES.map(x => ['cornice', x]), ...TITLES.map(x => ['titolo', x]), ...FIELDS.map(x => ['campo', x])].filter(([, x]) => x[2] === p.lv && x[2] > 1).map(([k, x]) => `${k} «${x[1]}»`);
    ups.push(`Livello ${p.lv}! Premio: ${{ N: 'Bustina', G: 'Pacchetto Oro', L: 'Pacchetto Leggendario' }[kind] || '100 cristalli'}${un.length ? ' · sbloccato ' + un.join(', ') : ''}`);
  }
  persist();
  return ups;
}

// ---------------- premi dei set completati ----------------
const SET_NAMES = { E: 'Avanguardia', D: 'Contrasti', A: 'Base', B: 'Espansione', C: 'Scontro', N: 'Nexus', L: 'Lampo', T: 'Assalto', M: 'Arcani', F: 'Famiglie e Alleanze', Z: 'Zodiaco' };
function setProgress() {
  const coll = save.story.coll || {}, out = {};
  for (const id of ALL_IDS) { const s = setOf(id); if (!SET_NAMES[s] || CARDS[id].rarity === 'K') continue; (out[s] = out[s] || { n: 0, have: 0, ids: [] }); out[s].n++; out[s].ids.push(id); if (coll[id]) out[s].have++; }
  return out;
}
// carta dorata: la carta più rara e meglio valutata del set
const goldPick = ids => [...ids].sort((a, b) => ('ZXRC'.indexOf(CARDS[a].rarity) - 'ZXRC'.indexOf(CARDS[b].rarity)) || ((CARD_RATING[b] || .5) - (CARD_RATING[a] || .5)))[0];
function checkSets(quiet) {
  if (!save.story.started) return [];
  const p = prof(), sp = setProgress(), done = [];
  for (const [s, v] of Object.entries(sp)) if (v.have >= v.n && !p.sets[s]) {
    p.sets[s] = new Date().toISOString().slice(0, 10);
    const g = goldPick(v.ids); p.gold[g] = true; grantPacks(1, 0, 'L', true);
    done.push(`Set «${SET_NAMES[s]}» completato! Pacchetto Leggendario e «${CARDS[g].name}» dorata.`);
  }
  if (done.length) { persist(); if (!quiet) done.forEach(t => toast(t)); }
  return done;
}
window.isGold = id => !!(save.prof && save.prof.gold && save.prof.gold[id]);

// ---------------- schermata Profilo ----------------
EXTRA_SCREENS.prof = function renderProf() {
  const p = prof(), need = XP_NEED(p.lv), sp = setProgress();
  const pick = (list, key, label) => `<div class="item col"><h3>${label}</h3><div class="row pkrow">${list.map(([id, name, lv]) => `<button class="pk ${p[key] === id ? 'on' : ''} ${lookLocked(key, id, lv) ? 'lock' : ''}" data-pk="${key}" data-v="${id}" ${lookLocked(key, id, lv) ? 'disabled' : ''}>${key === 'back' ? `<i class="bkprev bk-${id}"></i>` : key === 'field' ? `<i class="fdprev fd-${id}"></i>` : key === 'frame' ? `<i class="frprev pf-${id}">Tu</i>` : ''}<span>${esc(name)}</span>${lookLocked(key, id, lv) ? `<small>${lv ? `liv. ${lv} o negozio` : 'negozio'}</small>` : ''}</button>`).join('')}</div></div>`;
  $('profBody').innerHTML = `<div class="item col lvbox"><div class="row" style="justify-content:space-between;width:100%"><div><span class="mute">Livello</span><div class="lvbig">${p.lv}</div></div><div style="flex:1;min-width:200px"><div class="mute" style="font-size:13px">${p.xp} / ${need} punti esperienza · ${esc(profTitle())}</div><div class="xpbar"><i style="width:${Math.round(100 * p.xp / need)}%"></i></div>
      <div class="mute" style="font-size:12.5px;margin-top:6px">Ogni partita dà esperienza (vittoria 120, sconfitta 50, di più a difficoltà alta e nella storia). Livelli pari: una Bustina (dispari: 100 cristalli); ogni 5: un Pacchetto Oro; ogni 10: un Leggendario. Alcuni livelli sbloccano dorsi, cornici, titoli e campi.</div></div></div></div>
    ${pick(TITLES, 'title', 'Titolo')}${pick(FRAMES, 'frame', 'Cornice del nome')}${pick(BACKS, 'back', 'Dorso delle carte')}${pick(FIELDS, 'field', 'Campo di gioco')}
    <div class="item col"><h3>Set da completare</h3><p class="mute" style="font-size:13px">Possiedi almeno una copia di ogni carta di un set (le carte chiave non contano): ricevi un Pacchetto Leggendario e la versione dorata della carta migliore del set.</p>
      <div class="setgrid">${Object.entries(sp).map(([s, v]) => { const g = goldPick(v.ids); return `<div class="setc ${p.sets[s] ? 'done' : ''}"><b>${SET_NAMES[s]}</b><div class="xpbar"><i style="width:${Math.round(100 * v.have / v.n)}%"></i></div><span class="mute">${v.have}/${v.n}${p.sets[s] ? ' · completato' : ''}</span><small>Premio: «${esc(CARDS[g].name)}» dorata</small></div>`; }).join('')}</div></div>`;
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-pk]'); if (!b || b.disabled) return;
  prof()[b.dataset.pk] = b.dataset.v; persist(); applyLook(); EXTRA_SCREENS.prof();
});

// ---------------- Laboratorio ----------------
const ESS_GET = { C: 8, R: 30, X: 150, K: 300, Z: 500 }, ESS_COST = { C: 30, R: 120, X: 600, K: 2000, Z: 4000 };
const labF = {};
EXTRA_SCREENS.lab = function renderLab() {
  const st = save.story;
  if (!st.started) { $('labBody').innerHTML = '<p class="mute">Inizia la storia per avere una collezione.</p>'; return; }
  const extra = Object.keys(st.coll).filter(id => CARDS[id] && ESS_GET[CARDS[id].rarity]).reduce((s, id) => s + Math.max(0, (st.coll[id] || 0) - maxCopies(id)) * ESS_GET[CARDS[id].rarity], 0);
  $('labBody').innerHTML = `<div class="item"><div><h3>Essenza: ◈ ${st.essence || 0}</h3><span class="mute" style="font-size:13.5px">Le copie in più diventano Essenza: Comune ${ESS_GET.C}, Rara ${ESS_GET.R}, X-Rara ${ESS_GET.X}, Chiave ${ESS_GET.K}, Zodiaco ${ESS_GET.Z}. Con l'Essenza crei la carta che vuoi: Comune ${ESS_COST.C}, Rara ${ESS_COST.R}, X-Rara ${ESS_COST.X}, Chiave ${ESS_COST.K}, Zodiaco ${ESS_COST.Z}. Si guadagna anche con le missioni del giorno.</span></div>
      <button class="main" id="labMelt" ${extra ? '' : 'disabled'}>Trasforma le copie in più (+◈ ${extra})</button></div>
    <div class="filters" id="labF"></div><div id="labGrid"></div>`;
  filterUI($('labF'), labF, drawLab); drawLab();
};
function drawLab() {
  const st = save.story, ess = st.essence || 0, ids = applyFilter(ALL_IDS, labF).filter(id => ESS_COST[CARDS[id].rarity]);
  $('labGrid').innerHTML = `<div class="grid">${ids.map(id => { const c = ESS_COST[CARDS[id].rarity]; return `<div class="shopc">${fullCard(CARDS[id], { count: st.coll[id] || 0 })}<button data-craft="${id}" ${ess >= c && (st.coll[id] || 0) < maxCopies(id) ? '' : 'disabled'}>${(st.coll[id] || 0) >= maxCopies(id) ? 'Al massimo' : `Crea · ◈ ${c}`}</button></div>`; }).join('') || '<p class="mute">Nessuna carta.</p>'}</div>`;
}
document.addEventListener('click', async e => {
  const b = e.target.closest('#labMelt, [data-craft]'); if (!b || !$('lab').classList.contains('on')) return;
  const st = save.story;
  if (b.id === 'labMelt') {
    let got = 0; for (const id of Object.keys(st.coll)) { const r = CARDS[id] && CARDS[id].rarity, k = Math.max(0, st.coll[id] - maxCopies(id)); if (k && ESS_GET[r]) { got += k * ESS_GET[r]; st.coll[id] -= k; } }
    st.essence = (st.essence || 0) + got; persist(); toast(`+◈ ${got} Essenza`); EXTRA_SCREENS.lab(); return;
  }
  const id = b.dataset.craft, c = ESS_COST[CARDS[id].rarity];
  if ((st.essence || 0) < c || (st.coll[id] || 0) >= maxCopies(id)) return;
  st.essence -= c; st.coll[id] = (st.coll[id] || 0) + 1; persist(); checkSets(); toast(`Creata «${CARDS[id].name}»`); EXTRA_SCREENS.lab();
});

// ---------------- statistiche per carta ----------------
HOOK.game.push((win, cfg, played) => {
  const p = prof();
  if (cfg.mine && cfg.mode !== 'draft') {
    for (const id of new Set(cfg.mine)) { const s = p.cstats[id] = p.cstats[id] || [0, 0, 0]; s[0]++; if (win) s[1]++; }
    for (const id of new Set(played || [])) { const s = p.cstats[id] = p.cstats[id] || [0, 0, 0]; s[2]++; }
  }
  const ups = gainXP(XP_GAME(win, cfg));
  checkSets(true);
  setTimeout(() => ups.forEach(t => toast(t)), 900);
});
HOOK.stats.push(el => {
  const cs = prof().cstats, rows = Object.entries(cs).filter(([id]) => CARDS[id]);
  if (!rows.length) return;
  const wr = ([, s]) => s[1] / s[0];
  const best = rows.filter(([, s]) => s[0] >= 4).sort((a, b) => wr(b) - wr(a) || b[1][0] - a[1][0]).slice(0, 8);
  const most = rows.sort((a, b) => b[1][2] - a[1][2]).slice(0, 8);
  const never = rows.filter(([, s]) => s[0] >= 5 && !s[2]).slice(0, 8);
  const line = ([id, s]) => `<li><span class="cnm" data-cid="${id}">${esc(CARDS[id].name)}</span><span class="mute">${s[0]} partite · ${Math.round(100 * s[1] / s[0])}% vinte · giocata ${s[2]} volte</span></li>`;
  el.insertAdjacentHTML('beforeend', `<div class="item col"><h3>Le tue carte</h3>
    <div class="cstat"><div><b>Con queste vinci di più</b> <span class="mute">(almeno 4 partite nel mazzo)</span><ul>${best.map(line).join('') || '<li class="mute">Servono più partite.</li>'}</ul></div>
    <div><b>Le più giocate</b><ul>${most.map(line).join('')}</ul></div>
    ${never.length ? `<div><b>Nel mazzo ma mai giocate</b> <span class="mute">(da cambiare?)</span><ul>${never.map(line).join('')}</ul></div>` : ''}</div>
    <div class="row"><button data-go="decks" id="goRec">Mazzi consigliati con la tua collezione</button></div></div>`);
});
document.addEventListener('click', e => { const b = e.target.closest('#goRec'); if (b) setTimeout(() => { deckView = 'rec'; renderDecks('story'); }, 50); });

// ---------------- riassunto del turno avversario ----------------
let aiFrom = -1, lastSummary = [];
HOOK.turn.push(g => {
  if (g.active !== HUMAN) { aiFrom = g.logLines.length; return; }
  if (aiFrom < 0) return;
  const lines = g.logLines.slice(aiFrom).map(l => l.s).filter(s => !/^—|Turno \d/.test(s));
  aiFrom = -1; lastSummary = lines;
  if (lines.length && save.summary !== false) setTimeout(() => showSummary(true), 700);
});
function showSummary(auto) {
  document.querySelectorAll('.sumpanel').forEach(x => x.remove());
  if (!lastSummary.length) { if (!auto) toast("Nessun turno dell'avversario da riassumere."); return; }
  const d = document.createElement('div'); d.className = 'sumpanel';
  d.innerHTML = `<div class="row" style="justify-content:space-between"><b>Turno dell'avversario</b><button class="ghost" data-x>✕</button></div><ol>${lastSummary.slice(-12).map(s => `<li>${esc(s)}</li>`).join('')}</ol><label class="mute" style="font-size:12px"><input type="checkbox" data-auto ${save.summary !== false ? 'checked' : ''}> Mostra a ogni turno</label>`;
  d.onclick = e => { if (e.target.closest('[data-x]')) d.remove(); const c = e.target.closest('[data-auto]'); if (c) { save.summary = c.checked; persist(); } };
  document.body.appendChild(d);
  if (auto) setTimeout(() => d.isConnected && d.classList.add('fade'), 9000);
}
$('sumBtn').onclick = () => showSummary(false);

// ---------------- consiglio: cosa farebbe l'IA al tuo posto ----------------
$('hintBtn').onclick = async () => {
  if (!G || G.winner != null || G.active !== HUMAN || !['main', 'attack'].includes(G.phase) || G.flashWindow != null) { toast('Il consiglio è disponibile nel tuo turno, in fase principale o di attacco.'); return; }
  const b = $('hintBtn'); b.disabled = true; b.textContent = 'Penso…';
  try {
    const c = G.cloneFor(HUMAN), lines = [];
    c.log = s => lines.push(s); c.players[HUMAN].name = 'Tu';
    const ai = makeAI('hard');
    if (c.phase === 'main') await ai.main(c, HUMAN); else await ai.attack(c, HUMAN);
    const tips = lines.filter(s => !/^Strategia/.test(s) && (/^Tu /.test(s) || /Assalto|evoca|attacca|usa la magia|unisce|schiera|sposta/.test(s))).slice(0, 5);
    await modal(`<h2>Consiglio</h2><p class="mute">Ecco cosa farebbe l'IA Difficile al tuo posto ${G.phase === 'main' ? 'in questa fase principale' : 'in questa fase di attacco'}:</p>${tips.length ? `<ol class="hintl">${tips.map(t => `<li>${esc(t.replace(/^Tu /, ''))}</li>`).join('')}</ol>` : `<p>${G.phase === 'main' ? 'Nessuna giocata conveniente: passa alla fase di attacco (o sposta core per alzare il livello).' : 'Meglio non attaccare in questo momento.'}</p>`}<p class="mute" style="font-size:12.5px">Le carte nella mano dell'avversario sono sconosciute: il consiglio è una stima.</p><div class="row"><button class="main" id="mYes">Ok</button></div>`, (box, close) => { $('mYes').onclick = () => close(); });
  } catch (err) { console.error(err); toast('Non riesco a calcolare un consiglio ora.'); }
  b.disabled = false; b.textContent = 'Consiglio';
};

// ---------------- audio generato (WebAudio): effetti e musica ----------------
const AU = { ctx: null, fx: null, mus: null, timer: null, step: 0 };
const volFx = () => (save.volFx ?? 60) / 100, volMus = () => (save.volMus ?? 25) / 100;
function auInit() {
  if (AU.ctx) return AU.ctx;
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
  AU.ctx = new C(); AU.fx = AU.ctx.createGain(); AU.mus = AU.ctx.createGain();
  AU.fx.connect(AU.ctx.destination); AU.mus.connect(AU.ctx.destination); auVol(); return AU.ctx;
}
function auVol() { if (!AU.ctx) return; AU.fx.gain.value = volFx() * .5; AU.mus.gain.value = volMus() * .22; if (volMus() > 0) musicStart(); else musicStop(); }
function tone(f, d, type = 'sine', at = 0, v = 1, dest, slide) {
  const c = AU.ctx; if (!c) return; const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d);
  o.connect(g); g.connect(dest || AU.fx); o.start(t); o.stop(t + d + .05);
}
function noise(d, at = 0, v = .6, hp = 800) {
  const c = AU.ctx; if (!c) return; const t = c.currentTime + at, n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * d, c.sampleRate), ch = b.getChannelData(0);
  for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
  const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; const g = c.createGain(); g.gain.value = v;
  n.buffer = b; n.connect(f); f.connect(g); g.connect(AU.fx); n.start(t);
}
const SFX = {
  enter: () => { tone(523, .18, 'triangle', 0, .5); tone(784, .22, 'triangle', .07, .45); tone(1047, .3, 'sine', .14, .35); },
  attack: () => { noise(.25, 0, .5, 1200); tone(220, .2, 'sawtooth', 0, .2, null, 110); },
  destroy: () => { noise(.35, 0, .7, 300); tone(140, .3, 'square', 0, .25, null, 60); },
  life: () => { tone(110, .35, 'sine', 0, .8, null, 55); noise(.15, 0, .3, 200); },
  magic: () => { [880, 1175, 1568, 2093].forEach((f, i) => tone(f, .25, 'sine', i * .05, .25)); },
  block: () => { tone(330, .12, 'square', 0, .25); tone(247, .18, 'square', .05, .2); },
  win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, .35, 'triangle', i * .12, .45)); },
  lose: () => { [392, 330, 262, 196].forEach((f, i) => tone(f, .4, 'triangle', i * .15, .4)); },
  pack: () => { [784, 988, 1319].forEach((f, i) => tone(f, .3, 'sine', i * .08, .3)); },
};
function sfx(k) { if (!volFx() || !auInit()) return; if (AU.ctx.state === 'suspended') AU.ctx.resume(); try { SFX[k](); } catch (e) {} }
// musica: accordi lenti e un arpeggio leggero (La minore, Fa, Do, Sol)
const CHORDS = [[220, 261.6, 329.6], [174.6, 220, 261.6], [261.6, 329.6, 392], [196, 246.9, 293.7]];
function musicStart() {
  if (AU.timer || !AU.ctx || !volMus()) return;
  const beat = () => { const ch = CHORDS[Math.floor(AU.step / 8) % 4], i = AU.step % 8;
    if (i === 0) ch.forEach(f => tone(f / 2, 3.6, 'sine', 0, .5, AU.mus));
    if (i % 2 === 0) tone(ch[(i / 2) % 3] * 2, .5, 'triangle', 0, .25, AU.mus);
    AU.step++; };
  beat(); AU.timer = setInterval(beat, 450);
}
function musicStop() { clearInterval(AU.timer); AU.timer = null; }
HOOK.fx = HOOK.fx || [];
HOOK.fx.push(e => {
  if (e.k === 'enter') sfx('enter'); else if (e.k === 'attack') sfx('attack'); else if (e.k === 'destroy') sfx('destroy');
  else if (e.k === 'lifeLoss') sfx('life'); else if (e.k === 'magic') sfx('magic'); else if (e.k === 'block') sfx('block');
});
HOOK.game.push(win => sfx(win ? 'win' : 'lose'));
document.addEventListener('pointerdown', function once() { if (volFx() || volMus()) { auInit(); if (AU.ctx && AU.ctx.state === 'suspended') AU.ctx.resume(); auVol(); } document.removeEventListener('pointerdown', once); });

// ---------------- opzioni nel menu ----------------
function initOpts() {
  $('volFx').value = save.volFx ?? 60; $('volMus').value = save.volMus ?? 25; $('bigText').checked = !!save.bigText;
  $('volFx').oninput = () => { save.volFx = +$('volFx').value; persist(); auInit(); auVol(); };
  $('volFx').onchange = () => sfx('enter');
  $('volMus').oninput = () => { save.volMus = +$('volMus').value; persist(); auInit(); auVol(); };
  $('bigText').onchange = () => { save.bigText = $('bigText').checked; persist(); applyLook(); };
  if ($('artStyleSel')) { $('artStyleSel').value = save.artStyle || 'A'; $('artStyleSel').onchange = () => { save.artStyle = $('artStyleSel').value; persist(); setArtStyle(save.artStyle); toast(save.artStyle === 'B' ? 'Illustrazioni: stile ricco.' : 'Illustrazioni: stile pulito.'); if (current === 'coll') renderColl(); }; }
  if ($('styOnHome')) { $('styOnHome').checked = !!(save.style && save.style.on); $('styOnHome').onchange = () => { sty().on = $('styOnHome').checked; persist(); toast($('styOnHome').checked ? 'Studio del tuo stile attivo: lo trovi nel Profilo.' : 'Studio del tuo stile spento.'); }; }
}
HOOK.home.push(() => {
  initOpts(); applyLook(); checkSets();
  const p = prof(); if ($('tProf')) $('tProf').textContent = `Livello ${p.lv} · ${profTitle()}`;
  if ($('tLab')) $('tLab').textContent = `Essenza ◈ ${save.story.essence || 0} · crea le carte che ti mancano`;
});

// ---------------- codice del mazzo ----------------
const deckCode = ids => { const m = {}; ids.forEach(id => m[id] = (m[id] || 0) + 1); return 'ADS1-' + Object.entries(m).map(([id, n]) => n > 1 ? `${id}*${n}` : id).join('.'); };
function parseDeckCode(t) {
  const m = String(t || '').trim().match(/ADS1-([\w*.]+)/); if (!m) return null;
  const ids = []; for (const part of m[1].split('.')) { const [id, n] = part.split('*'); if (CARDS[id]) for (let i = 0; i < Math.min(+(n || 1), maxCopies(id)); i++) ids.push(id); }
  return ids.length ? ids : null;
}
async function copyText(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { return false; } }
function codeBox(title, text, note) {
  return modal(`<h2>${title}</h2><p class="mute" style="font-size:13px">${note}</p><textarea class="codebox" readonly>${esc(text)}</textarea><div class="row"><button class="main" id="mYes">Copia</button><button id="mNo">Chiudi</button></div>`,
    (box, close) => { const ta = box.querySelector('textarea'); ta.select(); $('mYes').onclick = async () => { ta.select(); const ok = await copyText(text); toast(ok ? 'Copiato.' : 'Seleziona il testo e copialo a mano.'); }; $('mNo').onclick = () => close(); });
}
function pasteBox(title, note) {
  return modal(`<h2>${title}</h2><p class="mute" style="font-size:13px">${note}</p><textarea class="codebox" placeholder="Incolla qui il codice"></textarea><div class="row"><button class="main" id="mYes">Usa il codice</button><button id="mNo">Annulla</button></div>`,
    (box, close) => { $('mYes').onclick = () => close(box.querySelector('textarea').value); $('mNo').onclick = () => close(null); });
}
// pulsanti nell'editor dei mazzi
(function addEditorCodes() {
  const bar = document.querySelector('#editor .bar .row'); if (!bar || $('edCode')) return;
  bar.insertAdjacentHTML('afterbegin', '<button id="edCode" title="Copia il codice di questo mazzo">Codice</button><button id="edPaste" title="Incolla il codice di un mazzo">Incolla codice</button>');
  $('edCode').onclick = () => codeBox('Codice del mazzo', deckCode(ED.ids), 'Copialo per salvarlo o per caricare lo stesso mazzo su un altro dispositivo (iPad o versione web).');
  $('edPaste').onclick = async () => {
    const t = await pasteBox('Incolla il codice di un mazzo', 'Le carte sostituiscono quelle del mazzo che stai modificando.'); if (t == null) return;
    const ids = parseDeckCode(t); if (!ids) { toast('Codice non valido.'); return; }
    let miss = 0; if (ED.tab === 'story') { const have = {}; ED.ids = ids.filter(id => { have[id] = (have[id] || 0) + 1; const ok = have[id] <= (save.story.coll[id] || 0); if (!ok) miss++; return ok; }); } else ED.ids = ids;
    drawEditor(); toast(miss ? `Mazzo caricato: ${miss} carte mancano dalla tua collezione.` : 'Mazzo caricato.');
  };
})();

// ---------------- codice del salvataggio (testo da copiare) ----------------
async function packSave() {
  const json = JSON.stringify({ game: 'arena-degli-spiriti', v: GAME_VERSION, save });
  if (window.CompressionStream) {
    const s = new Blob([json]).stream().pipeThrough(new CompressionStream('deflate')), buf = new Uint8Array(await new Response(s).arrayBuffer());
    let bin = ''; for (let i = 0; i < buf.length; i += 8192) bin += String.fromCharCode(...buf.subarray(i, i + 8192));
    return 'ADZ1:' + btoa(bin);
  }
  return 'ADJ1:' + btoa(unescape(encodeURIComponent(json)));
}
async function unpackSave(t) {
  t = String(t || '').trim();
  try {
    if (t.startsWith('ADZ1:')) { const bin = atob(t.slice(5)), u = Uint8Array.from(bin, c => c.charCodeAt(0)); const s = new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate')); return JSON.parse(await new Response(s).text()); }
    if (t.startsWith('ADJ1:')) return JSON.parse(decodeURIComponent(escape(atob(t.slice(5)))));
  } catch (e) { console.error(e); }
  return null;
}
const _saveMenu = saveMenu;
// v25: dentro Claude (pagina in un riquadro) il download dei file non funziona: si usa solo il codice
const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
$('saveGo') && ($('saveGo').onclick = async () => {
  const r = await modal(`<h2>Salvataggio</h2><p class="mute">Il gioco salva da solo su questo dispositivo. Con il codice puoi tenere una copia dei progressi o spostarli su un altro dispositivo (iPad, versione web).</p>
    <div class="list"><div class="item"><div><b>Copia il codice del salvataggio</b><div class="mute" style="font-size:13px">Un testo lungo con tutti i tuoi progressi: incollalo in una nota per tenerlo al sicuro.</div></div><button class="main" id="svC">Copia</button></div>
    <div class="item"><div><b>Incolla un codice di salvataggio</b><div class="mute" style="font-size:13px">Sostituisce i progressi attuali.</div></div><button id="svP">Incolla</button></div>
    ${inFrame ? '' : '<div class="item"><div><b>File</b><div class="mute" style="font-size:13px">Esporta o importa un file di salvataggio.</div></div><button id="svF">Apri</button></div>'}</div>
    <div class="row"><button id="mNo">Chiudi</button></div>`, (box, close) => { if ($('svF')) $('svF').onclick = () => close('f'); $('svC').onclick = () => close('c'); $('svP').onclick = () => close('p'); $('mNo').onclick = () => close(null); });
  if (r === 'f') return _saveMenu();
  if (r === 'c') return codeBox('Codice del salvataggio', await packSave(), 'Copia tutto il testo e incollalo nell\'altro dispositivo da «Salvataggio → Incolla un codice».');
  if (r === 'p') {
    const t = await pasteBox('Incolla un codice di salvataggio', 'I progressi attuali verranno sostituiti.'); if (!t) return;
    const o = await unpackSave(t); if (!o || o.game !== 'arena-degli-spiriti' || !o.save) { toast('Codice non valido.'); return; }
    if (!(await confirmBox('Sostituire i progressi attuali con quelli del codice?', 'Sostituisci'))) return;
    save = mergeSave(o.save); persist(); toast('Salvataggio caricato.'); show('home');
  }
});

applyLook();

// ================= v24.1 · studio del modo di giocare =================
// Registra (solo se attivo) come giochi: attacchi, blocchi, magie, Nexus, evocazioni. Lo usa per: bot che ti contrastano,
// bot «ombra» che giocano come te, regole imparate dalle tue partite vinte, difficoltà adattiva, mazzi avversari che ti contrastano,
// consigli di mazzi e analisi dei tuoi mazzi. Nella storia si attiva solo dopo averla completata una volta.
HOOK.fx = HOOK.fx || [];
const STY_K = ['g', 'atkOpp', 'atk', 'risky', 'blkOpp', 'blk', 'chump', 'magMain', 'magFlash', 'nexus', 'summons', 'sumCost', 'turns', 'spirits', 'lv'];
function sty() {
  const s = save.style = save.style || {};
  for (const b of ['tot', 'win', 'loss']) { s[b] = s[b] || {}; for (const k of STY_K) s[b][k] = s[b][k] || 0; }
  s.recent = s.recent || {}; s.decks = s.decks || {}; s.colors = s.colors || {};
  return s;
}
let STYG = null;
const styOn = () => !!(save.style && save.style.on);
const storyDoneOnce = () => (save.story.done || []).includes(24);
const styModeOk = mode => mode === 'free' || mode === 'tower' || (mode === 'story' && storyDoneOnce());
// caratteristiche (0–1 o medie) di un gruppo di partite
function styFeat(b) {
  const r = (a, c, d = 0) => c ? a / c : d, mag = b.magMain + b.magFlash;
  return { n: b.g, atkRate: r(b.atk, b.atkOpp, .6), risky: r(b.risky, b.atk, .15), blkRate: r(b.blk, b.blkOpp, .5), chump: r(b.chump, b.blk, .2),
    magShare: r(mag, mag + b.summons, .2), flash: r(b.magFlash, mag, .2), nexusPG: r(b.nexus, b.g, .3), avgCost: r(b.sumCost, b.summons, 3.8), spirits: r(b.spirits, b.turns, 2), lv: r(b.lv, b.turns, 1.5) };
}
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
// bot «ombra»: stile ricavato dal tuo modo di giocare
function styImitate(f) {
  return { c: clampN((.65 - f.atkRate) * 4, -2, 2), slack: clampN(Math.round((f.risky - .15) * 8000), -1000, 4000), chump: clampN((f.chump - .25) * 6, -1, 3),
    keep: f.flash > .35 ? 1 : 0, magic: clampN(f.magShare * 6, 0, 2), nexus: clampN(f.nexusPG * 1.5, 0, 2), swarm: f.avgCost < 3.4 ? 1.5 : 0, big: f.avgCost > 4.4 ? 1.5 : 0 };
}
// bot che ti contrasta
function styCounter(f) {
  const a = { c: 0, slack: 0, chump: 0 };
  if (f.atkRate > .7) { a.c += .7; a.chump += 1; }          // attacchi molto: il bot tiene difensori
  if (f.atkRate < .4) { a.c -= .5; a.slack += 800; }         // attacchi poco: il bot spinge
  if (f.blkRate < .35) { a.c -= .5; a.slack += 1500; }       // blocchi poco: il bot attacca di più
  if (f.blkRate > .7) a.slack -= 800;                        // blocchi tanto: il bot attacca solo se è più forte
  if (f.flash > .35) a.slack -= 800;                         // usi molte Flash: il bot non attacca al limite
  return a;
}
// regole imparate: cosa fai di diverso nelle partite che vinci
function styLearned() {
  const s = sty(); if (s.win.g < 5 || s.loss.g < 5) return { add: {}, rules: [] };
  const w = styFeat(s.win), l = styFeat(s.loss), add = {}, rules = [];
  if (w.atkRate - l.atkRate > .08) { add.c = -.5; rules.push('Quando vinci attacchi più spesso: i bot diventano più aggressivi.'); }
  if (l.atkRate - w.atkRate > .08) { add.c = .5; rules.push('Quando vinci attacchi con più pazienza: i bot tengono più difensori.'); }
  if (w.risky - l.risky > .08) { add.slack = 800; rules.push('Vinci quando osi attacchi rischiosi: i bot osano di più.'); }
  if (l.risky - w.risky > .08) { add.slack = -800; rules.push('Vinci quando attacchi solo da più forte: i bot fanno lo stesso.'); }
  if (w.chump - l.chump > .1) { add.chump = .8; rules.push('Vinci quando sacrifichi spiriti per salvare vite: i bot lo fanno anche loro.'); }
  if (w.magShare - l.magShare > .06) { add.magic = .6; rules.push('Vinci quando usi più magie: i bot le giocano più volentieri.'); }
  if (w.nexusPG - l.nexusPG > .4) { add.nexus = .6; rules.push('Vinci quando schieri Nexus: i bot li giocano prima.'); }
  return { add, rules };
}
// difficoltà adattiva: le ultime partite della modalità
const STY_LAD = ['easy', 'casual-70', 'casual-40', 'normal', 'hard', 'expert'];
function styShift(mode) {
  const r = (sty().recent[mode] || []).slice(-8); if (r.length < 4) return 0;
  const w = r.filter(Boolean).length / r.length;
  return w >= .9 ? 2 : w >= .7 ? 1 : w <= .1 ? -2 : w <= .3 ? -1 : 0;
}
function styLevel(level, k) {
  if (!k) return level; let i = STY_LAD.indexOf(level);
  if (i < 0 && String(level).startsWith('casual')) i = +String(level).split('-')[1] >= 55 ? 1 : 2;
  if (i < 0) i = 3;
  return STY_LAD[clampN(i + k, 0, STY_LAD.length - 1)];
}
const colsOfDeck = ids => { const n = {}; for (const id of ids || []) if (CARDS[id]) for (const c of CARDS[id].colors || [CARDS[id].color]) n[c] = (n[c] || 0) + 1; return Object.keys(n).sort((a, b) => n[b] - n[a]); };
// mazzo avversario che ti contrasta: 2 carte (×3) dei suoi colori scelte contro il tuo mazzo e il tuo stile
function styCounterDeck(foe, mine, f) {
  const fc = colsOfDeck(foe).slice(0, 2), mc = colsOfDeck(mine).slice(0, 2); if (!fc.length || !mc.length) return { ids: foe, add: [] };
  const fxs = d => [...(d.effects || []), ...(d.brave ? d.brave.effects || [] : [])], kws = d => [...(d.kw || []), ...(d.brave ? d.brave.kw || [] : [])];
  const score = d => (fxs(d).some(e => e.if && mc.includes(e.if.foe)) ? 3 : 0) + (kws(d).some(k => k.k === 'armor' && k.colors.some(c => mc.includes(c))) ? 2 : 0)
    + (f.nexusPG >= .5 && fxs(d).some(e => e.actions.some(a => /Nexus$/.test(a.do))) ? 2 : 0) + (f.magShare > .25 && fxs(d).some(e => e.trigger === 'foeMagic') ? 1.5 : 0)
    + (f.atkRate > .7 && fxs(d).some(e => e.trigger === 'foeAttack' || e.trigger === 'block') ? 1 : 0) + (f.avgCost < 3.4 && fxs(d).some(e => e.actions.some(a => a.do === 'destroyAll')) ? 1.5 : 0);
  const cand = Object.keys(CARDS).filter(id => { const d = CARDS[id]; return !['K', 'Z'].includes(d.rarity) && (d.colors || [d.color]).every(c => fc.includes(c)) && !foe.includes(id) && score(d) >= 1.5; })
    .sort((a, b) => score(CARDS[b]) - score(CARDS[a]) || (CARD_RATING[b] || .5) - (CARD_RATING[a] || .5)).slice(0, 2);
  if (!cand.length) return { ids: foe, add: [] };
  const out = [...new Set(foe)].filter(id => !['K', 'X', 'Z'].includes(CARDS[id].rarity)).sort((a, b) => (CARD_RATING[a] || .5) - (CARD_RATING[b] || .5)).slice(0, cand.length);
  let ids = foe.filter(id => !out.includes(id)); const free = 40 - ids.length;
  for (let i = 0; i < free; i++) ids.push(cand[i % cand.length]);
  return { ids, add: cand };
}
// inizio partita: contrasto, regole imparate, difficoltà adattiva, mazzo avversario
HOOK.start.push(cfg => {
  STYG = null;
  if (!styOn() || cfg.puzzle || cfg.tutorial || cfg.mode === 'draft') return;
  STYG = Object.fromEntries(STY_K.map(k => [k, 0])); STYG.g = 1;
  if (cfg.shadow || !styModeOk(cfg.mode)) return;
  const s = sty(), f = styFeat(s.tot), notes = [];
  if (s.tot.g < 3) return;
  const add = styCounter(f), L = styLearned();
  for (const k in L.add) add[k] = (add[k] || 0) + L.add[k];
  const k = styShift(cfg.mode), level = styLevel(cfg.level, k);
  if (k) notes.push(k > 0 ? 'avversario più forte (vinci spesso)' : 'avversario più morbido (perdi spesso)');
  const cd = styCounterDeck(cfg.foe, cfg.mine, f);
  if (cd.add.length) notes.push('nel suo mazzo: ' + cd.add.map(id => '«' + CARDS[id].name + '»').join(', '));
  setTimeout(() => toast('Il bot ha studiato il tuo stile' + (notes.length ? ': ' + notes.join('; ') : '') + '.'), 600);
  return { ...cfg, level, foe: cd.ids, aiMods: { add } };
});
// registrazione delle mosse
HOOK.fx.push(e => {
  if (!STYG || !G) return;
  if (e.k === 'attack' && e.pid === HUMAN) { const a = G.P(HUMAN).field.find(c => c.uid === e.uid); STYG.atk++;
    if (a && G.spirits(1 - HUMAN).some(c => !c.exhausted && G.level(c) > 0 && G.bp(c) >= G.bp(a))) STYG.risky++; }
  if (e.k === 'block' && e.pid === HUMAN) { const b = G.P(HUMAN).field.find(c => c.uid === e.uid), a = G.P(1 - HUMAN).field.find(c => c.uid === e.vs); STYG.blk++; if (a && b && G.bp(b) < G.bp(a)) STYG.chump++; }
  if (e.k === 'magic' && e.pid === HUMAN) { if (G.active !== HUMAN || G.flashWindow === HUMAN) STYG.magFlash++; else STYG.magMain++; }
  if (e.k === 'enter' && e.pid === HUMAN) { const c = G.P(HUMAN).field.find(x => x.uid === e.uid); if (c) { if (c.def.type === 'nexus') STYG.nexus++; else { STYG.summons++; STYG.sumCost += c.def.cost; } } }
});
{ const at = Human.attack, ch = Human.choose;
  Human.attack = g => { if (STYG && g === G) { const sp = g.spirits(HUMAN); STYG.atkOpp += sp.filter(c => g.canAttack(HUMAN, c)).length; STYG.turns++; STYG.spirits += sp.length; STYG.lv += sp.length ? sp.reduce((s, c) => s + g.level(c), 0) / sp.length : 0; } return at(g); };
  Human.choose = (g, pid, prompt, options, optional, ctx = {}) => { if (STYG && ctx.attacker && optional) STYG.blkOpp++; return ch(g, pid, prompt, options, optional, ctx); };
}
HOOK.game.push((win, cfg, played) => {
  if (!STYG || !styOn()) return; const s = sty(), G0 = STYG; STYG = null;
  if (!G0.atkOpp && !G0.blkOpp && !G0.summons) return;
  for (const b of ['tot', win ? 'win' : 'loss']) for (const k of STY_K) s[b][k] += G0[k];
  (s.recent[cfg.mode] = s.recent[cfg.mode] || []).push(win ? 1 : 0); s.recent[cfg.mode] = s.recent[cfg.mode].slice(-10);
  for (const c of colsOfDeck(cfg.mine).slice(0, 2)) { const x = s.colors[c] = s.colors[c] || [0, 0]; x[0]++; if (win) x[1]++; }
  if (cfg.mine && !cfg.shadow) { const key = deckKey(cfg.mine), d = s.decks[key] = s.decks[key] || { name: cfg.deckName || 'Mazzo', ids: [...cfg.mine].sort(), g: 0, w: 0, cards: {} };
    d.g++; if (win) d.w++; if (cfg.deckName) d.name = cfg.deckName;
    for (const id of new Set(cfg.mine)) { const x = d.cards[id] = d.cards[id] || [0, 0]; if ((played || []).includes(id)) { x[0]++; if (win) x[1]++; } }
    const keys = Object.keys(s.decks); if (keys.length > 12) { keys.sort((a, b) => s.decks[a].g - s.decks[b].g); delete s.decks[keys[0]]; } }
  persist();
});
// combo adatte al tuo stile
function styComboFit(k, f) {
  const like = { atkKill: f.atkRate, pressure: f.atkRate + f.risky, swarm: 1 - f.avgCost / 6, blockRefresh: f.blkRate, heal: f.blkRate * .8, armor: f.blkRate * .8, bounce: f.blkRate * .6,
    magic: f.magShare * 2.5, flash: f.flash * 2, draw: f.magShare * 2, ramp: f.avgCost / 6 + f.lv / 4, big: f.avgCost / 5, coreRemove: .5, revive: .5, exhaust: f.atkRate * .7, weaken: f.blkRate * .7, mill: .4, reaction: f.flash * 1.5 };
  return (like[k.a] ?? .5) + (like[k.b] ?? .5);
}
function styDesc(f) {
  const t = [];
  t.push(f.atkRate > .7 ? 'Attacchi quasi sempre' : f.atkRate < .4 ? 'Attacchi con prudenza' : 'Attacchi con equilibrio');
  if (f.risky > .3) t.push('osi spesso attacchi contro spiriti più forti');
  t.push(f.blkRate > .7 ? 'blocchi quasi tutto' : f.blkRate < .35 ? 'blocchi poco e risparmi gli spiriti' : 'blocchi quando conviene');
  if (f.chump > .35) t.push('sacrifichi spiriti per salvare vite');
  if (f.magShare > .3) t.push(f.flash > .4 ? 'giochi molte magie, spesso Flash' : 'giochi molte magie');
  if (f.nexusPG >= .8) t.push('usi molto i Nexus');
  t.push(f.avgCost < 3.4 ? 'preferisci spiriti economici' : f.avgCost > 4.4 ? 'preferisci spiriti grandi' : 'usi spiriti di costo medio');
  return t.join(', ') + '.';
}
// sezione «Il tuo stile» nel Profilo
{
  const base = EXTRA_SCREENS.prof;
  EXTRA_SCREENS.prof = function () {
    base(); const s = sty(), f = styFeat(s.tot), box = document.createElement('div'); box.className = 'item col styl';
    const bar = (lab, v, tip) => `<div class="stb" title="${esc(tip)}"><span>${lab}</span><i><u style="width:${Math.round(clampN(v, 0, 1) * 100)}%"></u></i><b>${Math.round(clampN(v, 0, 1) * 100)}%</b></div>`;
    let html = `<h3>Il tuo stile</h3><label class="row" style="gap:8px;font-size:14.5px"><input type="checkbox" id="styOn" ${s.on ? 'checked' : ''} style="min-height:auto"> Studia il mio modo di giocare</label>
      <p class="mute" style="font-size:12.5px;margin:4px 0 8px">Quando è attivo registra le tue mosse e le usa nella Sfida libera, nella Torre e nella storia (solo dopo averla completata una volta): i bot ti contrastano e imparano dalle tue partite vinte, la difficoltà si adatta, gli avversari aggiungono al mazzo carte contro i tuoi colori. Tutto resta su questo dispositivo.</p>`;
    if (s.tot.g < 3) html += `<p class="mute">${s.on ? `Gioca ancora ${3 - s.tot.g} partit${3 - s.tot.g === 1 ? 'a' : 'e'} per vedere il tuo profilo.` : 'Attivalo e gioca qualche partita per vedere il tuo profilo.'}</p>`;
    else {
      const L = styLearned(), wr = s.tot.g ? Math.round(100 * s.win.g / s.tot.g) : 0;
      const fit = COMBOS.map(k => [k, styComboFit(k, f) + (s.colors[k.colors[0]] ? s.colors[k.colors[0]][1] / Math.max(1, s.colors[k.colors[0]][0]) * .3 : 0)]).sort((a, b) => b[1] - a[1]).slice(0, 3);
      const cols = Object.entries(s.colors).sort((a, b) => b[1][0] - a[1][0]).map(([c, [g, w]]) => `<span class="pill" style="--c:${COLORS[c].hex}"><i class="sw" style="background:${COLORS[c].hex}"></i>${COLORS[c].it} ${Math.round(100 * w / g)}% (${g})</span>`).join(' ');
      html += `<p style="margin:4px 0 8px">${s.tot.g} partite studiate · ${wr}% vinte. ${esc(styDesc(f))}</p>
        <div class="stgrid">${bar('Attacchi', f.atkRate, 'Spiriti che mandi all\'attacco tra quelli che potrebbero')}${bar('Attacchi rischiosi', f.risky, 'Attacchi quando l\'avversario ha un difensore pronto almeno forte come il tuo spirito')}${bar('Blocchi', f.blkRate, 'Attacchi che blocchi tra quelli che potresti bloccare')}${bar('Sacrifici', f.chump, 'Blocchi con uno spirito più debole dell\'attaccante')}${bar('Magie', f.magShare * 2, 'Quanto delle tue giocate sono magie')}${bar('Magie Flash', f.flash, 'Magie usate nel turno avversario o in battaglia')}</div>
        <div class="row" style="margin:8px 0;flex-wrap:wrap;gap:6px">${cols}</div>
        ${L.rules.length ? `<b style="font-size:14px">Regole imparate per i bot</b><ul class="stul">${L.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : `<p class="mute" style="font-size:13px">Regole per i bot: servono almeno 5 vittorie e 5 sconfitte studiate.</p>`}
        <b style="font-size:14px">Combo adatte a te</b><ul class="stul">${fit.map(([k]) => `<li><b>${esc(k.name)}</b> <span class="mute">${esc(TAGS[k.a].it)} + ${esc(TAGS[k.b].it)}</span></li>`).join('')}</ul>
        <div class="row" style="gap:8px;flex-wrap:wrap"><button id="styCombo">Vedi i mazzi combo</button><button class="main" id="styShadow" ${Object.keys(s.decks).length ? '' : 'disabled'}>Sfida la tua ombra</button><button id="styReset">Azzera lo studio</button></div>`;
      // analisi dei mazzi più usati
      const decks = Object.entries(s.decks).filter(([, d]) => d.g >= 2).sort((a, b) => b[1].g - a[1].g).slice(0, 3);
      if (decks.length) html += `<b style="font-size:14px;margin-top:10px;display:block">I tuoi mazzi</b>` + decks.map(([key, d]) => {
        const rows = Object.entries(d.cards).filter(([id, x]) => CARDS[id] && x[0] >= 2).map(([id, x]) => [id, x[1] / x[0], x[0]]);
        const good = [...rows].sort((a, b) => b[1] - a[1]).slice(0, 3), bad = [...rows].filter(r => r[1] < d.w / d.g).sort((a, b) => a[1] - b[1]).slice(0, 3);
        const never = [...new Set(d.ids)].filter(id => CARDS[id] && !(d.cards[id] && d.cards[id][0])).slice(0, 3);
        const sug = typeof comboSuggest === 'function' ? comboSuggest(d.ids, id => (save.story.coll[id] || 0) || 3, 3) : [];
        const nm = id => `<span class="cnm" data-cid="${id}">${esc(CARDS[id].name)}</span>`;
        return `<div class="stdeck"><div><b>${esc(d.name)}</b> <span class="mute">${d.g} partite · ${Math.round(100 * d.w / d.g)}% vinte</span></div>
          ${good.length ? `<div>Rendono di più: ${good.map(([id, w]) => `${nm(id)} <span class="mute">${Math.round(w * 100)}%</span>`).join(', ')}</div>` : ''}
          ${bad.length ? `<div>Rendono meno: ${bad.map(([id, w]) => `${nm(id)} <span class="mute">${Math.round(w * 100)}%</span>`).join(', ')}</div>` : ''}
          ${never.length ? `<div>Mai giocate: ${never.map(nm).join(', ')}</div>` : ''}
          ${sug.length ? `<div>Da provare al loro posto: ${sug.map(x => `${nm(x.id)} <span class="mute">(${esc(x.why)})</span>`).join(', ')}</div>` : ''}</div>`;
      }).join('');
    }
    box.innerHTML = html;
    const first = $('profBody').firstElementChild; if (first) first.after(box); else $('profBody').appendChild(box);
    $('styOn').onchange = () => { sty().on = $('styOn').checked; persist(); toast($('styOn').checked ? 'Studio del tuo stile attivo.' : 'Studio del tuo stile spento.'); EXTRA_SCREENS.prof(); };
    const rs = $('styReset'); if (rs) rs.onclick = async () => { if (await confirmBox('Azzerare tutto quello che il gioco ha imparato sul tuo stile?', 'Azzera')) { const on = sty().on; save.style = { on }; persist(); EXTRA_SCREENS.prof(); } };
    const cb = $('styCombo'); if (cb) cb.onclick = () => { deckView = 'combo'; show('decks', { tab: save.story.started ? 'story' : 'free' }); };
    const sh = $('styShadow'); if (sh) sh.onclick = () => styShadow();
    box.onclick = e => { const n = e.target.closest('[data-cid]'); if (n) zoom(CARDS[n.dataset.cid]); };
  };
}
// partita contro la tua ombra: il tuo mazzo più giocato, guidato da un bot che gioca come te
function styShadow() {
  const s = sty(), fav = Object.values(s.decks).sort((a, b) => b.g - a.g)[0]; if (!fav) return;
  const st = save.story, mineD = st.started && st.decks[st.active] && !validate(st.decks[st.active].ids, 'story').length ? st.decks[st.active] : (save.free.decks || []).find(d => !validate(d.ids, 'free').length) || fav;
  startGame({ mine: mineD.ids, foe: [...fav.ids], foeName: 'La tua ombra', level: 'normal', mode: 'free', shadow: true, deckName: mineD.name, aiMods: { set: styImitate(styFeat(s.tot)), name: 'Il tuo stile' } }).then(() => show('prof'));
}

if (save.artStyle) setArtStyle(save.artStyle);

// ===================== v25 · cronologia, glossario, effetti, aspetto =====================
// ---------------- cronologia della partita ----------------
let LAST_LOG = null;
function showLog(L) {
  if (!L || !L.lines) return Promise.resolve();
  const turns = []; let cur = { h: 'Prima del turno 1', lines: [] }; turns.push(cur);
  for (const l of L.lines) { if (l.s.startsWith('—')) { cur = { h: l.s.replace(/—/g, '').trim(), lines: [] }; turns.push(cur); } else cur.lines.push(l.s); }
  const foe = L.foe || 'Avversario', mine = s => /^Tu\b|Evochi|^Hai |\bTu /.test(s);
  const kind = s => /attacca|blocca|vit[ae]|distrutt|Barriera/i.test(s) ? 'bat' : mine(s) ? 'me' : s.includes(foe) ? 'foe' : 'oth';
  const body = turns.filter(t => t.lines.length).map((t, i, a) => `<details class="lgturn" ${i >= a.length - 2 ? 'open' : ''}><summary>${esc(t.h)} <span class="mute">· ${t.lines.length} ${t.lines.length === 1 ? "azione" : "azioni"}</span></summary>${t.lines.map(x => `<div class="lgl k-${kind(x)}">${esc(x)}</div>`).join('')}</details>`).join('');
  return modal(`<h2>Cronologia: ${L.win ? 'vittoria' : 'sconfitta'} contro ${esc(foe)}</h2>
    <p class="mute" style="font-size:13.5px">${L.turns} turni · vite finali: tu ${L.me}, ${esc(foe)} ${L.foeLife}</p>
    <div class="row lgf"><button class="main" data-lf="all">Tutto</button><button data-lf="bat">Battaglie</button><button data-lf="me">Le tue azioni</button><button data-lf="foe">Avversario</button></div>
    <div class="lgbox" id="lgBox">${body}</div><div class="row"><button class="main" id="mNo">Chiudi</button></div>`, (box, close) => {
    $('mNo').onclick = () => close();
    box.querySelectorAll('[data-lf]').forEach(b => b.onclick = () => {
      box.querySelectorAll('[data-lf]').forEach(x => x.classList.toggle('main', x === b)); const f = b.dataset.lf;
      box.querySelectorAll('.lgl').forEach(el => el.style.display = f === 'all' || el.classList.contains('k-' + f) ? '' : 'none');
      if (f !== 'all') box.querySelectorAll('.lgturn').forEach(d => d.open = true);
    });
  });
}

// ---------------- missioni del giorno: conteggi in partita ----------------
HOOK.fx = HOOK.fx || []; HOOK.fx.push(mgFx);
// ---------------- glossario completo ----------------
const GLOSS_MORE = {
  'Spirito': 'Carta che resta in campo: con i core sopra ha un livello e dei BP, può attaccare e bloccare.',
  'Magia': "Carta che si usa una volta e poi va nel Cimitero. Alcune si usano anche durante una battaglia (Flash).",
  'Nexus': 'Luogo che resta in campo: dà simboli, riduzioni e bonus. Alcune carte lo distruggono, lo rimandano in mano o lo sigillano.',
  'Core': 'Le gemme che servono a pagare le carte e ad alzare il livello degli spiriti.',
  'Riserva': 'Dove stanno i tuoi core liberi: da qui paghi le carte e sposti i core sugli spiriti.',
  'Vite': "Ogni attacco non bloccato toglie una vita (due con il Doppio simbolo o il Doppio colpo). Chi resta senza vite perde.",
  'BP': 'La forza in battaglia: tra attaccante e bloccante vince chi ha più BP, a parità sono distrutti entrambi.',
  'Simboli': 'Le gemme colorate sugli spiriti e sui Nexus in campo: ognuna riduce di 1 il costo delle carte di quel colore.',
  'Sigilla': 'Un Nexus sigillato resta in campo ma per un po’ non dà più simboli, riduzioni né effetti.',
  'Boss': "Nell'Atto III gli avversari hanno regole speciali: Nexus già in campo, core o carte in più a ogni turno, BP extra.",
};
EXTRA_SCREENS.gloss = function renderGloss() {
  const all = Object.entries({ ...GLOSS, ...GLOSS_MORE }).sort((a, b) => a[0].localeCompare(b[0], 'it'));
  $('glossBody').innerHTML = `<div class="row"><input id="glQ" placeholder="Cerca una parola…" style="font-size:16px;padding:8px 10px;min-width:240px"></div>
    <div class="list glist">${all.map(([k, v]) => `<div class="item gl" data-k="${esc((k + ' ' + v).toLowerCase())}"><div><b>${esc(k)}</b><div class="mute" style="font-size:14px">${esc(v)}</div></div></div>`).join('')}</div>`;
  $('glQ').oninput = () => { const q = $('glQ').value.trim().toLowerCase(); document.querySelectorAll('#glossBody .gl').forEach(el => el.style.display = !q || el.dataset.k.includes(q) ? '' : 'none'); };
};
// ---------------- effetti: esplosione alla distruzione, scossa quando si perdono vite, fine partita ----------------
const fxLow = () => save.fxLvl === 1;
function applyFxLvl() { document.body.classList.toggle('fxlow', fxLow()); if ($('fxLvl')) $('fxLvl').value = fxLow() ? '1' : '2'; }
$('fxLvl') && ($('fxLvl').onchange = () => { save.fxLvl = +$('fxLvl').value; persist(); applyFxLvl(); });
function burstAt(r, id) {
  if (fxLow() || !r) return;
  const col = (COLORS[(CARDS[id] || {}).color] || {}).hex || '#ffd34d', d = document.createElement('div'); d.className = 'burstfx';
  d.style.left = (r.left + r.width / 2) + 'px'; d.style.top = (r.top + r.height / 2) + 'px';
  let h = ''; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + Math.random() * .3, dist = 50 + Math.random() * 60; h += `<i style="--x:${(Math.cos(a) * dist).toFixed(0)}px;--y:${(Math.sin(a) * dist).toFixed(0)}px;--c:${col};animation-duration:${ms(650)}ms"></i>`; }
  d.innerHTML = h + `<b style="--c:${col};animation-duration:${ms(500)}ms"></b>`; $('fx').appendChild(d); setTimeout(() => d.remove(), ms(800));
}
function shakeFx(n) {
  if (fxLow()) return; const el = $('game'); if (!el || !el.animate) return;
  const a = Math.min(10, 4 + 2 * (n || 1));
  el.animate([{ transform: 'none' }, { transform: `translate(${-a}px,${a / 2}px)` }, { transform: `translate(${a}px,${-a / 2}px)` }, { transform: `translate(${-a / 2}px,0)` }, { transform: 'none' }], { duration: ms(320) });
}
async function endFx(win) {
  if (fxLow()) return;
  let h = ''; if (win) for (let i = 0; i < 40; i++) h += `<i class="conf" style="left:${(Math.random() * 100).toFixed(1)}%;--c:${['#ffd34d', '#ff6a8a', '#5ab4ff', '#5af0a0', '#c47bff', '#ffffff'][i % 6]};--dl:${(Math.random() * 500).toFixed(0)}ms;--r:${(Math.random() * 720 - 360).toFixed(0)}deg;--dx:${(Math.random() * 160 - 80).toFixed(0)}px"></i>`;
  await fxOverlay(win ? 'endov win' : 'endov lose', `${h}<div class="endword">${win ? 'Vittoria!' : 'Sconfitta'}</div>`, win ? 1800 : 1300);
}
// ---------------- aspetto nel negozio ----------------
function lookShopHTML() {
  const p = prof(), cr = save.story.crystals || 0, row = (list, key, label) => `<div class="item col"><h3>${label}</h3><div class="row pkrow">${list.filter(([id]) => id !== 'std').map(([id, name, lv]) => {
    const own = !lookLocked(key, id, lv), price = lookPrice(lv);
    return `<div class="lookc">${key === 'back' ? `<i class="bkprev bk-${id}"></i>` : `<i class="fdprev fd-${id}"></i>`}<span>${esc(name)}</span>${own ? '<small>Sbloccato</small>' : `<button data-blook="${key}:${id}" ${cr >= price ? '' : 'disabled'}>◆ ${price}</button><small>${lv ? `gratis al liv. ${lv}` : 'solo nel negozio'}</small>`}</div>`; }).join('')}</div></div>`;
  return `<p class="mute">Dorsi delle carte e campi di gioco: si sbloccano con il livello del giocatore oppure si comprano qui. Li scegli nel Profilo.</p>${row(BACKS, 'back', 'Dorsi delle carte')}${row(FIELDS, 'field', 'Campi di gioco')}`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-blook]'); if (!b || b.disabled) return;
  const [key, id] = b.dataset.blook.split(':'), it = (key === 'back' ? BACKS : FIELDS).find(x => x[0] === id); if (!it) return;
  const price = lookPrice(it[2]), st = save.story; if ((st.crystals || 0) < price) return;
  st.crystals -= price; const p = prof(); p.owned = p.owned || {}; p.owned[key + ':' + id] = 1; p[key] = id; persist(); applyLook(); toast(`Sbloccato «${it[1]}» e messo in uso`); renderShop('look');
});
applyFxLvl();

// avvio
show('home');
// esposto per i test automatici
window.__arena = { fullCard: (...a) => fullCard(...a), get G() { return G; }, get save() { return save; }, chooseUI: (...a) => chooseUI(...a), revealRare: (...a) => revealRare(...a), CARDS, earn: n => earn(n), grantPacks: (...a) => grantPacks(...a), show: (...a) => show(...a), castNotice: (...a) => castNotice(...a) };
}
