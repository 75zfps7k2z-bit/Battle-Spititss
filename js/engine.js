// ===== Motore regole (stile Battle Spirits / Brave) =====
// quante volte per turno uno spirito può ripristinarsi con i propri effetti
// limiti: carte in mano a fine turno, spiriti in campo (i Nexus hanno un posto a parte, uno solo per giocatore)
const MAX_HAND = 8, MAX_SPIRITS = 5;
let REFRESH_MAX = (typeof globalThis !== 'undefined' && globalThis.REFRESH_MAX_OVERRIDE) || 1;
// regola del danno: 'own' = simboli dello spirito senza il Brave, 'sym' = anche il Brave, 'one' = sempre 1
let DAMAGE_RULE = (typeof globalThis !== 'undefined' && globalThis.DAMAGE_RULE_OVERRIDE) || 'own';
const AI_T = (typeof globalThis !== 'undefined' && globalThis.AI_T) || {};
// simulazioni per ogni scelta d'attacco: quante partite di prova per opzione
const ROLLM = Object.assign({ hard: 0, expert: 12 }, (typeof globalThis !== 'undefined' && globalThis.AI_ROLLM) || {});
const ROLL = Object.assign({ hard: 13, expert: 24 }, (typeof globalThis !== 'undefined' && globalThis.AI_ROLL) || {});
const START_BONUS = (typeof globalThis !== 'undefined' && globalThis.START_BONUS_OVERRIDE) || { first: { card: 1 }, second: {} }; // senza compenso chi inizia vinceva solo il 42%
let AI_CAUTION = (typeof globalThis !== 'undefined' && globalThis.AI_CAUTION_OVERRIDE != null) ? globalThis.AI_CAUTION_OVERRIDE : 5;
let AI_CHUMP = (typeof globalThis !== 'undefined' && globalThis.AI_CHUMP_OVERRIDE != null) ? globalThis.AI_CHUMP_OVERRIDE : 5;
let DAMAGE_CAP = (typeof globalThis !== 'undefined' && globalThis.DAMAGE_CAP_OVERRIDE) || 2;
const COLORS = {
  red:    { it: 'Rosso',  hex: '#e2452f' },
  purple: { it: 'Viola',  hex: '#8a4fd8' },
  green:  { it: 'Verde',  hex: '#3aa655' },
  white:  { it: 'Bianco', hex: '#cfd8e3' },
  yellow: { it: 'Giallo', hex: '#e8b828' },
  blue:   { it: 'Blu',    hex: '#2f7fe0' },
};
const TYPE_IT = { spirit: 'Spirito', nexus: 'Nexus', magic: 'Magia', brave: 'Brave' };
const TRIGGER_IT = {
  summon: 'Quando evocato', attack: 'Quando attacca', block: 'Quando blocca',
  main: 'Principale', flash: 'Flash', turnStart: 'Inizio del tuo turno', destroyed: 'Quando distrutto',
  allyAttack: 'Quando un tuo spirito attacca', allyBlock: 'Quando un tuo spirito blocca', lifeLost: 'Quando perdi vite',
  allyDestroyed: 'Quando un tuo spirito viene distrutto',
  foeSummon: "Quando l'avversario evoca uno spirito", foeMagic: "Quando l'avversario usa una magia", foeAttack: 'Quando uno spirito nemico attacca',
};
// v23.9: condizioni degli effetti (e.if): colore dell'avversario, tuoi alleati di un colore, numero di spiriti, vite, carte in mano
function condText(c) {
  if (!c) return '';
  const t = [];
  const F = { red: 'rossa', purple: 'viola', green: 'verde', white: 'bianca', yellow: 'gialla', blue: 'blu' }, M = { red: 'rosso', purple: 'viola', green: 'verde', white: 'bianco', yellow: 'giallo', blue: 'blu' };
  if (c.foe) t.push(`se l'avversario ha in campo una carta ${F[c.foe]}`);
  if (c.ally) t.push(`se hai un altro spirito ${M[c.ally]}`);
  if (c.my) t.push(`se hai ${c.my} o più spiriti`);
  if (c.life) t.push(`se hai ${c.life} vite o meno`);
  if (c.hand != null) t.push(c.hand === 0 ? 'se non hai carte in mano' : `se hai ${c.hand} cart${c.hand === 1 ? 'a' : 'e'} o meno in mano`);
  if (c.foeNexus) t.push("se l'avversario ha un Nexus");
  return t.length ? `[${t.join(' e ').replace(/^se /, 'Se ')}] ` : '';
}
// filtro sugli spiriti per gli effetti dei Nexus: { family, color, minCost, maxCost }
function whoText(w, trig) {
  if (!w) return TRIGGER_IT[trig];
  const parts = ['un tuo spirito'];
  if (w.color) parts.push(COLORS[w.color].it);
  if (w.family) parts.push(w.family);
  let t = parts.join(' ');
  if (w.minCost) t += ` di costo ≥ ${w.minCost}`;
  if (w.maxCost) t += ` di costo ≤ ${w.maxCost}`;
  const verb = { allyAttack: 'attacca', allyBlock: 'blocca', allyDestroyed: 'viene distrutto' }[trig];
  return `Quando ${t} ${verb}`;
}
function discountText(x) {
  const what = x.type === 'magic' ? 'Le tue magie' : x.type === 'brave' ? 'I tuoi Brave' : x.type === 'nexus' ? 'I tuoi Nexus' :
    `I tuoi spiriti${x.color ? ' ' + COLOR_PL[x.color] : ''}${x.family ? ' ' + x.family : ''}${x.minCost ? ` di costo ≥ ${x.minCost}` : ''}`;
  return `${x.level ? `[LV${x.level}] ` : ''}[Riduzione] ${what}: −${x.n} al costo.`;
}
const RARITY_IT = { C: 'Comune', R: 'Rara', X: 'X-Rara', K: 'Chiave', Z: 'Zodiaco' };
const COLOR_PL = { red: 'Rossi', purple: 'Viola', green: 'Verdi', white: 'Bianchi', yellow: 'Gialli', blue: 'Blu' };
const KW_IT = { clash: 'Scontro', double: 'Doppio colpo' };
const colorsOf = def => def.colors || [def.color];
function kwText(k) {
  const lv = k.level ? `[LV${k.level}] ` : '';
  if (k.k === 'clash') return `${lv}[Scontro] Quando attacca, l'avversario deve bloccarlo se può.`;
  if (k.k === 'double') return `${lv}[Doppio colpo] Se non è bloccato, toglie 1 vita in più.`;
  if (k.k === 'assault') return `${lv}[Assalto] Quando attacca, paga 1 core dalla Riserva: si ripristina (1/turno).`;
  if (k.k === 'swift') return `${lv}[Evocazione Lampo] Puoi evocarlo nella fase Flash, anche durante l'attacco avversario prima di bloccare.`;
  if (k.k === 'armor') return `${lv}[Armatura: ${k.colors.map(c => COLORS[c].it).join('/')}] Immune agli effetti nemici di ${k.colors.length > 1 ? 'questi colori' : 'questo colore'}.`;
  return '';
}

// ----- Generatore di testo in italiano a partire dalla logica -----
function fmtBP(n) { return n.toLocaleString('it-IT'); }
// testi brevi (v22.1): frasi corte con simboli (≤, ◆); le spiegazioni lunghe sono nel glossario della scheda
const TURNO = ' fino a fine turno';
function actionText(a) {
  const bp = n => fmtBP(n);
  switch (a.do) {
    case 'destroy': return a.maxBP != null ? `Distruggi 1 spirito nemico ≤ ${bp(a.maxBP)} BP.` : `Distruggi 1 spirito nemico di costo ≤ ${a.maxCost}.`;
    case 'coreShoot': return `Togli ${a.n}◆ a 1 spirito nemico${a.toMe ? ' e mettili nella tua Riserva' : ''}.`;
    case 'revive': return `Riprendi in mano dal Cimitero 1 spirito di costo ≤ ${a.maxCost}.`;
    case 'raise': return `Evoca gratis dal Cimitero 1 spirito di costo ≤ ${a.maxCost} (con 1◆).`;
    case 'barrier': return a.n > 1 ? `Barriera: i prossimi ${a.n} attacchi non bloccati non ti tolgono vite.` : 'Barriera: il prossimo attacco non bloccato non ti toglie vite.';
    case 'smashNexus': return 'Distruggi il Nexus nemico.';
    case 'bounceNexus': return 'Rimanda in mano il Nexus nemico.';
    case 'sealNexus': return 'Sigilla il Nexus nemico: i suoi effetti non funzionano fino alla fine del prossimo turno avversario.';
    case 'rally': return `Ripristina 1 tuo spirito${a.maxCost ? ` di costo ≤ ${a.maxCost}` : ''}.`;
    case 'discard': return a.n > 1 ? `Poi scarta ${a.n} carte.` : 'Poi scarta 1 carta.';
    case 'seek': return `Guarda le prime ${a.n} carte del mazzo e prendi ${a.what === 'magic' ? '1 magia' : a.what === 'nexus' ? '1 Nexus' : '1 spirito o Brave'}.`;
    case 'destroyAll': return `Distruggi tutti gli spiriti nemici ≤ ${bp(a.maxBP)} BP.`;
    case 'exhaust': return a.n > 1 ? `Esaurisci ${a.n} spiriti nemici.` : 'Esaurisci 1 spirito nemico.';
    case 'bounce': return `Rimanda in mano 1 spirito nemico di costo ≤ ${a.maxCost}.`;
    case 'boost':
      if (a.target === 'ally') return `Quello spirito: +${bp(a.bp)} BP${TURNO}.`;
      if (a.target === 'all') return `Tutti i tuoi spiriti: +${bp(a.bp)} BP${TURNO}.`;
      return a.target === 'self' ? `+${bp(a.bp)} BP${TURNO}.` : `1 tuo spirito: +${bp(a.bp)} BP${TURNO}.`;
    case 'refresh': if (a.target === 'ally') return 'Ripristina quello spirito.'; { const m = a.max || REFRESH_MAX; return `${a._blk ? 'Se sopravvive, s' : 'S'}i ripristina (${m}/turno).`; }
    case 'coreCharge': return `+${a.n}◆ nella tua Riserva.`;
    case 'draw': return a.n > 1 ? `Pesca ${a.n} carte.` : 'Pesca 1 carta.';
    case 'change': return `[Cambio] Scambia 1 tuo spirito in battaglia con uno di costo ≤ ${a.maxCost} dalla mano (gratis, con i suoi core).`;
    case 'grant': return `1 tuo spirito ottiene ${a.kw.map(k => KW_IT[k]).join(' e ')}${TURNO}.`;
    case 'mill': return a.n > 1 ? `Macina ${a.n} carte del mazzo nemico.` : 'Macina 1 carta del mazzo nemico.';
    case 'heal': return a.n > 1 ? `Recupera ${a.n} vite.` : 'Recupera 1 vita.';
    case 'weaken': return a.target === 'all' ? `Tutti gli spiriti nemici: −${bp(a.bp)} BP${TURNO} (a 0 BP sono distrutti).` : `1 spirito nemico: −${bp(a.bp)} BP${TURNO} (a 0 BP è distrutto).`;
    default: return '?';
  }
}
function effectText(e) {
  const lv = e.level ? `[LV${e.level}] ` : '';
  const soul = (e.soul ? '[Soul Core] ' : '') + (e.ifFam ? `[Con un altro ${e.ifFam}] ` : '');
  const per = e.perTurn || /^foe/.test(e.trigger) ? ` (${e.perTurn || 1}/turno)` : '';
  return `${lv}${soul}${condText(e.if)}[${whoText(e.who, e.trigger)}] ` + e.actions.map(a => actionText(e.trigger === 'block' && a.do === 'refresh' ? { ...a, _blk: 1 } : a)).join(' ') + per;
}
function cardTexts(def) {
  const out = (def.kw || []).map(kwText);
  const sym = Object.values(def.symbols || {}).reduce((a, b) => a + b, 0);
  if (sym >= 2 && def.type === 'spirit') out.push(Object.keys(def.symbols).length > 1 ? `[Doppio simbolo] Se non è bloccato toglie 2 vite; un simbolo ${Object.keys(def.symbols).map(c => COLORS[c].it).join(' e uno ')}.` : `[Doppio simbolo] Se non è bloccato toglie 2 vite; riduce di 2 il costo delle carte del suo colore.`);
  if (def.discount) out.push(discountText(def.discount));
  if (def.aura && def.aura.family) out.push(`${def.aura.level ? `[LV${def.aura.level}] ` : ''}[Famiglia: ${def.aura.family}] Gli altri tuoi ${def.aura.family}: +${fmtBP(def.aura.bp)} BP.`);
  else if (def.aura) out.push(`${def.aura.level ? `[LV${def.aura.level}] ` : ''}[Bonus ${COLORS[def.aura.color].it}] I tuoi spiriti ${COLOR_PL[def.aura.color]}: +${fmtBP(def.aura.bp)} BP.`);
  if (def.pack) out.push(`${def.pack.level ? `[LV${def.pack.level}] ` : ''}[Branco: ${def.pack.family}] +${fmtBP(def.pack.bp)} BP per ogni altro tuo ${def.pack.family} (max ${def.pack.max || 3}).`);
  if (def.kin) out.push(`[Richiamo: ${def.kin.family}] Costa ${def.kin.n} in meno se hai un ${def.kin.family} in campo.`);
  out.push(...(def.effects || []).map(effectText));
  if (def.brave) {
    const kws = (def.brave.kw || []).map(k => k.k === 'armor' ? `[Armatura: ${k.colors.map(c => COLORS[c].it).join('/')}]` : `[${KW_IT[k.k]}]`);
    out.push(`[Brave] Unito a 1 tuo spirito di costo ≥ ${def.brave.minCost}: +${fmtBP(def.brave.bp)} BP` +
      (kws.length ? ', ' + kws.join(' e ') : '') +
      (def.brave.effects && def.brave.effects.length ? ' e ' + def.brave.effects.map(effectText).join(' ') : '.'));
  }
  return out;
}

// ----- Partita -----
let UID = 1;
function shuffle(a, rnd) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

class Game {
  constructor(defs, decks, controllers, opts = {}) {
    this.defs = defs; this.ctrl = controllers;
    this.rnd = opts.rnd || Math.random;
    this.onChange = opts.onChange || (() => {});
    this.pause = opts.pause || (async () => {});
    this.fx = opts.fx || (() => {});
    this.pending = [];
    const R = Object.assign({ life: 8, reserve: 4, hand: 4 }, opts.rules || {});
    this.rules = R;
    this.logLines = [];
    this.turn = 0; this.active = 0; this.phase = 'setup'; this.winner = null; this.flashWindow = null;
    // R.me / R.foe: regole diverse per il giocatore 0 e per l'avversario (sfide, Torre)
    const PR = i => Object.assign({ life: R.life, reserve: R.reserve, hand: R.hand }, (i === 0 ? R.me : R.foe) || {});
    this.players = decks.map((ids, i) => ({
      id: i, name: opts.names ? opts.names[i] : `Giocatore ${i + 1}`,
      deck: shuffle(ids.map(id => this.inst(id)), this.rnd),
      hand: [], trash: [], field: [], life: PR(i).life, maxLife: PR(i).life, startHand: PR(i).hand, reserve: PR(i).reserve, coreTrash: 0, soul: 'reserve',
      coreTurn: PR(i).core || 0, drawTurn: PR(i).draw || 0, startNexus: PR(i).nexus || null,
    }));
    // v25: regole dei boss — BP in più per tutti i propri spiriti (rbp), Nexus già in campo, core/carte extra a ogni turno
    this.players.forEach((p, i) => { const b = PR(i).bp || 0; if (b) p.deck.forEach(c => c.rbp = b); });
  }
  inst(id) { const def = this.defs[id]; if (!def) throw new Error('Carta sconosciuta: ' + id); return { uid: UID++, def, cores: 0, exhausted: false, boost: 0, brave: null }; }
  log(s) { this.logLines.push({ t: this.turn, s }); this.onChange(); }
  // copia della partita per le simulazioni dell'IA esperta: le carte nascoste (mano avversaria, ordine dei mazzi) vengono rimescolate
  cloneFor(pid) {
    const g = Object.create(Game.prototype), s = this.snapshot();
    Object.assign(g, { defs: this.defs, rnd: Math.random, onChange: () => {}, pause: async () => {}, fx: () => {}, pending: [], rules: this.rules, logLines: [], turn: this.turn, active: this.active, phase: this.phase, winner: null, flashWindow: null, first: this.first, sim: true });
    g.log = () => {};
    g.restore = Game.prototype.restore; g.players = []; 
    g.players = s.players.map(p => { const q = { ...p, deck: p.deck.map(c => ({ ...c })), hand: p.hand.map(c => ({ ...c })), trash: p.trash.map(c => ({ ...c })), field: p.field.map(c => ({ ...c, brave: c.brave ? { ...c.brave } : null, tempKw: c.tempKw ? [...c.tempKw] : [] })) };
      if (p.soul && p.soul.uid != null) q.soul = q.field.find(c => c.uid === p.soul.uid) || 'reserve'; return q; });
    const op = g.players[1 - pid], n = op.hand.length, pool = shuffle([...op.hand, ...op.deck], Math.random);
    op.hand = pool.slice(0, n); op.deck = pool.slice(n); shuffle(g.players[pid].deck, Math.random);
    g.ctrl = [makeAI('normal'), makeAI('normal')]; g.ctrl.forEach(c => { c.style = { name: '', c: 0, slack: 0, chump: 0, keep: 0, magic: 0, nexus: 0, swarm: 0, big: 0 }; });
    return g;
  }
  // gioca il resto della partita con l'IA normale; risultato: 1 se vince pid, 0 se perde, stima dalle vite se dura troppo
  async rollout(pid, maxTurns = 14) {
    for (let t = 0; t < maxTurns && this.winner == null; t++) await this.runTurn();
    if (this.winner != null) return this.winner === pid ? 1 : 0;
    const a = this.P(pid).life, b = this.P(1 - pid).life; return a + b ? a / (a + b) : .5;
  }
  // istantanea dello stato per il tasto Annulla (solo in fase principale, prima di effetti con scelte o casualità)
  snapshot() {
    const cc = c => ({ ...c, brave: c.brave ? { ...c.brave } : null, tempKw: c.tempKw ? [...c.tempKw] : c.tempKw });
    return { log: this.logLines.length, players: this.players.map(p => ({ ...p, deck: p.deck.map(cc), hand: p.hand.map(cc), trash: p.trash.map(cc), field: p.field.map(cc), soul: p.soul && p.soul.uid != null ? { uid: p.soul.uid } : p.soul })) };
  }
  restore(s) {
    this.players = s.players.map(p => { const q = { ...p, deck: p.deck.map(c => ({ ...c })), hand: p.hand.map(c => ({ ...c })), trash: p.trash.map(c => ({ ...c })), field: p.field.map(c => ({ ...c, brave: c.brave ? { ...c.brave } : null })) };
      if (p.soul && p.soul.uid != null) q.soul = q.field.find(c => c.uid === p.soul.uid) || 'reserve'; return q; });
    this.logLines.length = s.log; this.log('Mossa annullata.'); this.onChange();
  }
  opp(pid) { return 1 - pid; }
  P(pid) { return this.players[pid]; }

  // --- calcoli ---
  level(c) {
    const lv = c.def.levels; if (!lv) return 0;
    if (c.sealUntil != null && c.sealUntil >= this.turn) return 0;
    let l = 0; for (let i = 0; i < lv.length; i++) if (c.cores >= lv[i].core) l = i + 1;
    return l;
  }
  bp(c) {
    const l = this.level(c); if (!l || c.def.levels[l - 1].bp == null) return 0;
    return c.def.levels[l - 1].bp + c.boost + (c.rbp || 0) + (c.brave ? c.brave.def.brave.bp : 0) + this.auraBP(c) + this.packBP(c);
  }
  // Branco: BP in più per ogni altro tuo spirito della stessa famiglia
  packBP(c) {
    const k = c.def.pack; if (!k || this.level(c) < (k.level || 1)) return 0;
    const owner = this.ownerOf(c); if (!owner) return 0;
    const n = owner.field.filter(x => x !== c && x.def.type !== 'nexus' && x.def.family === k.family).length;
    return Math.min(k.max || 3, n) * k.bp;
  }
  condOk(e, pid, src) {
    const c = e.if; if (!c) return true;
    const p = this.P(pid), op = this.P(1 - pid);
    if (c.foe && !op.field.some(x => colorsOf(x.def).includes(c.foe))) return false;
    if (c.ally && !p.field.some(x => x !== src && x.def.type !== 'nexus' && colorsOf(x.def).includes(c.ally))) return false;
    if (c.my && this.spirits(pid).length < c.my) return false;
    if (c.life && p.life > c.life) return false;
    if (c.hand != null && p.hand.length > c.hand) return false;
    if (c.foeNexus && !op.field.some(x => x.def.type === 'nexus')) return false;
    return true;
  }
  // reazioni: le carte in campo di pid rispondono a un'azione dell'avversario (al massimo perTurn volte, di base 1, per turno)
  async react(pid, trig) {
    const p = this.P(pid);
    for (const c of [...p.field]) {
      if (!p.field.includes(c) || this.winner != null) continue;
      const list = [...(c.def.effects || []), ...(c.brave ? c.brave.def.brave.effects || [] : [])];
      if (!list.some(e => e.trigger === trig)) continue;
      const lv = this.level(c);
      for (const e of list) {
        if (e.trigger !== trig || lv < (e.level || 1) || (e.soul && p.soul !== c) || !this.condOk(e, pid, c)) continue;
        c.reactUsed = c.reactUsed && c.reactUsed.t === this.turn ? c.reactUsed : { t: this.turn, n: {} };
        const k = trig + list.indexOf(e); if ((c.reactUsed.n[k] || 0) >= (e.perTurn || 1)) continue; c.reactUsed.n[k] = (c.reactUsed.n[k] || 0) + 1;
        this.log(`Reazione di «${c.def.name}».`);
        await this.resolve(e, c, pid); if (this.winner != null) return;
      }
    }
  }
  famCount(pid, family, except) { return this.P(pid).field.filter(x => x !== except && x.def.type !== 'nexus' && x.def.family === family).length; }
  auraBP(c) {
    const owner = this.ownerOf(c); if (!owner) return 0;
    const cols = colorsOf(c.def); let b = 0;
    for (const x of owner.field) { const a = x.def.aura; if (a && (a.family ? x !== c && c.def.family === a.family : cols.includes(a.color)) && this.level(x) >= (a.level || 1)) b += a.bp; }
    return b;
  }
  kwList(c) {
    const l = this.level(c);
    const seen = new Set();
    return [...(c.def.kw || []), ...(c.brave ? c.brave.def.brave.kw || [] : []), ...(c.tempKw || [])].filter(k => l >= (k.level || 1))
      .filter(k => { const key = k.k + (k.colors || []).join(); if (seen.has(key)) return false; seen.add(key); return true; });
  }
  hasKw(c, k) { return this.kwList(c).some(x => x.k === k); }
  // l'Armatura protegge dagli effetti avversari dei colori indicati
  targetable(list, src) {
    const sc = colorsOf(src.def);
    return list.filter(t => !this.kwList(t).some(k => k.k === 'armor' && k.colors.some(c => sc.includes(c))));
  }
  // vite tolte da un attacco non bloccato: simboli dello spirito (il Brave unito non ne aggiunge), +1 con Doppio colpo, al massimo DAMAGE_CAP
  damageOf(c) {
    let base = 0; for (const k in (c.def.symbols || {})) base += c.def.symbols[k];
    if (DAMAGE_RULE === 'sym') base = this.symbolCount(c);
    if (DAMAGE_RULE === 'one') base = 1;
    return Math.min(DAMAGE_CAP, Math.max(1, base) + (this.hasKw(c, 'double') ? 1 : 0));
  }
  spirits(pid) { return this.P(pid).field.filter(c => c.def.type !== 'nexus'); }
  symbols(pid) {
    const s = {};
    for (const c of this.P(pid).field) {
      const all = [c.def.symbols || {}, c.brave ? (c.brave.def.symbols || {}) : {}];
      for (const sy of all) for (const k in sy) s[k] = (s[k] || 0) + sy[k];
      for (const d of [c.def, c.brave && c.brave.def]) if (d && d.hybridGem) { const k = d.hybridGem.find(k => !(d.symbols || {})[k]); if (k) s[k] = (s[k] || 0) + 1; }
    }
    return s;
  }
  symbolCount(c) {
    let n = 0; for (const k in (c.def.symbols || {})) n += c.def.symbols[k];
    if (c.brave) for (const k in (c.brave.def.symbols || {})) n += c.brave.def.symbols[k];
    return Math.max(n, 1);
  }
  costFor(pid, def) {
    const sy = this.symbols(pid); let red = 0;
    for (const k in (def.reduction || {})) red += Math.min(def.reduction[k], sy[k] || 0);
    const kin = def.kin && this.famCount(pid, def.kin.family) > 0 ? def.kin.n : 0;
    return Math.max(0, def.cost - red - this.discountFor(pid, def) - kin);
  }
  // riduzioni dei Nexus in campo (non si sommano due Nexus uguali)
  discountFor(pid, def) {
    let d = 0; const seen = new Set();
    for (const x of this.P(pid).field) {
      const z = x.def.discount; if (!z || seen.has(x.def.id) || this.level(x) < (z.level || 1)) continue;
      if (this.fitsDiscount(z, def)) { d += z.n; seen.add(x.def.id); }
    }
    return d;
  }
  fitsDiscount(z, def) {
    if (z.type === 'magic' || z.type === 'brave' || z.type === 'nexus') return def.type === z.type;
    if (def.type !== 'spirit') return false;
    return (!z.color || colorsOf(def).includes(z.color)) && (!z.family || def.family === z.family) && (!z.minCost || def.cost >= z.minCost);
  }
  // effetti dei Nexus che reagiscono a un tuo spirito (attacca, blocca, viene distrutto) o alla perdita di vite
  fitsWho(w, c) { return !w || (c && (!w.color || colorsOf(c.def).includes(w.color)) && (!w.family || c.def.family === w.family) && (!w.minCost || c.def.cost >= w.minCost) && (!w.maxCost || c.def.cost <= w.maxCost)); }
  async nexusTrig(pid, trig, ally) {
    const p = this.P(pid);
    for (const nx of [...p.field]) {
      if (nx.def.type !== 'nexus' || !p.field.includes(nx)) continue;
      const lv = this.level(nx);
      for (const e of nx.def.effects || []) {
        if (e.trigger !== trig || lv < (e.level || 1) || !this.fitsWho(e.who, ally) || !this.condOk(e, pid, nx)) continue;
        if (e.perTurn) { nx.used = nx.used && nx.used.t === this.turn ? nx.used : { t: this.turn, n: {} }; const k = nx.def.effects.indexOf(e); if ((nx.used.n[k] || 0) >= e.perTurn) continue; nx.used.n[k] = (nx.used.n[k] || 0) + 1; }
        this.log(`Si attiva il Nexus «${nx.def.name}».`);
        const prev = this.ally; this.ally = ally;
        try { await this.resolve(e, nx, pid); } finally { this.ally = prev; }
        if (this.winner != null) return;
      }
    }
  }
  // --- Soul Core: è contato dentro reserve / coreTrash / cores della carta dove si trova ---
  hasSoul(pid, c) { return this.P(pid).soul === c; }
  normalOn(p, c) { return c.cores - (p.soul === c ? 1 : 0); }
  pay(p, n) {
    const normal = p.reserve - (p.soul === 'reserve' ? 1 : 0);
    if (n > normal && p.soul === 'reserve') p.soul = 'trash';
    if (n) this.fx({ k: 'cores', pid: p.id, from: 'reserve', to: 'ctrash', n });
    p.reserve -= n; p.coreTrash += n;
  }
  takeFrom(p, c, n) { // toglie n core da una carta (prima quelli normali), li mette in Riserva
    n = Math.min(n, c.cores);
    if (n) this.fx({ k: 'cores', pid: p.id, from: c.uid, to: 'reserve', n });
    const soulLeaves = n > this.normalOn(p, c);
    c.cores -= n; p.reserve += n; if (soulLeaves) p.soul = 'reserve';
    return n;
  }
  ownerOf(c) { return this.players.find(p => p.field.includes(c)); }
  // core minimi da mettere sulla carta appena giocata
  minCores(def) { return (def.type === 'spirit' || def.type === 'brave') ? def.levels[0].core : 0; }
  isChange(def) { return def.type === 'magic' && (def.effects || []).some(e => e.actions.some(a => a.do === 'change')); }
  changeOptions(pid, def) {
    const b = this.battle, p = this.P(pid); if (!b) return [];
    if (![b.attacker, b.blocker].some(x => x && p.field.includes(x))) return [];
    const max = def.effects.flatMap(e => e.actions).find(a => a.do === 'change').maxCost;
    return p.hand.filter(h => h.def.type === 'spirit' && h.def.cost <= max);
  }
  isFlash(def) { return def.type === 'magic' && (def.effects || []).some(e => e.trigger === 'flash'); }
  isSwift(def) { return def.type === 'spirit' && !def.brave && (def.kw || []).some(k => k.k === 'swift'); }
  canPlay(pid, card, mode = 'summon') {
    if (this.winner != null) return false;
    const p = this.P(pid), cost = this.costFor(pid, card.def);
    if (this.flashWindow === pid) {
      if (this.isSwift(card.def)) return this.spirits(pid).length < MAX_SPIRITS && p.reserve >= cost + this.minCores(card.def);
      return this.isFlash(card.def) && p.reserve >= cost && (!this.isChange(card.def) || this.changeOptions(pid, card.def).length > 0);
    }
    if (this.phase !== 'main' || this.active !== pid || this.flashWindow != null) return false;
    if (this.isChange(card.def)) return false;
    if (card.def.type === 'brave' && mode === 'brave') return p.reserve >= cost && this.braveTargets(pid, card).length > 0;
    if ((card.def.type === 'spirit' || card.def.type === 'brave') && this.spirits(pid).length >= MAX_SPIRITS) return false;
    return p.reserve >= cost + this.minCores(card.def);
  }
  braveTargets(pid, card) {
    return this.spirits(pid).filter(c => c.def.type === 'spirit' && !c.brave && c.def.cost >= card.def.brave.minCost);
  }

  // --- azioni del giocatore ---
  async play(pid, card, mode = 'summon') {
    if (!this.canPlay(pid, card, mode)) return false;
    const p = this.P(pid), cost = this.costFor(pid, card.def);
    p.hand.splice(p.hand.indexOf(card), 1);
    this.pay(p, cost);
    const d = card.def;
    if (d.type === 'magic') {
      const flash = this.flashWindow === pid || !(d.effects || []).some(e => e.trigger === 'main');
      this.log(`${p.name} usa la magia «${d.name}»${flash ? ' (Flash)' : ''}.`);
      p.trash.push(card);
      this.fx({ k: 'magic', pid, uid: card.uid, id: d.id });
      for (const e of d.effects || []) if (e.trigger === (flash ? 'flash' : 'main') && this.condOk(e, pid, card)) { await this.resolve(e, card, pid); if (this.winner != null) break; }
      if (this.winner == null) { this.check(); await this.flush(); await this.react(this.opp(pid), 'foeMagic'); }
    } else if (d.type === 'brave' && mode === 'brave') {
      const targets = this.braveTargets(pid, card);
      const i = await this.ctrl[pid].choose(this, pid, `Unisci «${d.name}» a quale spirito?`, targets, false);
      const t = targets[i]; t.brave = card; this.fx({ k: 'braveFly', pid, uid: t.uid, id: d.id });
      this.log(`${p.name} unisce il Brave «${d.name}» a «${t.def.name}».`);
    } else {
      const need = this.minCores(d);
      // un solo Nexus per giocatore: quello nuovo sostituisce il vecchio, che va nel Cimitero
      if (d.type === 'nexus') for (const old of p.field.filter(x => x.def.type === 'nexus')) {
        if (old.cores) { this.fx({ k: 'cores', pid, from: old.uid, to: 'reserve', n: old.cores, soul: p.soul === old }); p.reserve += old.cores; old.cores = 0; }
        if (p.soul === old) p.soul = 'reserve';
        this.fx({ k: 'toTrash', pid, uid: old.uid, id: old.def.id });
        p.field.splice(p.field.indexOf(old), 1); p.trash.push(old);
        this.log(`«${old.def.name}» lascia il posto al nuovo Nexus e va nel Cimitero.`);
      }
      card.cores = 0; card.exhausted = false; card.boost = 0;
      p.field.push(card);
      this.fx({ k: 'enter', uid: card.uid, pid });
      if (need) this.fx({ k: 'cores', pid, from: 'reserve', to: card.uid, n: need });
      p.reserve -= need; card.cores = need;
      if (p.soul === 'reserve' && p.reserve === 0) p.soul = card; // ha dovuto usare anche il Soul Core
      // evocazione con più core: serve se l'effetto «quando evocato» richiede un livello più alto
      const sumLv = Math.max(0, ...(d.effects || []).filter(e => e.trigger === 'summon').map(e => e.level || 1));
      if (sumLv > 1 && d.levels) {
        const opts = d.levels.map((l, i) => ({ lv: i + 1, core: l.core })).filter(o => o.core > need && o.core - need <= p.reserve);
        if (opts.length && this.ctrl[pid].summonCores) {
          const extra = await this.ctrl[pid].summonCores(this, pid, card, need, opts, sumLv);
          if (extra > 0) {
            this.fx({ k: 'cores', pid, from: 'reserve', to: card.uid, n: extra });
            p.reserve -= extra; card.cores += extra;
            if (p.soul === 'reserve' && p.reserve === 0) p.soul = card;
            this.log(`«${d.name}» viene evocato con ${card.cores} core (LV${this.level(card)}).`);
          }
        }
      }
      this.log(`${p.name} ${d.type === 'nexus' ? 'schiera il Nexus' : 'evoca'} «${d.name}».`);
      await this.triggers(card, 'summon', pid);
      if (d.type !== 'nexus' && this.winner == null) { this.check(); await this.flush(); await this.react(this.opp(pid), 'foeSummon'); }
    }
    this.check(); await this.flush(); await this.pause(pid); return true;
  }
  moveCore(pid, card, delta) {
    if (this.phase !== 'main' || this.active !== pid) return false;
    const p = this.P(pid);
    if (delta > 0 && p.reserve > 0) { this.fx({ k: 'cores', pid, from: 'reserve', to: card.uid, n: 1 }); p.reserve--; card.cores++; if (p.soul === 'reserve' && p.reserve === 0) p.soul = card; }
    else if (delta < 0 && card.cores > 0) this.takeFrom(p, card, 1);
    else return false;
    this.check(); this.onChange(); return true;
  }
  // --- Brave già in campo: unirlo a uno spirito (gratis, i suoi core tornano in Riserva) o separarlo ---
  canFuseField(pid, card) {
    const p = this.P(pid);
    return this.winner == null && this.phase === 'main' && this.active === pid && this.flashWindow == null && !!card &&
      card.def.type === 'brave' && p.field.includes(card) && !card.brave && this.braveTargets(pid, card).length > 0;
  }
  async fuseField(pid, card) {
    if (!this.canFuseField(pid, card)) return false;
    const p = this.P(pid), targets = this.braveTargets(pid, card);
    const i = await this.ctrl[pid].choose(this, pid, `Unisci «${card.def.name}» (in campo) a quale spirito?`, targets, true);
    const t = targets[i]; if (!t || !p.field.includes(card) || !p.field.includes(t) || t.brave) return false;
    if (card.cores) { this.fx({ k: 'cores', pid, from: card.uid, to: 'reserve', n: card.cores, soul: p.soul === card }); p.reserve += card.cores; }
    if (p.soul === card) p.soul = 'reserve';
    this.fx({ k: 'braveFly', pid, uid: t.uid, id: card.def.id, from: card.uid });
    card.cores = 0; card.boost = 0; card.exhausted = false;
    p.field.splice(p.field.indexOf(card), 1); t.brave = card;
    this.log(`${p.name} unisce il Brave «${card.def.name}», già in campo, a «${t.def.name}».`);
    this.check(); this.onChange(); return true;
  }
  canSeparate(pid, sp) {
    const p = this.P(pid);
    return this.winner == null && this.phase === 'main' && this.active === pid && this.flashWindow == null && !!sp && !!sp.brave &&
      p.field.includes(sp) && p.reserve >= this.minCores(sp.brave.def) && this.spirits(pid).length < MAX_SPIRITS;
  }
  separate(pid, sp) {
    if (!this.canSeparate(pid, sp)) return false;
    const p = this.P(pid), b = sp.brave, need = this.minCores(b.def);
    sp.brave = null;
    b.cores = 0; b.boost = 0; b.exhausted = sp.exhausted; // se lo spirito ha già attaccato, anche il Brave resta esaurito
    p.field.push(b);
    this.fx({ k: 'enter', uid: b.uid, pid });
    if (need) { this.fx({ k: 'cores', pid, from: 'reserve', to: b.uid, n: need }); p.reserve -= need; b.cores = need; if (p.soul === 'reserve' && p.reserve === 0) p.soul = b; }
    this.log(`${p.name} separa il Brave «${b.def.name}» da «${sp.def.name}»: torna in campo come spirito.`);
    this.check(); this.onChange(); return true;
  }
  // sposta il Soul Core sulla carta (dalla Riserva o da un'altra carta), o lo riporta in Riserva
  moveSoul(pid, card) {
    if (this.phase !== 'main' || this.active !== pid) return false;
    const p = this.P(pid);
    if (p.soul === card) { this.fx({ k: 'cores', pid, from: card.uid, to: 'reserve', n: 1, soul: true }); card.cores--; p.reserve++; p.soul = 'reserve'; }
    else if (p.soul === 'reserve') { this.fx({ k: 'cores', pid, from: 'reserve', to: card.uid, n: 1, soul: true }); p.reserve--; card.cores++; p.soul = card; }
    else if (p.soul && p.soul.def) { this.fx({ k: 'cores', pid, from: p.soul.uid, to: card.uid, n: 1, soul: true }); p.soul.cores--; card.cores++; p.soul = card; }
    else return false;
    this.check(); this.onChange(); return true;
  }
  canAttack(pid, c) { return this.phase === 'attack' && this.active === pid && c.def.type !== 'nexus' && !c.exhausted && this.level(c) > 0 && this.winner == null; }
  async attack(pid, att) {
    if (!this.canAttack(pid, att)) return false;
    const p = this.P(pid), o = this.opp(pid), op = this.P(o);
    att.exhausted = true; this.fx({ k: 'attack', pid, uid: att.uid }); await this.pause(pid);
    this.log(`${p.name} attacca con «${att.def.name}» (BP ${fmtBP(this.bp(att))}).`);
    await this.triggers(att, 'attack', pid);
    if (p.field.includes(att) && this.winner == null) await this.nexusTrig(pid, 'allyAttack', att);
    if (p.field.includes(att) && this.winner == null) { this.check(); await this.flush(); this.ally = null; await this.react(o, 'foeAttack'); this.check(); }
    // Assalto: paga 1 core dalla Riserva e lo spirito si ripristina (una volta per turno)
    if (p.field.includes(att) && this.winner == null && this.hasKw(att, 'assault') && att.assaultTurn !== this.turn && p.reserve - (p.soul === 'reserve' ? 1 : 0) >= 1) {
      att.assaultTurn = this.turn; this.pay(p, 1); att.exhausted = false;
      this.fx({ k: 'hit', pid, src: att.uid, tpid: pid, tgt: att.uid, kind: 'refresh', txt: 'Assalto' }); this.log(`Assalto: «${att.def.name}» paga 1 core e si ripristina.`);
    }
    if (!p.field.includes(att) || this.winner != null) { this.check(); return true; }
    // Evocazione Lampo: prima di bloccare, chi difende può evocare uno spirito con [Evocazione Lampo]
    if (this.winner == null && op.hand.some(c => this.isSwift(c.def))) {
      this.flashWindow = o; const ok = op.hand.some(c => this.isSwift(c.def) && this.canPlay(o, c)); this.flashWindow = null;
      if (ok) { this.flashWindow = o; this.preBlock = true; this.onChange(); await this.ctrl[o].flash(this, o, { attacker: att, blocker: null, pre: true }); this.flashWindow = null; this.preBlock = false; this.check(); }
      if (this.winner != null || !p.field.includes(att)) { this.onChange(); return true; }
    }
    const blockers = this.spirits(o).filter(c => !c.exhausted && this.level(c) > 0);
    let bi = -1;
    const clash = this.hasKw(att, 'clash');
    if (clash && blockers.length) this.log(`Scontro: ${op.name} deve bloccare «${att.def.name}».`);
    if (blockers.length) bi = await this.ctrl[o].choose(this, o, clash ? `Scontro! «${att.def.name}» (BP ${fmtBP(this.bp(att))}) ti attacca: devi bloccare.` : `«${att.def.name}» (BP ${fmtBP(this.bp(att))}) ti attacca. Blocchi?`, blockers, !clash, { attacker: att, forced: clash });
    if (clash && blockers.length && bi < 0) bi = 0;
    let bl = null;
    if (bi >= 0) {
      bl = blockers[bi]; bl.exhausted = true; this.fx({ k: 'block', pid: o, uid: bl.uid, vs: att.uid });
      this.log(`${op.name} blocca con «${bl.def.name}» (BP ${fmtBP(this.bp(bl))}).`);
      bl.blockDefer = []; await this.triggers(bl, 'block', o, bl.blockDefer);
      if (op.field.includes(bl) && this.winner == null) await this.nexusTrig(o, 'allyBlock', bl);
    } else this.log(`${op.name} non blocca.`);
    const battle = { attacker: att, blocker: bl }; this.battle = battle;
    for (const who of [o, pid]) {
      if (this.winner != null || !p.field.includes(att)) break;
      this.flashWindow = who; this.onChange();
      await this.ctrl[who].flash(this, who, battle);
      this.flashWindow = null; this.check();
    }
    att = battle.attacker; const bl0 = bl; bl = battle.blocker; this.battle = null;
    // ripristini rimandati: solo se il bloccante è ancora in campo a fine battaglia
    const afterBlock = async () => { if (bl0 && bl0.blockDefer) { const d = bl0.blockDefer; bl0.blockDefer = null;
      if (op.field.includes(bl0) && this.winner == null) for (const e of d) { await this.resolve(e, bl0, o); this.onChange(); } } };
    if (this.winner != null || !p.field.includes(att)) { await afterBlock(); this.onChange(); return true; }
    if (bl && !op.field.includes(bl)) { this.log('Il bloccante non c\'è più: l\'attacco termina.'); this.check(); return true; }
    if (bl) {
      if (p.field.includes(att) && op.field.includes(bl)) {
        const a = this.bp(att), b = this.bp(bl);
        if (a >= b) this.destroy(o, bl);
        if (b >= a) this.destroy(pid, att);
      }
      await this.flush(); await afterBlock(); await this.pause(pid);
    } else {
      let dmg = this.damageOf(att);
      if (this.hasKw(att, 'double')) this.log(`Doppio colpo di «${att.def.name}»!`);
      if (op.barrier > 0) { op.barrier--; dmg = 0; this.log(`La barriera di ${op.name} ferma l'attacco!`); this.fx({ k: 'barrier', pid: o }); }
      const lost = Math.min(dmg, op.life);
      if (lost) this.fx({ k: 'lifeLoss', pid: o, n: lost, src: att.uid });
      if (lost) {
        this.fx({ k: 'cores', pid: o, from: 'life', to: 'reserve', n: lost, hit: true });
        op.life -= lost; op.reserve += lost;
        this.log(`${op.name} perde ${lost} vit${lost > 1 ? 'e' : 'a'}.`);
      }
      this.check();
      if (lost && this.winner == null) await this.nexusTrig(o, 'lifeLost', null);
    }
    this.check(); await this.flush(); return true;
  }

  // --- effetti ---
  async triggers(c, trig, pid, defer) {
    const lv = this.level(c);
    const list = [...(c.def.effects || [])];
    if (c.brave) list.push(...(c.brave.def.brave.effects || []));
    const owner = this.ownerOf(c);
    for (let e of list) if (e.trigger === trig && lv >= (e.level || 1) && (!e.soul || (owner && owner.soul === c)) && (!e.ifFam || (owner && this.famCount(owner.id, e.ifFam, c) > 0)) && this.condOk(e, owner ? owner.id : pid, c)) {
      // «quando blocca: si ripristina»: il ripristino (e il suo limite per turno) scatta solo se lo spirito sopravvive al blocco
      if (defer) { const self = e.actions.filter(a => a.do === 'refresh' && a.target !== 'ally');
        if (self.length) { defer.push({ ...e, actions: self }); const rest = e.actions.filter(a => !self.includes(a)); if (!rest.length) continue; e = { ...e, actions: rest }; } }
      await this.resolve(e, c, pid);
      if (this.winner != null) return;
    }
  }
  async pick(pid, prompt, options, optional = false, ctx = {}) {
    if (!options.length) return null;
    const i = await this.ctrl[pid].choose(this, pid, prompt, options, optional, ctx);
    return i >= 0 ? options[i] : null;
  }
  async resolve(e, src, pid) {
    const o = this.opp(pid), p = this.P(pid), op = this.P(o);
    for (const a of e.actions) {
      switch (a.do) {
        case 'destroy': {
          const opts = this.targetable(this.spirits(o), src).filter(c => a.maxBP != null ? this.bp(c) <= a.maxBP : c.def.cost <= a.maxCost);
          const t = await this.pick(pid, actionText(a), opts);
          if (t) { this.fx({ k: 'hit', pid, src: src.uid, tpid: o, tgt: t.uid, kind: 'destroy', txt: 'Distrutto' }); this.log(`Effetto di «${src.def.name}»: distrugge «${t.def.name}».`); this.destroy(o, t); }
          break;
        }
        case 'coreShoot': {
          const t = await this.pick(pid, actionText(a), this.targetable(this.spirits(o), src).filter(c => c.cores > 0));
          if (t) { this.fx({ k: 'hit', pid, src: src.uid, tpid: o, tgt: t.uid, kind: 'shoot', txt: `−${Math.min(a.n, t.cores)}◆` }); const n = this.takeFrom(op, t, a.n);
            if (a.toMe && n) { op.reserve -= n; p.reserve += n; this.fx({ k: 'cores', pid, from: 'void', to: 'reserve', n }); }
            this.log(`Effetto di «${src.def.name}»: toglie ${n} core da «${t.def.name}»${a.toMe ? ' e li prende per sé' : ''}.`); }
          break;
        }
        case 'exhaust':
          for (let k = 0; k < a.n; k++) {
            const t = await this.pick(pid, actionText(a), this.targetable(this.spirits(o), src).filter(c => !c.exhausted));
            if (t) { this.fx({ k: 'hit', pid, src: src.uid, tpid: o, tgt: t.uid, kind: 'exhaust', txt: 'Esaurito' }); t.exhausted = true; this.log(`Effetto di «${src.def.name}»: esaurisce «${t.def.name}».`); }
          }
          break;
        case 'bounce': {
          const t = await this.pick(pid, actionText(a), this.targetable(this.spirits(o), src).filter(c => c.def.cost <= a.maxCost));
          if (t) { this.fx({ k: 'hit', pid, src: src.uid, tpid: o, tgt: t.uid, kind: 'bounce', txt: 'In mano' }); this.leaveField(o, t); op.hand.push(t); this.log(`Effetto di «${src.def.name}»: «${t.def.name}» torna in mano.`); }
          break;
        }
        case 'boost': {
          if (a.target === 'all') { for (const t of this.spirits(pid)) { this.fx({ k: 'hit', pid, src: src.uid, tpid: pid, tgt: t.uid, kind: 'boost', txt: `+${fmtBP(a.bp)}`, group: true }); t.boost += a.bp; } this.log(`I tuoi spiriti ricevono +${fmtBP(a.bp)} BP.`); break; }
          const t = a.target === 'self' ? src : a.target === 'ally' ? this.ally : await this.pick(pid, actionText(a), this.spirits(pid));
          if (t && p.field.includes(t)) { this.fx({ k: 'hit', pid, src: src.uid, tpid: pid, tgt: t.uid, kind: 'boost', txt: `+${fmtBP(a.bp)}` }); t.boost += a.bp; this.log(`«${t.def.name}» riceve +${fmtBP(a.bp)} BP.`); }
          break;
        }
        case 'refresh': {
          // ogni spirito può ripristinarsi con un effetto al massimo REFRESH_MAX volte per turno
          if (a.target === 'ally') { const t = this.ally; if (t && p.field.includes(t)) { t.exhausted = false; this.log(`«${t.def.name}» si ripristina.`); } break; }
          if (!p.field.includes(src)) break;
          if (src.refreshTurn !== this.turn) { src.refreshTurn = this.turn; src.refreshN = 0; }
          if (src.refreshN >= (a.max || REFRESH_MAX)) { this.log(`«${src.def.name}» si è già ripristinato in questo turno.`); break; }
          src.refreshN++; if (src.exhausted) this.fx({ k: 'hit', pid, src: src.uid, tpid: pid, tgt: src.uid, kind: 'refresh', txt: 'Ripristinato' }); src.exhausted = false; this.log(`«${src.def.name}» si ripristina.`); break;
        }
        case 'heal': { const n = Math.min(a.n, (p.maxLife || this.rules.life) - p.life); if (n) this.fx({ k: 'cores', pid, from: 'void', to: 'life', n }); p.life += n; this.log(`${p.name} recupera ${n} vit${n === 1 ? 'a' : 'e'}.`); break; }
        case 'weaken': {
          if (a.target === 'all') { for (const t of this.targetable(this.spirits(o), src)) { this.fx({ k: 'hit', pid, src: src.uid, tpid: o, tgt: t.uid, kind: 'weaken', txt: `−${fmtBP(a.bp)}`, group: true }); t.boost -= a.bp; } this.log(`Gli spiriti di ${op.name} ricevono −${fmtBP(a.bp)} BP.`); break; }
          const t = await this.pick(pid, actionText(a), this.targetable(this.spirits(o), src));
          if (t) { this.fx({ k: 'hit', pid, src: src.uid, tpid: o, tgt: t.uid, kind: 'weaken', txt: `−${fmtBP(a.bp)}` }); t.boost -= a.bp; this.log(`«${t.def.name}» riceve −${fmtBP(a.bp)} BP.`); }
          break;
        }
        case 'grant': {
          const t = await this.pick(pid, actionText(a), this.spirits(pid));
          if (t) { t.tempKw = [...(t.tempKw || []), ...a.kw.map(k => ({ k }))]; this.log(`«${t.def.name}» ottiene ${a.kw.map(k => KW_IT[k]).join(' e ')}.`); }
          break;
        }
        case 'change': {
          const b = this.battle; if (!b) break;
          const old = [b.attacker, b.blocker].find(x => x && p.field.includes(x)); if (!old) break;
          const t = await this.pick(pid, 'Cambio: quale spirito evochi al suo posto?', p.hand.filter(h => h.def.type === 'spirit' && h.def.cost <= a.maxCost));
          if (!t) break;
          const idx = p.field.indexOf(old);
          p.hand.splice(p.hand.indexOf(t), 1);
          this.fx({ k: 'enter', uid: t.uid, pid });
          t.cores = old.cores; t.exhausted = old.exhausted; t.boost = 0; t.tempKw = [];
          if (p.soul === old) p.soul = t;
          old.cores = 0; old.boost = 0; old.tempKw = []; old.exhausted = false;
          if (old.brave) { p.trash.push(old.brave); old.brave = null; }
          p.field[idx] = t; p.hand.push(old);
          if (b.attacker === old) b.attacker = t; else b.blocker = t;
          this.log(`Cambio! «${old.def.name}» torna in mano e «${t.def.name}» prende il suo posto in battaglia.`); this.fx({ k: 'change', pid });
          await this.triggers(t, 'summon', pid);
          break;
        }
        case 'coreCharge': this.fx({ k: 'cores', pid, from: 'void', to: 'reserve', n: a.n }); p.reserve += a.n; this.log(`${p.name} aggiunge ${a.n} core alla Riserva.`); break;
        case 'draw': for (let k = 0; k < a.n; k++) this.draw(pid, false); break;
        case 'revive': {
          const t = await this.pick(pid, actionText(a), p.trash.filter(c => (c.def.type === 'spirit' || c.def.type === 'brave') && c.def.cost <= a.maxCost), false, { cards: true });
          if (t) { p.trash.splice(p.trash.indexOf(t), 1); p.hand.push(t); this.fx({ k: 'fromTrash', pid, id: t.def.id }); this.log(`${p.name} riprende «${t.def.name}» dal Cimitero.`); }
          break;
        }
        case 'raise': {
          if (this.spirits(pid).length >= MAX_SPIRITS) break;
          const t = await this.pick(pid, actionText(a), p.trash.filter(c => c.def.type === 'spirit' && c.def.cost <= a.maxCost), false, { cards: true });
          if (t) {
            p.trash.splice(p.trash.indexOf(t), 1); t.cores = 0; t.exhausted = false; t.boost = 0; t.tempKw = []; t.brave = null;
            p.field.push(t); this.fx({ k: 'enter', uid: t.uid, pid }); this.fx({ k: 'cores', pid, from: 'void', to: t.uid, n: 1 }); t.cores = 1;
            this.log(`${p.name} richiama «${t.def.name}» dal Cimitero!`);
            await this.triggers(t, 'summon', pid);
          }
          break;
        }
        case 'barrier': p.barrier = (p.barrier || 0) + (a.n || 1); this.log(`${p.name} alza una barriera: ${a.n > 1 ? `i prossimi ${a.n} attacchi` : 'il prossimo attacco'} non gli tolgono vite.`); break;
        case 'smashNexus': {
          const t = this.targetable(op.field.filter(c => c.def.type === 'nexus'), src)[0];
          if (t) { this.fx({ k: 'hit', pid, src: src.uid, tpid: o, tgt: t.uid, kind: 'destroy', txt: 'Distrutto' }); this.log(`Effetto di «${src.def.name}»: distrugge il Nexus «${t.def.name}».`); this.destroy(o, t); }
          break;
        }
        case 'bounceNexus': {
          const t = this.targetable(op.field.filter(c => c.def.type === 'nexus'), src)[0];
          if (t) { this.fx({ k: 'hit', pid, src: src.uid, tpid: o, tgt: t.uid, kind: 'bounce', txt: 'In mano' }); this.leaveField(o, t); t.sealUntil = null; op.hand.push(t); this.log(`Effetto di «${src.def.name}»: il Nexus «${t.def.name}» torna in mano.`); }
          break;
        }
        case 'sealNexus': {
          const t = this.targetable(op.field.filter(c => c.def.type === 'nexus'), src)[0];
          if (t) { t.sealUntil = this.turn + (this.active === pid ? 1 : 2); this.fx({ k: 'hit', pid, src: src.uid, tpid: o, tgt: t.uid, kind: 'exhaust', txt: 'Sigillato' }); this.log(`Effetto di «${src.def.name}»: il Nexus «${t.def.name}» è sigillato.`); }
          break;
        }
        case 'rally': {
          const t = await this.pick(pid, actionText(a), this.spirits(pid).filter(c => c.exhausted && (!a.maxCost || c.def.cost <= a.maxCost)));
          if (t) { this.fx({ k: 'hit', pid, src: src.uid, tpid: pid, tgt: t.uid, kind: 'refresh', txt: 'Ripristinato' }); t.exhausted = false; this.log(`«${t.def.name}» si ripristina.`); }
          break;
        }
        case 'discard':
          for (let k = 0; k < a.n && p.hand.length; k++) {
            const i = await this.ctrl[pid].choose(this, pid, 'Scegli una carta da scartare.', [...p.hand], false, { discard: true });
            const c = p.hand[Math.max(0, Math.min(p.hand.length - 1, i))]; p.hand.splice(p.hand.indexOf(c), 1); p.trash.push(c);
            this.fx({ k: 'toTrash', pid, id: c.def.id, from: 'hand' }); this.log(`${p.name} scarta «${c.def.name}».`);
          }
          break;
        case 'seek': {
          const top = p.deck.slice(0, a.n), ok = top.filter(c => a.what === 'magic' ? c.def.type === 'magic' : a.what === 'nexus' ? c.def.type === 'nexus' : c.def.type === 'spirit' || c.def.type === 'brave');
          const t = await this.pick(pid, actionText(a), ok, false, { cards: true });
          p.deck.splice(0, top.length);
          if (t) { p.hand.push(t); this.fx({ k: 'draw', pid }); this.log(`${p.name} prende «${t.def.name}» dal mazzo.`); }
          p.deck.push(...top.filter(c => c !== t));
          break;
        }
        case 'destroyAll': {
          const list = this.targetable(this.spirits(o), src).filter(c => this.bp(c) <= a.maxBP);
          if (list.length) this.log(`Effetto di «${src.def.name}»: distrugge ${list.map(c => '«' + c.def.name + '»').join(', ')}.`);
          for (const t of list) { this.fx({ k: 'hit', pid, src: src.uid, tpid: o, tgt: t.uid, kind: 'destroy', txt: 'Distrutto', group: true }); this.destroy(o, t); }
          break;
        }
        case 'mill': {
          const n = Math.min(a.n, op.deck.length);
          if (n) this.fx({ k: 'mill', pid: o, n });
          op.trash.push(...op.deck.splice(0, n));
          this.log(`${op.name} manda nel Cimitero ${n} cart${n === 1 ? 'a' : 'e'} dal mazzo.`);
          break;
        }
      }
      this.check(); await this.flush(); if (this.winner != null) return;
    }
  }
  leaveField(pid, c) {
    const p = this.P(pid);
    p.field.splice(p.field.indexOf(c), 1); c.sealUntil = null;
    if (c.cores) this.fx({ k: 'cores', pid, from: c.uid, to: 'reserve', n: c.cores });
    p.reserve += c.cores; if (p.soul === c) p.soul = 'reserve'; c.cores = 0; c.exhausted = false; c.boost = 0; c.tempKw = [];
    if (c.brave) { p.trash.push(c.brave); c.brave = null; }
  }
  destroy(pid, c) {
    if (!this.P(pid).field.includes(c)) return;
    this.fx({ k: 'destroy', pid, uid: c.uid, id: c.def.id });
    this.leaveField(pid, c); this.P(pid).trash.push(c);
    this.log(`«${c.def.name}» viene distrutto.`);
    this.queueDestroyed(pid, c);
  }
  queueDestroyed(pid, c) {
    if ((c.def.effects || []).some(e => e.trigger === 'destroyed')) this.pending.push({ pid, c });
    if (c.def.type !== 'nexus' && this.P(pid).field.some(x => x.def.type === 'nexus' && (x.def.effects || []).some(e => e.trigger === 'allyDestroyed'))) this.pending.push({ pid, ally: c });
  }
  async flush() {
    while (this.pending.length && this.winner == null) {
      const { pid, c, ally } = this.pending.shift();
      if (ally) { await this.nexusTrig(pid, 'allyDestroyed', ally); continue; }
      for (const e of c.def.effects) if (e.trigger === 'destroyed') { this.log(`Si attiva «${c.def.name}» dal Cimitero.`); await this.resolve(e, c, pid); }
    }
  }
  check() {
    for (const p of this.players) {
      for (const c of [...p.field]) if (c.def.type !== 'nexus' && this.level(c) === 0) {
        this.fx({ k: 'destroy', pid: p.id, uid: c.uid, id: c.def.id }); this.leaveField(p.id, c); p.trash.push(c); this.log(`«${c.def.name}» resta senza core e viene distrutto.`); this.queueDestroyed(p.id, c);
      } else if (c.def.type !== 'nexus' && this.bp(c) <= 0) {
        this.fx({ k: 'destroy', pid: p.id, uid: c.uid, id: c.def.id }); this.leaveField(p.id, c); p.trash.push(c); this.log(`«${c.def.name}» scende a 0 BP e viene distrutto.`); this.queueDestroyed(p.id, c);
      }
    }
    for (const p of this.players) if (p.life <= 0 && this.winner == null) { this.winner = this.opp(p.id); this.log(`${p.name} ha perso tutte le vite.`); }
    this.onChange();
  }
  draw(pid, isStep = true) {
    const p = this.P(pid);
    if (!p.deck.length) { if (isStep && this.winner == null) { this.winner = this.opp(pid); this.log(`${p.name} non può pescare: mazzo finito.`); } return; }
    p.hand.push(p.deck.shift()); this.fx({ k: 'draw', pid });
  }

  // --- flusso del turno ---
  async start() {
    for (const p of this.players) if (p.startNexus && this.defs[p.startNexus]) { const c = this.inst(p.startNexus), lv = c.def.levels; c.cores = lv && lv[0] ? lv[0].core : 0; p.field.push(c); this.log(`${p.name} parte con il Nexus «${c.def.name}» in campo.`); }
    for (const p of this.players) for (let i = 0; i < (p.startHand || this.rules.hand); i++) this.draw(p.id, false);
    // cambio della mano iniziale: una volta per giocatore, le carte tornano nel mazzo e se ne pescano altrettante
    for (const p of this.players) {
      const c = this.ctrl[p.id]; if (!c.mulligan) continue;
      if (await c.mulligan(this, p.id)) { const n = p.hand.length; p.deck.push(...p.hand); p.hand = []; shuffle(p.deck, this.rnd); for (let i = 0; i < n; i++) this.draw(p.id, false); this.log(`${p.name} cambia la mano iniziale.`); }
    }
    this.active = this.rnd() < 0.5 ? 0 : 1; this.first = this.active;
    // compenso per bilanciare chi inizia e chi gioca per secondo (vedi START_BONUS)
    for (const [k, pid] of [['first', this.active], ['second', 1 - this.active]]) { const b = START_BONUS[k] || {};
      for (let i = 0; i < (b.card || 0); i++) this.draw(pid, false); if (b.core) this.P(pid).reserve += b.core; }
    this.log(`Inizia ${this.P(this.active).name}.`);
    while (this.winner == null) await this.runTurn();
    this.phase = 'over'; this.log(`Vince ${this.P(this.winner).name}!`);
    return this.winner;
  }
  // enigmi: posizione preparata, si gioca un solo turno; si vince solo se l'avversario resta senza vite entro la fine del turno
  async startPuzzle(z) {
    const mk = (pid, s) => {
      const p = this.P(pid);
      p.hand = (s.hand || []).map(id => this.inst(id));
      p.field = (s.field || []).map(f => { const c = this.inst(f.id); c.cores = f.cores || 1; c.exhausted = !!f.ex; if (f.brave) { c.brave = this.inst(f.brave); } return c; });
      p.deck = (s.deck || []).map(id => this.inst(id)); p.trash = (s.trash || []).map(id => this.inst(id));
      p.life = s.life ?? 5; p.reserve = s.reserve ?? 0; p.coreTrash = 0;
      const soulOn = (s.field || []).findIndex(f => f.soul); p.soul = soulOn >= 0 ? p.field[soulOn] : (s.soulInReserve === false ? 'trash' : 'reserve');
    };
    mk(0, z.me); mk(1, z.foe);
    this.active = 0; this.first = 0; this.turn = z.turn || 4;
    this.log('Enigma: ' + (z.goal || "togli tutte le vite all'avversario in questo turno."));
    this.phase = 'main'; this.onChange(); await this.pause(0);
    await this.ctrl[0].main(this, 0);
    if (this.winner == null) { this.phase = 'attack'; this.onChange(); await this.ctrl[0].attack(this, 0); }
    if (this.winner == null) { this.winner = 1; this.log("L'avversario ha ancora delle vite: enigma non risolto."); }
    this.phase = 'over'; this.onChange();
    return this.winner;
  }
  async runTurn() {
    const pid = this.active, p = this.P(pid);
    this.turn++;
    this.phase = 'start'; this.log(`— Turno ${this.turn}: ${p.name} —`);
    for (const pl of this.players) pl.barrier = 0;
    if (this.turn > 1) { this.fx({ k: 'cores', pid, from: 'void', to: 'reserve', n: 1 }); p.reserve++; this.draw(pid); if (this.winner != null) return;
      if (p.coreTurn) { this.fx({ k: 'cores', pid, from: 'void', to: 'reserve', n: p.coreTurn }); p.reserve += p.coreTurn; }
      for (let i = 0; i < (p.drawTurn || 0); i++) this.draw(pid, false); }
    if (p.coreTrash) this.fx({ k: 'cores', pid, from: 'ctrash', to: 'reserve', n: p.coreTrash });
    p.reserve += p.coreTrash; p.coreTrash = 0; if (p.soul === 'trash') p.soul = 'reserve';
    for (const c of p.field) c.exhausted = false;
    for (const c of [...p.field]) {
      if (!p.field.includes(c)) continue;
      await this.triggers(c, 'turnStart', pid);
      if (this.winner != null) return;
    }
    this.phase = 'main'; this.onChange();
    await this.flush(); await this.pause(pid);
    await this.ctrl[pid].main(this, pid);
    if (this.winner != null) return;
    this.phase = 'attack'; this.onChange();
    if (this.turn > 1) await this.ctrl[pid].attack(this, pid);
    else this.log('Primo turno della partita: niente attacchi.');
    if (this.winner != null) return;
    await this.endPhase(pid);
  }
  async endPhase(pid) {
    const p = this.P(pid);
    this.phase = 'end'; this.onChange();
    // limite della mano: a fine turno si scarta fino a MAX_HAND carte
    while (p.hand.length > MAX_HAND && this.winner == null) {
      const i = await this.ctrl[pid].choose(this, pid, `Hai ${p.hand.length} carte: il massimo è ${MAX_HAND}. Scegli una carta da scartare.`, [...p.hand], false, { discard: true });
      const c = p.hand[Math.max(0, Math.min(p.hand.length - 1, i))];
      p.hand.splice(p.hand.indexOf(c), 1); p.trash.push(c);
      this.fx({ k: 'toTrash', pid, id: c.def.id, from: 'hand' });
      this.log(`${p.name} scarta «${c.def.name}» (limite di ${MAX_HAND} carte in mano).`);
    }
    for (const pl of this.players) for (const c of pl.field) { c.boost = 0; c.tempKw = []; }
    this.active = this.opp(pid);
  }
}

// ----- IA a tre livelli: 'easy' | 'normal' | 'hard' -----
// ===== Strategie dell'IA per colore (v19): un profilo per ogni colore e per ogni coppia di colori =====
// c: prudenza in attacco (+ = più prudente) · slack: BP di margine accettato attaccando · chump: quanto presto blocca in perdita
// keep: core tenuti in Riserva per le Flash · magic / nexus / swarm (spiriti economici) / big (spiriti costosi): priorità in fase principale
const AI_BASE = {
  red: { c: -2, slack: 1000, chump: -1, keep: 0, magic: 0, nexus: 0, swarm: 2, big: 0 },
  purple: { c: 0, slack: 0, chump: 1, keep: 0, magic: 1, nexus: 1, swarm: 0, big: 0, soul: 1 },
  green: { c: -1, slack: 0, chump: 0, keep: 0, magic: 0, nexus: 1, swarm: 0, big: 1 },
  white: { c: 0, slack: 0, chump: 1, keep: 1, magic: 0, nexus: 1, swarm: 0, big: 1 },
  yellow: { c: 0, slack: 0, chump: 1, keep: 1, magic: 2, nexus: 0, swarm: 0, big: 0 },
  blue: { c: 0, slack: 0, chump: 0, keep: 0, magic: 1, nexus: 0, swarm: 0, big: 1 },
};
const AI_NAMES = { red: 'Assalto Fiammante', purple: 'Logoramento', green: 'Rampa Selvaggia', white: 'Fortezza', yellow: 'Arcano', blue: 'Controllo delle Maree' };
const AI_PAIRS = {
  'red-purple': ['Assedio Oscuro', { soul: 1, chump: 0 }], 'red-green': ['Carica Bestiale', { c: -2, big: 1, swarm: 1 }], 'red-white': ['Cavalleria', { slack: 0, chump: 1 }],
  'red-yellow': ['Lampo Solare', { magic: 1, c: -1 }], 'red-blue': ['Tempesta di Vapore', { keep: 1, c: -1 }], 'purple-green': ['Palude Velenosa', { nexus: 2 }],
  'purple-white': ['Requiem', { chump: 2, c: 1 }], 'purple-yellow': ['Eclisse', { magic: 2 }], 'purple-blue': ['Abisso', { keep: 1, magic: 1 }],
  'green-white': ['Bosco Sacro', { big: 1, c: -1, chump: 1 }], 'green-yellow': ['Raccolto', { swarm: 1, magic: 1 }], 'green-blue': ['Marea Verde', { big: 1, keep: 1 }],
  'white-yellow': ['Luce Bianca', { c: 0, chump: 1, magic: 1, slack: 0 }], 'white-blue': ['Ghiacciaio', { c: 2, keep: 2 }], 'yellow-blue': ['Cielo Stellato', { magic: 2, keep: 1, c: 0 }],
};
const AI_STYLE_SCALE = (typeof globalThis !== 'undefined' && globalThis.AI_STYLE_SCALE != null) ? globalThis.AI_STYLE_SCALE : 1;
function aiStyleFor(defs) {
  const ORDER = ['red', 'purple', 'green', 'white', 'yellow', 'blue'], cnt = {};
  for (const d of defs) for (const c of colorsOf(d)) cnt[c] = (cnt[c] || 0) + 1;
  const tot = defs.length || 1, top = Object.entries(cnt).sort((x, y) => y[1] - x[1]);
  if (!top.length) return { name: 'Equilibrio', ...AI_BASE.red, c: 0, slack: 0, chump: 0, keep: 0, magic: 0, nexus: 0, swarm: 0, big: 0 };
  const two = top[1] && top[1][1] >= tot * .2 ? [top[0][0], top[1][0]].sort((x, y) => ORDER.indexOf(x) - ORDER.indexOf(y)) : [top[0][0]];
  if (two.length === 1) return { name: AI_NAMES[two[0]], ...AI_BASE[two[0]] };
  const A = AI_BASE[two[0]], B = AI_BASE[two[1]], s = {};
  for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) s[k] = Math.round(((A[k] || 0) + (B[k] || 0)) / 2 * 2) / 2;
  const [name, tw0] = AI_PAIRS[two.join('-')], ovr = typeof globalThis !== 'undefined' && globalThis.AI_PAIR_OVR, tw = ovr && ovr[two.join('-')] ? ovr[two.join('-')] : tw0;
  return { name, ...s, ...tw };
}
// livello «casual» (per la storia): IA normale che a volte gioca come quella facile
const CASUAL_P = (typeof globalThis !== 'undefined' && globalThis.CASUAL_P != null) ? globalThis.CASUAL_P : .4;
// mods (v24.1): { add: {c, slack, chump, keep, magic, nexus, swarm, big} } somma allo stile; { set: {...} } lo sostituisce (bot «ombra»)
function makeAI(level = 'normal', mods) {
  if (String(level).startsWith('casual')) {
    const P = +String(level).split('-')[1] / 100 || CASUAL_P;
    const e = makeAI('easy'), n = makeAI('normal', mods), pick = () => Math.random() < P ? e : n;
    const wrap = k => function (...args) { const t = pick(); return t[k].apply(t, args); };
    return { level, get style() { return n.style; }, mulligan: (...a) => n.mulligan(...a), choose: wrap('choose'), summonCores: wrap('summonCores'), main: wrap('main'), attack: wrap('attack'), flash: wrap('flash') };
  }
  const R = Math.random;
  const ai = {
    level, style: null,
    async mulligan(g, pid) { if (level === 'easy') return false; return !g.P(pid).hand.some(c => (c.def.type === 'spirit' || c.def.type === 'brave') && c.def.cost <= 4); },
    st(g, pid) {
      if (!this.style) {
        const p = g.P(pid), all = [...p.deck, ...p.hand, ...p.field, ...p.trash].map(c => c.def);
        const s = aiStyleFor(all), k = level === 'easy' ? 0 : AI_STYLE_SCALE;
        this.style = { name: s.name }; for (const x in s) if (x !== 'name') this.style[x] = s[x] * k;
        if (mods && level !== 'easy') { if (mods.set) Object.assign(this.style, mods.set, { name: mods.name || this.style.name }); for (const x in mods.add || {}) this.style[x] = (this.style[x] || 0) + mods.add[x]; }
        if (level !== 'easy') g.log(`Strategia di ${p.name}: ${s.name}.`);
      }
      return this.style;
    },
    value(g, c) { return g.bp(c) + c.def.cost * 500 + (c.def.rarity === 'X' || c.def.rarity === 'K' ? 3000 : 0); },
    async choose(g, pid, prompt, options, optional, ctx = {}) {
      if (ctx.attacker) { const i = this.block(g, pid, options, ctx.attacker); if (i >= 0 || !ctx.forced) return i;
        let w = 0; options.forEach((c, k) => { if (this.value(g, c) < this.value(g, options[w])) w = k; }); return w; }
      if (ctx.discard) { const v = c => c.def.cost * 500 + (c.def.rarity === 'X' || c.def.rarity === 'K' ? 4000 : c.def.rarity === 'R' ? 1000 : 0) + (c.def.type === 'magic' ? 800 : 0) - (c.def.type === 'nexus' && g.P(pid).field.some(x => x.def.type === 'nexus') ? 3000 : 0);
        let w = 0; options.forEach((c, k) => { if (v(c) < v(options[w])) w = k; }); return w; }
      if (level === 'easy' && R() < 0.4) return Math.floor(R() * options.length);
      let best = 0; options.forEach((c, i) => { if (this.value(g, c) > this.value(g, options[best])) best = i; });
      return best;
    },
    block(g, pid, options, a) {
      const abp = g.bp(a), life = g.P(pid).life, dmg = g.damageOf(a);
      if (level === 'easy') return R() < 0.5 ? Math.floor(R() * options.length) : -1;
      let best = -1, bestV = -Infinity;
      options.forEach((b, i) => {
        const bbp = g.bp(b); let v = -Infinity;
        if (bbp > abp) v = 1000 + this.value(g, a) - this.value(g, b) / 10;
        else if (bbp === abp && this.value(g, a) >= this.value(g, b)) v = 500;
        else if (life <= dmg) v = 100 - this.value(g, b) / 1000;
        else if ((level === 'hard' || level === 'expert') && life <= dmg + 1 && b.def.cost <= 2) v = 50; // sacrifica una pedina se le vite sono poche
        else if (level !== 'easy' && life - dmg < AI_CHUMP + this.st(g, pid).chump) v = 40 - this.value(g, b) / 1000; // con poche vite blocca anche perdendo lo spirito
        if (v > bestV) { bestV = v; best = i; }
      });
      return bestV > -Infinity ? best : -1;
    },
    async summonCores(g, pid, card, need, opts, sumLv) {
      if (level === 'easy') return 0;
      const o = opts.find(x => x.lv >= sumLv); return o ? o.core - need : 0;
    },
    async main(g, pid) {
      const p = g.P(pid), o = g.opp(pid), S = this.st(g, pid), SMART = level === 'hard' || level === 'expert';
      const oppMax = () => g.spirits(o).reduce((m, c) => Math.max(m, g.bp(c)), 0);
      for (let guard = 0; guard < 20; guard++) {
        const cands = [];
        for (const c of p.hand) {
          const d = c.def;
          if (d.type === 'magic') {
            if (!g.canPlay(pid, c)) continue;
            const eff = d.effects.find(e => e.trigger === 'main') || d.effects[0];
            if (eff.trigger === 'flash' && level !== 'easy' && eff.actions.some(a => a.do === 'boost')) continue; // tienila per la battaglia
            const sp = c2 => c2.def.type === 'spirit' || c2.def.type === 'brave';
            const extra = a => a.do === 'seek' || a.do === 'discard' || (a.do === 'revive' && p.trash.some(t => sp(t) && t.def.cost <= a.maxCost)) ||
              (a.do === 'raise' && g.spirits(pid).length < MAX_SPIRITS && p.trash.some(t => t.def.type === 'spirit' && t.def.cost <= a.maxCost)) ||
              (['smashNexus', 'bounceNexus', 'sealNexus'].includes(a.do) && g.P(o).field.some(t => t.def.type === 'nexus' && g.level(t) > 0)) || (a.do === 'destroyAll' && g.spirits(o).some(t => g.bp(t) <= a.maxBP)) ||
              (a.do === 'rally' && g.spirits(pid).some(t => t.exhausted)) || (a.do === 'barrier' && false);
            const useful = eff.actions.some(a => !['discard'].includes(a.do)) && eff.actions.every(a => extra(a) || ['draw', 'coreCharge', 'mill', 'heal'].includes(a.do) || (a.do === 'grant' && g.spirits(pid).some(x => !x.exhausted)) ||
              (a.do === 'destroy' ? g.spirits(o).some(t => a.maxBP != null ? g.bp(t) <= a.maxBP : t.def.cost <= a.maxCost) :
               a.do === 'bounce' ? g.spirits(o).some(t => t.def.cost <= a.maxCost) : g.spirits(o).length > 0));
            if ((level === 'hard' || level === 'expert') && eff.trigger === 'flash') continue;
            if (useful) cands.push({ c, mode: 'summon', score: d.cost * 10 + 5 + S.magic * 8 });
          } else if (d.type === 'brave' && g.canPlay(pid, c, 'brave')) cands.push({ c, mode: 'brave', score: d.cost * 10 + 8 + S.big * 2 });
          else if (g.canPlay(pid, c)) {
            const cur = d.type === 'nexus' ? p.field.find(x => x.def.type === 'nexus') : null;
            if (cur && (cur.def.id === d.id || cur.def.cost >= d.cost)) continue; // tiene il Nexus che ha già
            cands.push({ c, mode: 'summon', score: d.cost * 10 + (d.type === 'nexus' ? 3 + S.nexus * 8 : S.big * d.cost * 2 + S.swarm * Math.max(0, 5 - d.cost) * 4) });
          }
        }
        if (!cands.length) break;
        if (level === 'easy') cands.sort(() => R() - 0.5); else cands.sort((a, b) => b.score - a.score);
        if (SMART && AI_T.fill) {
          // prova a giocare più carte: se la migliore lascia la Riserva vuota ma due carte più economiche ci stanno, gioca prima quelle
          const cost = x => g.costFor(pid, x.c.def), r0 = p.reserve, top = cands[0];
          const cheap = cands.filter(x => x !== top && x.c.def.type !== 'magic').sort((x, y) => cost(x) - cost(y));
          if (cheap.length >= 2 && cost(cheap[0]) + cost(cheap[1]) + 2 <= r0 && cost(top) + 1 > r0 - 1) cands.unshift(cheap[0]);
        }
        // gli stili di controllo tengono qualche core in Riserva per le Flash, una volta che hanno già un campo
        if (S.keep > 0 && g.spirits(pid).length >= 2 && p.hand.some(h => g.isFlash(h.def)) && p.reserve - g.costFor(pid, cands[0].c.def) < Math.round(S.keep)) break;
        // l'IA esperta prova con le simulazioni quale carta giocare per prima
        if (ROLLM[level] && !g.sim && cands.length > 1) {
          let bestI = 0, bestV = -1;
          for (let i = 0; i < Math.min(4, cands.length); i++) {
            let v = 0;
            for (let k = 0; k < ROLLM[level]; k++) {
              const c = g.cloneFor(pid), cc = c.P(pid).hand.find(x => x.uid === cands[i].c.uid);
              await c.play(pid, cc, cands[i].mode);
              if (c.winner == null) await c.ctrl[pid].main(c, pid);
              if (c.winner == null) { c.phase = 'attack'; await c.ctrl[pid].attack(c, pid); }
              if (c.winner == null) await c.endPhase(pid);
              v += c.winner != null ? (c.winner === pid ? 1 : 0) : await c.rollout(pid);
            }
            if (v > bestV) { bestV = v; bestI = i; }
          }
          const ch = cands.splice(bestI, 1)[0]; cands.unshift(ch);
        }
        await g.play(pid, cands[0].c, cands[0].mode);
        if (g.winner != null) return;
      }
      // Brave in campo da soli: l'IA li unisce allo spirito più forte se insieme valgono di più
      if (level !== 'easy') for (const b of [...p.field]) {
        if (!g.canFuseField(pid, b)) continue;
        const best = g.braveTargets(pid, b).sort((x, y) => g.bp(y) - g.bp(x))[0];
        if (best && (b.exhausted || g.bp(b) <= b.def.brave.bp + 1000 || g.spirits(pid).length >= 3)) { await g.fuseField(pid, b); if (g.winner != null) return; }
      }
      const soulTarget = [...p.field].sort((a, b) => b.def.cost - a.def.cost).find(c => (c.def.effects || []).some(e => e.soul));
      if (soulTarget && p.soul === 'reserve' && level !== 'easy') g.moveSoul(pid, soulTarget);
      const keepR = S.keep > 0 && p.hand.some(h => g.isFlash(h.def)) ? Math.round(S.keep) : 0;
      for (let guard = 0; guard < 40 && p.reserve > keepR; guard++) {
        let best = null, bestGain = 0;
        for (const c of p.field) {
          const lv = c.def.levels; if (!lv) continue;
          const l = g.level(c); if (l >= lv.length) continue;
          const need = lv[l].core - c.cores;
          if (need <= p.reserve - keepR) {
            const up = (c.def.effects || []).some(e => e.level === l + 1) || (c.def.aura && (c.def.aura.level || 1) === l + 1) || (c.def.discount && (c.def.discount.level || 1) === l + 1);
            let gain = ((lv[l].bp || 2500) - (l ? lv[l - 1].bp || 0 : 0)) / need + (up ? 1500 : 0);
            if (SMART && AI_T.lvTarget && lv[l].bp != null) { const om = oppMax(), now = g.bp(c), next = now - (l ? lv[l - 1].bp : 0) + lv[l].bp; if (now <= om && next > om) gain += AI_T.lvTarget; }
            if (gain > bestGain) { bestGain = gain; best = c; }
          }
        }
        if (!best) break;
        g.moveCore(pid, best, +1);
      }
    },
    async flash(g, pid, battle) {
      const p = g.P(pid), o = g.opp(pid), { attacker, blocker } = battle;
      const defending = g.active !== pid;
      // Evocazione Lampo prima del blocco: evoca lo spirito che può fermare l'attacco (o almeno fare da muro se le vite sono poche)
      if (battle.pre) {
        const sw = p.hand.filter(c => g.isSwift(c.def) && g.canPlay(pid, c)).map(c => ({ c, bp: c.def.levels[0].bp })).sort((x, y) => y.bp - x.bp);
        const free = g.spirits(pid).filter(c => !c.exhausted && g.level(c) > 0 && g.bp(c) > g.bp(attacker)).length;
        const danger = p.life <= g.damageOf(attacker) + 1;
        const pick = sw.find(x => x.bp > g.bp(attacker)) || (danger && !free ? sw[0] : null);
        if (pick && (level !== 'easy' || Math.random() < .5) && !free) await g.play(pid, pick.c);
        return;
      }
      if (level === 'easy') return;
      for (const c of [...p.hand]) {
        if (c.def.type !== 'magic' || !g.canPlay(pid, c)) continue;
        if (g.isChange(c.def)) {
          const mine = defending ? blocker : attacker, theirs = defending ? attacker : blocker;
          if (!mine || !theirs) continue;
          const opts = g.changeOptions(pid, c.def), bestH = opts.sort((x, y) => (y.def.levels[0].bp) - (x.def.levels[0].bp))[0];
          // il nuovo spirito prende i core di quello vecchio: stima del suo BP
          const est = h => { let bp = 0; h.def.levels.forEach(l => { if (mine.cores >= l.core) bp = l.bp; }); return bp; };
          if (bestH && g.bp(mine) <= g.bp(theirs) && est(bestH) > g.bp(theirs)) {
            const saved = this.choose; this.choose = async (gg, pp, pr, options) => { const i = options.indexOf(bestH); return i >= 0 ? i : 0; };
            try { await g.play(pid, c); } finally { this.choose = saved; }
            return;
          }
          continue;
        }
        const acts = c.def.effects.find(e => e.trigger === 'flash').actions;
        let use = false, target = null;
        for (const a of acts) {
          if (defending && a.do === 'destroy' && (a.maxBP != null ? g.bp(attacker) <= a.maxBP : attacker.def.cost <= a.maxCost)) { use = true; target = attacker; }
          if (defending && a.do === 'weaken' && (g.bp(attacker) <= a.bp || (blocker && g.bp(attacker) - a.bp < g.bp(blocker) && g.bp(attacker) >= g.bp(blocker)))) { use = true; target = attacker; }
          if (defending && a.do === 'coreShoot' && attacker.cores <= a.n) { use = true; target = attacker; }
          if (defending && a.do === 'barrier' && !blocker && (g.damageOf(attacker) >= 2 || p.life <= 4)) { use = true; }
          if (defending && a.do === 'destroyAll' && g.bp(attacker) <= a.maxBP) { use = true; }
          if (defending && a.do === 'weaken' && a.target === 'all' && g.bp(attacker) <= a.bp) { use = true; }
          if (!defending && a.do === 'rally' && !blocker && attacker.exhausted && (!a.maxCost || attacker.def.cost <= a.maxCost)) { use = true; target = attacker; }
          if (defending && a.do === 'exhaust' && (level === 'hard' || level === 'expert') && !blocker && g.P(pid).life <= g.symbolCount(attacker)) { use = false; }
          if (a.do === 'boost' && blocker) {
            const mine = defending ? blocker : attacker, theirs = defending ? attacker : blocker;
            if (g.bp(mine) <= g.bp(theirs) && g.bp(mine) + a.bp > g.bp(theirs)) { use = true; target = mine; }
          }
          if (!defending && (level === 'hard' || level === 'expert') && blocker && (a.do === 'destroy' || a.do === 'weaken') && g.bp(blocker) >= g.bp(attacker) &&
              (a.do === 'weaken' ? g.bp(blocker) - a.bp < g.bp(attacker) : g.bp(blocker) <= a.maxBP)) { use = true; target = blocker; }
        }
        if (use) {
          const saved = this.choose;
          this.choose = async (gg, pp, pr, options) => { const i = options.indexOf(target); return i >= 0 ? i : saved.call(this, gg, pp, pr, options, false, {}); };
          try { await g.play(pid, c); } finally { this.choose = saved; }
          return;
        }
      }
    },
    // IA difficile ed esperta: attacca con gli spiriti che nessun bloccante può battere, tiene abbastanza difensori
    // per la minaccia del turno dopo e sfrutta i colpi letali; con margine se ha più spiriti dell'avversario
    async rollAttack(g, pid, atk, K) {
      const opts = [null, ...atk];
      let best = null, bestV = -1;
      for (const o of opts) {
        let v = 0;
        for (let k = 0; k < K; k++) {
          const c = g.cloneFor(pid);
          if (o) { const cc = c.P(pid).field.find(x => x.uid === o.uid); await c.attack(pid, cc); if (c.winner == null) await c.ctrl[pid].attack(c, pid); }
          if (c.winner == null) await c.endPhase(pid);
          v += c.winner != null ? (c.winner === pid ? 1 : 0) : await c.rollout(pid);
        }
        v /= K; if (o == null) v += .02; // a parità si preferisce non rischiare
        if (v > bestV) { bestV = v; best = o; }
      }
      return best;
    },
    pickAttack(g, pid, atk, S) {
      const o = g.opp(pid), T = AI_T, op = g.P(o), me = g.P(pid);
      const blockers = g.spirits(o).filter(c => !c.exhausted && g.level(c) > 0);
      const dmgSorted = [...atk].sort((x, y) => g.damageOf(y) - g.damageOf(x) || g.bp(y) - g.bp(x));
      const free = atk.length - blockers.length;
      if (free > 0 && op.life <= dmgSorted.slice(0, free).reduce((s, c) => s + g.damageOf(c), 0)) return dmgSorted[0];
      // minaccia del turno avversario: tutti i suoi spiriti (più uno nuovo stimato)
      const oppSp = g.spirits(o).filter(c => g.level(c) > 0);
      const threat = oppSp.reduce((s, c) => s + g.damageOf(c), 0) + (T.newThreat ?? 1);
      const myDef = g.spirits(pid).filter(c => !c.exhausted && g.level(c) > 0);
      const margin = (T.margin ?? 1) + Math.max(0, S.c);
      const needDef = me.life > threat + margin ? 0 : Math.min(oppSp.length, myDef.length);
      if (myDef.length - 1 < needDef && !(me.life > threat)) {
        // poche vite: attacca solo se l'avversario è più vicino alla sconfitta
        if (op.life > me.life || atk.length < 2) return null;
      }
      const beats = (b, a) => g.bp(b) > g.bp(a) || (g.bp(b) === g.bp(a) && (T.tieSafe ? false : true));
      const safe = atk.filter(a => !blockers.some(b => beats(b, a)));
      const clash = atk.find(a => g.hasKw(a, 'clash') && blockers.length && blockers.every(b => g.bp(b) < g.bp(a)));
      if (clash && myDef.length - 1 >= needDef) return clash;
      if (safe.length && myDef.length - 1 >= needDef) return safe.sort((x, y) => g.damageOf(y) - g.damageOf(x) || g.bp(y) - g.bp(x))[0];
      // più attaccanti che bloccanti: si manda il più debole per esaurire i bloccanti
      if (T.swarm !== false && atk.length > blockers.length + (T.swarmGap ?? 1) && myDef.length - 1 >= needDef) return atk[atk.length - 1];
      return null;
    },
    async attack(g, pid) {
      const o = g.opp(pid), S = this.st(g, pid), SMART = (level === 'hard' || level === 'expert') || level === 'expert';
      for (let guard = 0; guard < 12; guard++) {
        const atk = g.spirits(pid).filter(c => g.canAttack(pid, c)).sort((a, b) => g.bp(b) - g.bp(a));
        if (!atk.length) return;
        if (level === 'easy') { if (R() < 0.7) { await g.attack(pid, atk[Math.floor(R() * atk.length)]); if (g.winner != null) return; continue; } return; }
        if (SMART && ROLL[level] && !g.sim) { const ch = await this.rollAttack(g, pid, atk, ROLL[level]); if (!ch) return; await g.attack(pid, ch); if (g.winner != null) return; continue; }
        if (SMART && AI_T.pick) { const ch = this.pickAttack(g, pid, atk, S); if (!ch) return; await g.attack(pid, ch); if (g.winner != null) return; continue; }
        const blockers = g.spirits(o).filter(c => !c.exhausted && g.level(c) > 0);
        const maxB = blockers.reduce((m, c) => Math.max(m, g.bp(c)), 0);
        const a = atk[0];
        const lethal = atk.length > blockers.length && g.P(o).life <= atk.slice(0, atk.length - blockers.length).reduce((s, c) => s + g.damageOf(c), 0);
        const threat = g.spirits(o).filter(c => g.level(c) > 0).reduce((s, c) => s + g.damageOf(c), 0);
        const minB = blockers.reduce((m, c) => Math.min(m, g.bp(c)), Infinity);
        const clashA = atk.find(c => g.hasKw(c, 'clash') && g.bp(c) > minB && g.bp(c) >= maxB);
        if (clashA) { await g.attack(pid, clashA); if (g.winner != null) return; continue; }
        const myLife = g.P(pid).life, untappedAfter = atk.length - 1;
        // margine di prudenza: l'avversario può evocare altri spiriti nel suo turno
        const keep = Math.max(0, ((level === 'hard' || level === 'expert') ? 1 : 0) + AI_CAUTION + S.c);
        const safe = myLife > threat + keep || untappedAfter >= g.spirits(o).length;
        if (lethal || (safe && (g.bp(a) + S.slack > maxB || atk.length > blockers.length + 1))) await g.attack(pid, a); else return;
        if (g.winner != null) return;
      }
    },
  };
  return ai;
}
const AI = makeAI('normal');

if (typeof module !== 'undefined') module.exports = { MAX_HAND, MAX_SPIRITS, Game, AI, makeAI, aiStyleFor, COLORS, TYPE_IT, TRIGGER_IT, RARITY_IT, effectText, cardTexts, fmtBP, colorsOf };
