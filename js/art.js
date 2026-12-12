// ===== Illustrazioni originali in stile anime da gioco di carte, generate in SVG =====
const PAL = {
  red:    { bg1: '#3a0a06', bg2: '#c8381a', main: '#ec4a2c', dark: '#8a1c12', light: '#ffb85c', eye: '#ffe94a', acc: '#ffd23f', fx: '#ff8a2a' },
  purple: { bg1: '#120626', bg2: '#4c2290', main: '#9256e6', dark: '#3e1a74', light: '#dcc0ff', eye: '#6dffd0', acc: '#c4ff5a', fx: '#b47bff' },
  green:  { bg1: '#071d0e', bg2: '#2a7a3c', main: '#43b85e', dark: '#1a5a2a', light: '#c6f58a', eye: '#ffe14a', acc: '#e9ff7a', fx: '#9be86a' },
  white:  { bg1: '#1c2740', bg2: '#7f9cc4', main: '#e6eef8', dark: '#8698b4', light: '#ffffff', eye: '#3fd8ff', acc: '#7ae8ff', fx: '#bfefff' },
  yellow: { bg1: '#3a2504', bg2: '#e0a21a', main: '#f8cf48', dark: '#a8700e', light: '#fff6c8', eye: '#ff6a2a', acc: '#ffffff', fx: '#fff0a0' },
  blue:   { bg1: '#03122e', bg2: '#1a62c0', main: '#2f86ec', dark: '#0f3a80', light: '#9ad8ff', eye: '#ffd84a', acc: '#5af0ff', fx: '#7fd8ff' },
};
const OL = '#150b22'; // colore del contorno
// v23.7: contorni più marcati, come nei disegni dell'anime
const O = (w = 2) => `stroke="${OL}" stroke-width="${(w * 1.35).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"`;
function seeded(str) {
  let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  // rimescola bene il seme: stringhe simili danno numeri molto diversi già dal primo valore
  h ^= h >>> 16; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16;
  let a = h >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];

// ---------- definizioni comuni (gradienti con ombra netta, tipica del cel shading) ----------
function defs(g, P) {
  const cel = (id, a, b, c, stop = .58) => `<linearGradient id="${g}${id}" x1="0" y1="0" x2=".55" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".3" stop-color="${b}"/><stop offset="${stop}" stop-color="${b}"/><stop offset="${stop}" stop-color="${c}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  return `<defs>
    <linearGradient id="${g}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.bg1}"/><stop offset=".75" stop-color="${P.bg2}"/><stop offset="1" stop-color="${P.bg1}"/></linearGradient>
    <radialGradient id="${g}gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${P.light}" stop-opacity=".75"/><stop offset=".5" stop-color="${P.fx}" stop-opacity=".25"/><stop offset="1" stop-color="${P.fx}" stop-opacity="0"/></radialGradient>
    <radialGradient id="${g}vg" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
    ${cel('m', P.light, P.main, P.dark)}${cel('d', P.main, P.dark, P.bg1)}${cel('b', '#fffdf0', P.light, P.main, .62)}
    ${cel('s', '#ffe2c8', '#f6cfae', '#d89a7c', .6)}${cel('s2', '#f6d2ae', '#dfab80', '#b07a52', .6)}${cel('s3', '#d2a07a', '#a8764e', '#74482e', .6)}${cel('s4', '#fff0f4', '#f4dce4', '#c8a8b8', .6)}${cel('me', '#ffffff', '#cfd8e6', '#7f8ea8', .55)}${cel('go', '#fff6c0', '#ffd34d', '#b8860b', .55)}
    <linearGradient id="${g}wm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.light}" stop-opacity=".95"/><stop offset=".5" stop-color="${P.main}" stop-opacity=".9"/><stop offset="1" stop-color="${P.dark}" stop-opacity=".95"/></linearGradient>
    <linearGradient id="${g}fx" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${P.fx}" stop-opacity="0"/><stop offset=".5" stop-color="${P.fx}" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity=".95"/></linearGradient>
  </defs>`;
}

// ---------- sfondi ----------
function background(def, P, r, g, o = {}) {
  const c = def.color; let s = `<rect width="200" height="140" fill="url(#${g}bg)"/>`;
  // raggi e linee di velocità
  const rays = Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2 + r(); return `<path d="M100 74 L${100 + Math.cos(a) * 160} ${74 + Math.sin(a) * 160} L${100 + Math.cos(a + .09) * 160} ${74 + Math.sin(a + .09) * 160}Z" fill="${P.light}" opacity="${.05 + r() * .06}"/>`; }).join('');
  s += rays;
  if (!o.noScene) {
  if (c === 'red') s += `<path d="M0 140 L0 104 L26 84 L40 96 L62 70 L80 92 L100 80 L124 100 L150 74 L172 92 L200 82 V140Z" fill="${P.bg1}" opacity=".85"/><path d="M62 70 L70 80 L56 82Z M150 74 L158 86 L144 84Z" fill="${P.fx}" opacity=".8"/>` + Array.from({ length: 18 }, () => `<circle cx="${r() * 200}" cy="${r() * 120}" r="${.6 + r() * 1.8}" fill="${pick(r, [P.acc, P.fx, '#fff'])}" opacity="${.5 + r() * .5}"/>`).join('');
  if (c === 'purple') s += `<circle cx="${148 + r() * 30}" cy="30" r="20" fill="#f4eaff"/><circle cx="${158 + r() * 30}" cy="25" r="18" fill="${P.bg1}"/>` + Array.from({ length: 4 }, (_, i) => `<path d="M${-20 + i * 60} ${100 + r() * 20} q30 -14 60 0 t60 0" stroke="${P.light}" stroke-width="10" fill="none" opacity=".12"/>`).join('') + Array.from({ length: 16 }, () => `<circle cx="${r() * 200}" cy="${r() * 80}" r="${.5 + r() * 1.2}" fill="#fff" opacity="${.4 + r() * .6}"/>`).join('');
  if (c === 'green') s += `<path d="M0 140 Q10 60 26 140Z M178 140 Q186 50 200 140Z" fill="${P.dark}"/><path d="M0 120 Q100 100 200 122 V140 H0Z" fill="${P.dark}" opacity=".8"/>` + Array.from({ length: 14 }, () => { const x = r() * 200, y = r() * 110, a = r() * 180; return `<path d="M${x} ${y} q5 -6 10 0 q-5 6 -10 0Z" transform="rotate(${a} ${x} ${y})" fill="${pick(r, [P.light, P.acc, P.main])}" opacity=".7"/>`; }).join('');
  if (c === 'white') s += `<path d="M0 140 L0 112 L34 80 L52 100 L84 66 L112 102 L140 78 L168 100 L200 86 V140Z" fill="#f4f9ff" opacity=".85"/><path d="M84 66 L92 80 L80 86Z M34 80 L40 92 L30 92Z" fill="${P.dark}" opacity=".6"/>` + Array.from({ length: 18 }, () => { const x = r() * 200, y = r() * 110, k = 1 + r() * 2; return `<path d="M${x - k} ${y}h${k * 2}M${x} ${y - k}v${k * 2}" stroke="#fff" stroke-width=".9" opacity=".8"/>`; }).join('');
  if (c === 'yellow') s += `<circle cx="100" cy="60" r="44" fill="#fff8d0" opacity=".35"/>` + Array.from({ length: 5 }, (_, i) => `<ellipse cx="${20 + i * 42 + r() * 10}" cy="${112 + r() * 10}" rx="${26 + r() * 10}" ry="10" fill="#fffbe6" opacity=".75"/>`).join('') + Array.from({ length: 14 }, () => `<path d="M${r() * 200} ${r() * 100} l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5Z" fill="#fff" opacity="${.5 + r() * .5}"/>`).join('');
  if (c === 'blue') s += `<path d="M0 108 Q25 98 50 108 T100 108 T150 108 T200 108 V140 H0Z" fill="${P.dark}"/><path d="M0 118 Q25 110 50 118 T100 118 T150 118 T200 118" stroke="${P.light}" stroke-width="2" fill="none" opacity=".6"/>` + Array.from({ length: 14 }, () => `<circle cx="${r() * 200}" cy="${r() * 105}" r="${1 + r() * 3}" fill="none" stroke="${P.light}" stroke-width=".8" opacity=".55"/>`).join('');
  }
  if (o.speed) s += Array.from({ length: 10 }, () => { const y = 10 + r() * 120, x = r() * 60; return `<path d="M${x} ${y}h${30 + r() * 50}" stroke="#fff" stroke-width="${.6 + r()}" opacity=".35"/>`; }).join('');
  if (def.colors && def.colors[1]) { const Q = PAL[def.colors[1]]; s += `<path d="M130 0 L200 0 L200 140 L70 140Z" fill="${Q.bg2}" opacity=".45"/><path d="M130 0 L70 140" stroke="${Q.light}" stroke-width="2" opacity=".6"/>`; }
  s += `<ellipse cx="100" cy="72" rx="86" ry="64" fill="url(#${g}gl)"/>`;
  return s;
}
const shadow = (w = 50, x = 100) => `<ellipse cx="${x}" cy="125" rx="${w}" ry="6.5" fill="#000" opacity=".4"/>`;
// occhio anime: mandorla con iride, pupilla e due riflessi
function eye(x, y, s, col, o = {}) {
  const w = 5.5 * s, h = (o.round ? 5.5 : 3.6) * s, ang = o.angry ? -14 : 0;
  return `<g transform="rotate(${ang} ${x} ${y})"><path d="M${x - w} ${y} Q${x} ${y - h * 1.5} ${x + w} ${y - h * .3} Q${x} ${y + h * 1.2} ${x - w} ${y}Z" class="keep" fill="#fff" ${O(1.2)}/>
    <ellipse cx="${x + w * .15}" cy="${y - h * .2}" rx="${w * .55}" ry="${h * .95}" fill="${col}"/><ellipse cx="${x + w * .15}" cy="${y - h * .1}" rx="${o.slit ? w * .12 : w * .28}" ry="${h * .7}" fill="${OL}"/>
    <circle cx="${x + w * .35}" cy="${y - h * .55}" r="${w * .2}" fill="#fff"/><circle cx="${x - w * .05}" cy="${y + h * .25}" r="${w * .1}" fill="#fff" opacity=".8"/></g>`;
}
const sparkle = (x, y, k, c = '#fff') => { x = +x; y = +y; k = +k; const q = v => +v.toFixed(2); return `<path d="M${q(x)} ${q(y - k)}L${q(x + k * .25)} ${q(y - k * .25)}L${q(x + k)} ${q(y)}L${q(x + k * .25)} ${q(y + k * .25)}L${q(x)} ${q(y + k)}L${q(x - k * .25)} ${q(y + k * .25)}L${q(x - k)} ${q(y)}L${q(x - k * .25)} ${q(y - k * .25)}Z" fill="${c}"/>`; };

// ---------- modelli ----------
const DRAW = {
  dragon(r, P, g, o) {
    const m = `url(#${g}m)`, belly = `url(#${g}b)`, pose = o.pose || pick(r, ['stand', 'fly', 'roar']);
    const headType = o.headType || pick(r, ['horned', 'crest', 'beak', 'twin']);
    const wingType = o.wingless ? 'none' : (o.wingType || pick(r, ['bat', 'bat', 'feather']));
    const build = pick(r, [[.88, 1], [1, 1], [1.14, 1.06]]), tailTip = pick(r, ['spade', 'flame', 'spikes']);
    const hornL = 14 + r() * 10, spikes = 4 + Math.floor(r() * 3);
    const wing = (back) => {
      const up = pose === 'fly' ? -10 : 0, dx = back ? -14 : 0, dy = back ? -4 : 6, k = back ? .8 : .9;
      const pts = [[0, 0], [-34, -50 + up], [-52, -40 + up], [-66, -18 + up / 2], [-58, 8], [-6, 14]];
      const P2 = pts.map(([x, y]) => `${x} ${y}`);
      const mem = `M${P2[0]} L${P2[1]} Q-44 ${-30 + up} ${P2[2]} Q-56 ${-24 + up} ${P2[3]} Q-56 -4 ${P2[4]} Q-30 4 ${P2[5]}Z`;
      const bones = `M0 0 L${P2[1]} M0 2 L${P2[2]} M0 4 L${P2[3]} M0 6 L${P2[4]}`;
      if (wingType === 'none') return '';
      if (wingType === 'feather') return `<g transform="translate(${100 + dx} ${68 + dy}) scale(${k})" opacity="${back ? .85 : 1}">${[0, 1, 2, 3, 4, 5].map(i => { const a = -150 + i * 22 + (pose === 'fly' ? -10 : 0), L = 58 - i * 5; const x2 = Math.cos(a * Math.PI / 180) * L, y2 = Math.sin(a * Math.PI / 180) * L; return `<path d="M0 0 Q${x2 * .5 - 6} ${y2 * .5 - 6} ${x2} ${y2} Q${x2 * .6 + 6} ${y2 * .6 + 6} 0 4Z" fill="${i % 2 ? `url(#${g}wm)` : `url(#${g}b)`}" ${O(1.4)}/>`; }).join('')}</g>`;
      return `<g transform="translate(${100 + dx} ${68 + dy}) scale(${k})" opacity="${back ? .85 : 1}"><path d="${mem}" fill="url(#${g}wm)" ${O(2)}/><path d="${bones}" stroke="${P.dark}" stroke-width="2.4" fill="none"/><path d="${bones}" stroke="${P.light}" stroke-width=".8" fill="none" opacity=".8"/><circle cx="${pts[1][0]}" cy="${pts[1][1]}" r="2.2" fill="${P.light}" ${O(1)}/></g>`;
    };
    const fire = pose === 'roar' ? `<path d="M156 30 Q186 18 198 6 Q196 24 186 30 Q200 30 204 26 Q192 44 160 40Z" fill="url(#${g}fx)" opacity=".95"/>` : '';
    const mouth = pose === 'roar' ? `<path d="M140 44 L162 34 L164 40 L146 52Z" fill="#3a0a14" ${O(1.5)}/><path d="M146 42 l3 4 3 -5 3 4 3 -5" stroke="#fff" stroke-width="1.4" fill="none"/>` : `<path d="M146 46 Q156 46 162 42" ${O(1.4)} fill="none"/><path d="M150 46 l2 3 2 -3" fill="#fff" ${O(.8)}/>`;
    const hornsH = headType === 'horned' ? `<path d="M134 30 Q122 ${30 - hornL} ${108 - hornL / 2} ${18 - hornL / 2} Q126 20 130 32Z" fill="${P.light}" ${O(1.6)}/><path d="M142 28 Q138 ${18 - hornL / 2} ${128 - hornL / 3} ${8 - hornL / 2} Q144 16 146 28Z" fill="${P.light}" ${O(1.6)}/>`
      : headType === 'crest' ? [0, 1, 2, 3].map(i => `<path d="M${128 + i * 5} ${32 - i} L${112 + i * 4} ${16 - i * 3} L${122 + i * 5} ${18 - i * 2}Z" fill="url(#${g}wm)" ${O(1.2)}/>`).join('') + `<path d="M126 48 L110 52 L120 44Z" fill="url(#${g}wm)" ${O(1.2)}/>`
      : headType === 'twin' ? `<path d="M140 28 Q150 10 170 6 Q158 16 146 30Z M132 30 Q138 12 156 4 Q146 16 138 32Z" fill="url(#${g}go)" ${O(1.4)}/>`
      : `<path d="M132 28 Q146 20 160 26 L156 32 Q144 28 134 34Z" fill="url(#${g}me)" ${O(1.4)}/><path d="M130 30 L118 14 L134 24Z" fill="${P.light}" ${O(1.4)}/>`;
    const snout = headType === 'beak' ? `<path d="M126 50 Q118 34 132 28 Q146 24 156 32 L166 42 Q160 48 150 50 Q134 58 126 50Z" fill="${m}" ${O()}/>`
      : `<path d="M126 50 Q118 34 132 28 Q146 22 160 30 L168 38 Q170 44 164 46 L148 52 Q134 58 126 50Z" fill="${m}" ${O()}/>`;
    const head = `<g transform="${pose === 'roar' ? 'rotate(-14 130 48)' : ''}">${snout}${hornsH}
      <path d="M128 46 Q126 54 120 56" ${O(1.4)} fill="none"/>${eye(146, 36, .8, P.eye, { slit: true, angry: true })}<circle cx="163" cy="38" r="1.2" fill="${OL}"/>${mouth}</g>`;
    const tip = tailTip === 'spade' ? `<path d="M12 92 l-8 -10 12 0 l-2 -8 8 12Z" fill="${P.light}" ${O(1.4)}/>` : tailTip === 'flame' ? `<path d="M14 92 Q-2 84 4 70 Q8 80 14 80 Q10 72 18 66 Q20 80 20 90Z" fill="url(#${g}fx)" ${O(1.2)}/>` : `<path d="M18 94 l-4 -10 6 6 2 -10 4 12Z M30 97 l-2 -9 6 7Z" fill="${P.light}" ${O(1.2)}/>`;
    const spk = Array.from({ length: spikes }, (_, i) => { const x = 82 + i * 9, y = 66 - Math.sin(i / spikes * Math.PI) * 8; return `<path d="M${x} ${y} l4 -9 4 9Z" fill="${P.light}" ${O(1.2)}/>`; }).join('');
    const scales = Array.from({ length: 4 }, (_, i) => `<path d="M${90 + i * 2} ${80 + i * 8} q10 4 20 0" stroke="${P.dark}" stroke-width="1.4" fill="none" opacity=".7"/>`).join('');
    const legs = pose === 'fly'
      ? `<path d="M84 104 Q78 112 86 116 L94 112Z" fill="${m}" ${O()}/><path d="M118 100 Q124 110 116 114 L110 108Z" fill="${m}" ${O()}/>`
      : `<path d="M80 98 Q70 112 76 122 L92 122 Q90 112 94 104Z" fill="${m}" ${O()}/><path d="M74 122 l-3 3 M80 122 l-1 4 M86 122 l1 4" ${O(2)}/>
         <path d="M116 98 Q126 108 122 122 L110 122 Q112 112 106 104Z" fill="${m}" ${O()}/><path d="M112 122 l-1 4 M118 122 l1 4 M123 121 l3 3" ${O(2)}/>`;
    const body = `<g transform="${pose === 'fly' ? 'rotate(-10 100 90) translate(0 -10)' : ''}">
      <path d="M78 100 Q50 116 28 106 Q16 102 12 92 Q22 98 30 96 Q46 92 66 90Z" fill="${m}" ${O()}/>${tip}
      ${wing(true)}${spk}
      <g transform="translate(100 92) scale(${build[0]} ${build[1]}) translate(-100 -92)"><path d="M70 96 Q70 66 100 62 Q122 60 130 74 Q134 96 122 110 Q100 120 80 112 Q70 106 70 96Z" fill="${m}" ${O()}/>
      <path d="M100 70 Q122 72 124 92 Q118 108 100 110 Q94 92 100 70Z" fill="${belly}" ${O(1.2)}/>${scales}${o.armored ? `<path d="M78 76 Q90 68 102 70 L100 86 Q88 86 78 90Z" fill="url(#${g}me)" ${O(1.3)}/>` : ''}</g>
      <path d="M112 74 Q122 60 128 48" stroke="${OL}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M112 74 Q122 60 128 48" stroke="${m}" stroke-width="12" fill="none" stroke-linecap="round"/>
      ${wing(false)}${legs}${head}${fire}</g>`;
    return shadow(48) + body;
  },
  beast(r, P, g, o) {
    const m = `url(#${g}m)`, pose = o.pose || pick(r, ['stand', 'pounce', 'stand']);
    const sp = o.species || pick(r, ['wolf', 'cat']);
    const S = { // proporzioni per specie: corpo [rx, ry], lunghezza zampe, muso, orecchie, coda
      wolf: { bw: 1, bh: 1, leg: 1, snout: 1.25, ears: 'point', tail: 'bushy' }, cat: { bw: .95, bh: .9, leg: .95, snout: .7, ears: 'point', tail: 'long', whisk: true },
      bear: { bw: 1.18, bh: 1.3, leg: .8, snout: .85, ears: 'round', tail: 'stub' }, boar: { bw: 1.15, bh: 1.15, leg: .75, snout: 1.15, ears: 'small', tail: 'curl' },
      deer: { bw: .9, bh: .85, leg: 1.3, snout: 1.05, ears: 'leaf', tail: 'stub' }, lion: { bw: 1.08, bh: 1.05, leg: 1, snout: .9, ears: 'round', tail: 'tuft' },
      rhino: { bw: 1.25, bh: 1.25, leg: .8, snout: 1.2, ears: 'small', tail: 'stub' }, seal: { bw: 1.1, bh: 1, leg: .3, snout: .7, ears: 'none', tail: 'fin' },
    }[sp] || {};
    const tilt = pose === 'pounce' ? 'rotate(-8 100 96)' : '';
    const L = 26 * S.leg, footY = 122;
    const leg = (x, front, back) => { const top = 96 - (S.leg - 1) * 8; const fill = back ? `url(#${g}d)` : m;
      return pose === 'pounce' && front && !back ? `<path d="M${x} 92 Q${x + 18} 100 ${x + 28} 110 L${x + 22} 116 Q${x + 8} 108 ${x - 6} 102Z" fill="${fill}" ${O()}/>`
        : `<path d="M${x - 5} ${top} L${x - 4} ${footY} L${x + 6} ${footY} L${x + 6} ${top}Z" fill="${fill}" ${O()}/><path d="M${x - 5} ${footY} q5 3 11 0" ${O(1.2)} fill="none"/>`; };
    const bodyT = `translate(100 90) scale(${S.bw} ${S.bh}) translate(-100 -90)`;
    const ears = S.ears === 'round' ? `<circle cx="126" cy="48" r="6" fill="${m}" ${O(1.5)}/><circle cx="148" cy="46" r="6" fill="${m}" ${O(1.5)}/><circle cx="126" cy="48" r="3" fill="#ffb3c6"/>`
      : S.ears === 'small' ? `<path d="M128 50 L126 42 L134 47Z M146 48 L150 40 L152 50Z" fill="${m}" ${O(1.4)}/>`
      : S.ears === 'leaf' ? `<path d="M126 52 Q110 40 114 34 Q126 40 130 50Z M150 50 Q166 38 164 32 Q150 38 146 48Z" fill="${m}" ${O(1.4)}/>`
      : S.ears === 'none' ? ''
      : `<path d="M122 56 L118 34 L132 48Z M142 48 L152 30 L152 52Z" fill="${m}" ${O(1.6)}/><path d="M124 52 L122 40 L129 49Z" fill="#ffb3c6"/>`;
    const sn = S.snout || 1;
    const head = `<g transform="translate(140 62) scale(1.22) translate(-140 -62)">${o.mane || sp === 'lion' ? Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2; return `<path d="M136 62 L${136 + Math.cos(a) * 26} ${62 + Math.sin(a) * 24} L${136 + Math.cos(a + .28) * 16} ${62 + Math.sin(a + .28) * 15}Z" fill="${i % 2 ? P.dark : P.main}" ${O(1.2)}/>`; }).join('') : ''}
      ${ears}<path d="M120 62 Q118 46 136 44 Q154 44 156 60 L${156 + 10 * sn} 66 Q${158 + 10 * sn} 74 ${148 + 10 * sn} 76 L140 78 Q122 76 120 62Z" fill="${m}" ${O()}/>
      <path d="M${150 + (sn - 1) * 6} 66 Q${158 + 8 * sn} 64 ${164 + 8 * (sn - 1)} 68 Q${162 + 8 * (sn - 1)} 74 ${154 + 8 * (sn - 1)} 75 Q${148 + (sn - 1) * 6} 74 ${150 + (sn - 1) * 6} 66Z" fill="url(#${g}b)" ${O(1.2)}/><ellipse cx="${164 + 9 * (sn - 1)}" cy="67" rx="2.4" ry="1.8" fill="${OL}"/>
      <path d="M152 75 Q156 79 160 75" ${O(1.2)} fill="none"/>${S.whisk ? `<path d="M156 70 l14 -3 M156 72 l14 2" stroke="#fff" stroke-width=".9"/>` : ''}
      ${o.tusk || sp === 'boar' ? `<path d="M150 74 q-4 8 2 12 q0 -6 4 -10Z" fill="#fff" ${O(1.2)}/>` : ''}
      ${eye(140, 58, .85, P.eye, { angry: sp !== 'seal' && sp !== 'deer', round: sp === 'seal' || sp === 'deer' })}
      ${o.antlers || sp === 'deer' ? `<path d="M132 46 Q124 30 118 20 M126 32 L116 30 M146 44 Q152 28 160 18 M152 30 L162 30" stroke="${OL}" stroke-width="5" fill="none"/><path d="M132 46 Q124 30 118 20 M126 32 L116 30 M146 44 Q152 28 160 18 M152 30 L162 30" stroke="${P.light}" stroke-width="2.6" fill="none"/>` : ''}
      ${o.unicorn || sp === 'rhino' ? `<path d="M${sp === 'rhino' ? 162 : 154} ${sp === 'rhino' ? 62 : 56} L${sp === 'rhino' ? 172 : 176} ${sp === 'rhino' ? 40 : 34} L${sp === 'rhino' ? 168 : 160} ${sp === 'rhino' ? 66 : 60}Z" fill="url(#${g}go)" ${O(1.4)}/>` : ''}</g>`;
    const tails = { bushy: `<path d="M66 88 Q40 84 34 62 Q46 66 52 60 Q56 74 68 78Z" fill="${m}" ${O()}/><path d="M34 62 q4 4 10 2" stroke="${P.light}" stroke-width="2" fill="none"/>`,
      long: `<path d="M66 88 Q40 86 38 60 Q42 54 46 60 Q46 78 66 80" fill="none" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M66 88 Q40 86 38 60" fill="none" stroke="${P.main}" stroke-width="5" stroke-linecap="round"/>`,
      tuft: `<path d="M66 88 Q44 90 40 72" fill="none" stroke="${OL}" stroke-width="6"/><path d="M66 88 Q44 90 40 72" fill="none" stroke="${P.main}" stroke-width="3.5"/><path d="M40 72 l-6 -8 10 2 2 -8 2 12Z" fill="${P.dark}" ${O(1.2)}/>`,
      curl: `<path d="M66 86 q-10 -4 -8 -12 q6 0 4 6" fill="none" ${O(2.4)}/>`, stub: `<path d="M66 84 q-8 -4 -6 -10 q6 2 8 8Z" fill="${m}" ${O(1.4)}/>`,
      fin: `<path d="M66 92 Q44 96 34 84 L38 100 Q50 104 66 100Z" fill="${m}" ${O()}/>` };
    const fur = Array.from({ length: 5 }, (_, i) => `<path d="M${120 + i * 3} ${78 + i * 4} l6 2 -4 3" fill="url(#${g}b)" ${O(1)}/>`).join('');
    const stripes = r() < .4 ? Array.from({ length: 4 }, (_, i) => `<path d="M${82 + i * 12} 72 q4 8 0 16" stroke="${P.dark}" stroke-width="3" fill="none" opacity=".75"/>`).join('') : '';
    return shadow(54 * S.bw) + `<g transform="${tilt}">${tails[S.tail] || tails.stub}${leg(112, false, true)}${leg(90, false, true)}
      <g transform="${bodyT}"><path d="M66 90 Q66 70 96 70 Q124 68 134 80 Q140 96 126 104 Q100 112 78 106 Q66 100 66 90Z" fill="${m}" ${O()}/>
      <path d="M78 84 Q98 78 118 82" stroke="${P.light}" stroke-width="2" fill="none" opacity=".7"/>${stripes}${o.metal ? `<path d="M80 76 h40 M84 92 h36" stroke="${P.dark}" stroke-width="1.4"/>${[0, 1, 2].map(i => `<circle cx="${88 + i * 12}" cy="84" r="1.6" fill="${P.light}" ${O(.6)}/>`).join('')}` : ''}${fur}</g>
      ${leg(126, true)}${leg(76, true)}${head}</g>`;
  },
  bird(r, P, g, o) {
    const m = `url(#${g}m)`, pose = o.pose || pick(r, ['spread', 'dive']);
    const feathers = side => {
      const s = side < 0 ? 'translate(200 0) scale(-1 1)' : '';
      const rows = [0, 1, 2].map(row => Array.from({ length: 6 - row }, (_, i) => {
        const x = 108 + i * 12 + row * 4, y = 64 - i * (pose === 'dive' ? 2 : 6) + row * 10, len = 22 - row * 5;
        return o.bat ? '' : `<path d="M${x} ${y} q${len * .5} ${-len * .2} ${len} ${len * .3} q${-len * .5} ${len * .15} ${-len} ${-len * .3}Z" fill="${row === 0 ? `url(#${g}wm)` : row === 1 ? m : `url(#${g}b)`}" ${O(1.2)} transform="rotate(${-10 - i * 6} ${x} ${y})"/>`;
      }).join('')).reverse().join('');
      const bat = o.bat ? `<path d="M104 70 L150 34 L156 50 L172 42 L166 62 L184 60 L168 80 Q140 78 108 84Z" fill="url(#${g}wm)" ${O(1.8)}/><path d="M104 72 L150 34 M106 76 L166 62 M106 80 L168 80" stroke="${P.dark}" stroke-width="1.4"/>` : '';
      return `<g transform="${s}">${bat}${rows}</g>`;
    };
    const tail = o.flame ? `<path d="M92 104 Q80 126 90 138 Q94 124 100 120 Q106 124 110 138 Q120 126 108 104Z" fill="url(#${g}fx)" ${O(1.2)}/>` : `<path d="M92 104 L84 128 L96 120 L100 132 L104 120 L116 128 L108 104Z" fill="${m}" ${O(1.4)}/>`;
    return shadow(30) + `<g transform="${pose === 'dive' ? 'rotate(10 100 80)' : ''}">${feathers(1)}${feathers(-1)}${tail}
      <path d="M86 80 Q86 60 100 58 Q114 60 114 80 Q114 102 100 108 Q86 102 86 80Z" fill="${m}" ${O()}/>
      <path d="M93 76 Q100 70 107 76 Q108 96 100 102 Q92 96 93 76Z" fill="url(#${g}b)" ${O(1)}/>${Array.from({ length: 4 }, (_, i) => `<path d="M95 ${80 + i * 5} q5 3 10 0" stroke="${P.main}" stroke-width="1" fill="none"/>`).join('')}
      <circle cx="100" cy="52" r="13" fill="${m}" ${O()}/>${o.crest !== false ? `<path d="M96 40 Q92 24 102 18 Q100 28 106 30 Q108 22 116 20 Q110 32 106 42Z" fill="${o.flame ? `url(#${g}fx)` : P.light}" ${O(1.4)}/>` : ''}
      <path d="M98 54 L110 58 L98 62Z" fill="url(#${g}go)" ${O(1.2)}/>${eye(94, 50, .65, P.eye, { angry: !o.cute })}${eye(106, 49, .55, P.eye, { angry: !o.cute })}
      <path d="M92 108 l-3 10 M96 108 l0 10 M104 108 l0 10 M108 108 l3 10" stroke="url(#${g}go)" stroke-width="2.2"/></g>`;
  },
  humanoid(r, P, g, o) {
    const pose = o.pose || pick(r, ['stand', 'action']), act = pose === 'action';
    const s = o.big ? 1.15 : o.small ? .82 : 1;
    const cloth = `url(#${g}m)`, dark = `url(#${g}d)`, skin = o.skull ? '#efe9dc' : o.robot ? `url(#${g}me)` : `url(#${g}s)`;
    const HAIRS = ['#2a1a14', '#6b3a1a', '#c97a2a', '#f2d27a', '#e8e8f0', '#3a5aa8', '#a83a5a', '#2a7a5a', '#7a3aa8', '#1a1a2a'];
    const hair = o.hair || pick(r, HAIRS);
    const hstyle = o.hstyle || (o.longHair ? pick(r, ['long', 'pony', 'twin']) : pick(r, ['spiky', 'bob', 'short', 'long', 'pony', 'twin']));
    const outfit = o.robe ? 'robe' : o.armor ? 'armor' : pick(r, ['tunic', 'coat', 'armor', 'tunic']);
    if (outfit === 'armor') o = Object.assign({}, o, { armor: true });
    const cape = o.cape !== false ? `<path d="M86 52 Q60 80 ${act ? 52 : 64} 122 L100 112 L136 122 Q${act ? 150 : 140} 80 114 52Z" fill="${dark}" ${O()}/><path d="M86 56 Q70 84 70 116" stroke="${P.light}" stroke-width="1" fill="none" opacity=".5"/>` : '';
    const wings = o.wings ? `<g>${[-1, 1].map(d => `<path d="M${100 + d * 10} 58 Q${100 + d * 54} 20 ${100 + d * 72} 34 Q${100 + d * 60} 44 ${100 + d * 70} 54 Q${100 + d * 58} 60 ${100 + d * 64} 72 Q${100 + d * 40} 74 ${100 + d * 12} 76Z" fill="#fff" ${O(1.6)}/>${[0, 1, 2].map(k => `<path d="M${100 + d * (24 + k * 14)} ${66 - k * 6} q${d * 8} -6 ${d * 14} -2" stroke="${P.light}" stroke-width="1.2" fill="none"/>`).join('')}`).join('')}</g>` : '';
    const weapon = o.weapon === 'scythe' ? `<path d="M140 ${act ? 10 : 22} L132 124" stroke="${OL}" stroke-width="5"/><path d="M140 ${act ? 10 : 22} L132 124" stroke="#9a7a5a" stroke-width="3"/><path d="M140 ${act ? 12 : 24} Q170 16 178 44 Q164 30 141 32Z" fill="url(#${g}me)" ${O(1.6)}/>`
      : o.weapon === 'staff' ? `<path d="M138 ${act ? 14 : 26} L134 124" stroke="${OL}" stroke-width="5"/><path d="M138 ${act ? 14 : 26} L134 124" stroke="url(#${g}go)" stroke-width="3"/><circle cx="138" cy="${act ? 12 : 24}" r="7" fill="${P.acc}" ${O(1.6)}/><circle cx="136" cy="${act ? 10 : 22}" r="2" fill="#fff"/>${sparkle(146, act ? 6 : 18, 5)}`
      : o.weapon === 'katana' ? `<path d="M126 92 L${act ? 172 : 160} ${act ? 18 : 30}" stroke="${OL}" stroke-width="5"/><path d="M126 92 L${act ? 172 : 160} ${act ? 18 : 30}" stroke="url(#${g}me)" stroke-width="3"/><path d="M124 96 L134 86" stroke="${P.dark}" stroke-width="6"/>`
      : o.weapon === 'none' ? ''
      : `<path d="M134 ${act ? 6 : 26} L140 ${act ? 6 : 26} L140 96 L134 96Z" fill="url(#${g}me)" ${O(1.6)}/><path d="M126 96 h22" stroke="url(#${g}go)" stroke-width="6" ${O(0)}/><path d="M126 96 h22" ${O(1.2)} fill="none"/><path d="M137 98 v12" stroke="${P.dark}" stroke-width="5"/>`;
    const face = o.skull
      ? `<path d="M86 40 Q86 22 100 22 Q114 22 114 40 Q114 50 108 52 L106 58 H94 L92 52 Q86 50 86 40Z" fill="${skin}" ${O()}/><ellipse cx="94" cy="40" rx="4" ry="5" fill="${OL}"/><ellipse cx="106" cy="40" rx="4" ry="5" fill="${OL}"/><circle cx="94" cy="40" r="1.8" fill="${P.eye}"/><circle cx="106" cy="40" r="1.8" fill="${P.eye}"/><path d="M96 54 v4 M100 54 v4 M104 54 v4" ${O(1)}/>`
      : o.robot
      ? `<path d="M86 42 Q86 24 100 24 Q114 24 114 42 L110 54 H90Z" fill="${skin}" ${O()}/><path d="M88 38 H112 L110 46 H90Z" fill="${P.bg1}" ${O(1.2)}/><path d="M91 42 H109" stroke="${P.eye}" stroke-width="2.4"/><path d="M100 24 L92 12 L100 18 L108 12Z" fill="url(#${g}go)" ${O(1.2)}/>`
      : `<path d="M87 38 Q87 22 100 22 Q113 22 113 38 Q113 50 100 56 Q87 50 87 38Z" fill="${skin}" ${O()}/>
         ${eye(94, 40, .62, o.eyeCol || P.eye, { round: !o.angry, angry: o.angry })}${eye(106, 40, .62, o.eyeCol || P.eye, { round: !o.angry, angry: o.angry })}
         <path d="M98 49 Q100 ${o.angry ? 48 : 51} 102 49" ${O(1)} fill="none"/>
         ${{
           spiky: `<path d="M84 38 L76 24 L88 26 L86 10 L96 20 L100 4 L106 18 L116 8 L114 26 L126 22 L116 38 L112 28 L106 34 L100 24 L94 34 L88 28Z" fill="${hair}" ${O(1.6)}/>`,
           bob: `<path d="M84 44 Q80 14 100 14 Q120 14 116 44 L112 32 Q100 26 88 32Z" fill="${hair}" ${O(1.6)}/>`,
           short: `<path d="M84 36 Q82 16 100 14 Q120 14 117 38 L114 30 L110 36 L106 26 L100 34 L94 26 L90 36 L86 30Z" fill="${hair}" ${O(1.6)}/>`,
           long: `<path d="M86 32 Q76 56 80 76 L90 58Z M114 32 Q124 56 120 76 L110 58Z" fill="${hair}" ${O(1.4)}/><path d="M84 36 Q82 16 100 14 Q120 14 117 38 L112 28 L104 32 L98 24 L92 32 L88 28Z" fill="${hair}" ${O(1.6)}/>`,
           pony: `<path d="M114 24 Q134 26 132 50 Q128 40 116 34Z" fill="${hair}" ${O(1.4)}/><path d="M84 36 Q82 16 100 14 Q120 14 117 38 L112 28 L104 32 L98 24 L92 32 L88 28Z" fill="${hair}" ${O(1.6)}/><circle cx="116" cy="26" r="2.4" fill="${P.acc}" ${O(.8)}/>`,
           twin: `<path d="M86 26 Q66 30 70 56 Q76 44 86 36Z M114 26 Q134 30 130 56 Q124 44 114 36Z" fill="${hair}" ${O(1.4)}/><path d="M84 36 Q82 16 100 14 Q120 14 117 38 L112 28 L104 32 L98 24 L92 32 L88 28Z" fill="${hair}" ${O(1.6)}/>`,
         }[hstyle]}
         <path d="M92 20 Q100 16 108 20" stroke="#fff" stroke-width="1.4" fill="none" opacity=".6"/>`;
    const hat = o.hat === 'witch' ? `<path d="M80 26 Q98 22 120 26 L104 -6 Q96 6 80 26Z" fill="${dark}" ${O(1.6)}/><path d="M74 26 Q100 18 126 26 Q100 32 74 26Z" fill="${dark}" ${O(1.6)}/><path d="M86 24 Q100 20 114 24" stroke="${P.acc}" stroke-width="2.4"/>`
      : o.hat === 'pirate' ? `<path d="M76 26 Q100 4 124 26 Q100 20 76 26Z" fill="#2a1a2a" ${O(1.6)}/><circle cx="100" cy="18" r="3" fill="#fff" ${O(.8)}/>`
      : o.hat === 'crown' ? `<path d="M88 22 L90 8 L95 16 L100 4 L105 16 L110 8 L112 22Z" fill="url(#${g}go)" ${O(1.4)}/><circle cx="100" cy="12" r="1.8" fill="${P.eye}"/>`
      : o.hat === 'helm' ? `<path d="M85 36 Q84 16 100 14 Q116 16 115 36 L110 30 H90Z" fill="url(#${g}me)" ${O(1.6)}/><path d="M100 14 L100 4 L104 10Z" fill="${P.main}" ${O(1)}/><path d="M90 30 H110" stroke="${P.dark}" stroke-width="1.2"/>`
      : '';
    const halo = o.halo ? `<ellipse cx="100" cy="10" rx="14" ry="4" fill="none" stroke="#fff6a8" stroke-width="3"/><ellipse cx="100" cy="10" rx="14" ry="4" fill="none" stroke="${OL}" stroke-width=".8"/>` : '';
    const coat = outfit === 'coat' ? `<path d="M82 60 L74 112 L92 106 L100 80 L108 106 L126 112 L118 60Z" fill="${dark}" ${O()}/>` : '';
    const torso = `${coat}<path d="M84 58 Q100 52 116 58 L120 94 Q100 100 80 94Z" fill="${cloth}" ${O()}/>${outfit === 'tunic' ? `<path d="M86 80 H114" stroke="url(#${g}go)" stroke-width="3"/>` : ''}${outfit === 'coat' ? `<path d="M100 58 V96" ${O(1.2)}/><circle cx="104" cy="70" r="1.4" fill="url(#${g}go)"/><circle cx="104" cy="80" r="1.4" fill="url(#${g}go)"/>` : ''}
      ${o.armor ? `<path d="M86 60 Q100 56 114 60 L112 76 Q100 80 88 76Z" fill="url(#${g}me)" ${O(1.4)}/><circle cx="100" cy="68" r="3" fill="${P.eye}" ${O(1)}/>` : `<path d="M100 56 L94 70 L100 76 L106 70Z" fill="${P.light}" ${O(1.2)}/>`}
      <path d="M80 94 Q100 100 120 94 L122 98 Q100 104 78 98Z" fill="url(#${g}go)" ${O(1.2)}/>
      <path d="M80 58 Q74 52 80 50 Q90 50 92 58Z M120 58 Q126 52 120 50 Q110 50 108 58Z" fill="${o.armor ? `url(#${g}me)` : dark}" ${O(1.4)}/>`;
    const arms = `<path d="M82 60 Q72 74 ${act ? 66 : 74} ${act ? 70 : 92}" stroke="${OL}" stroke-width="10" fill="none"/><path d="M82 60 Q72 74 ${act ? 66 : 74} ${act ? 70 : 92}" stroke="${o.armor ? P.main : P.dark}" stroke-width="7" fill="none"/><circle cx="${act ? 66 : 74}" cy="${act ? 70 : 92}" r="4" fill="${skin}" ${O(1.2)}/>
      <path d="M118 60 Q130 ${act ? 50 : 74} 136 ${act ? 40 : 90}" stroke="${OL}" stroke-width="10" fill="none"/><path d="M118 60 Q130 ${act ? 50 : 74} 136 ${act ? 40 : 90}" stroke="${o.armor ? P.main : P.dark}" stroke-width="7" fill="none"/><circle cx="136" cy="${act ? 40 : 90}" r="4" fill="${skin}" ${O(1.2)}/>`;
    const legs = o.robe ? `<path d="M80 96 Q74 112 70 124 H130 Q126 112 120 96Z" fill="${cloth}" ${O()}/><path d="M90 100 L86 124 M100 100 V124 M110 100 L114 124" stroke="${P.dark}" stroke-width="1.2" opacity=".7"/>`
      : `<path d="M84 98 L${act ? 76 : 84} 124 H96 L100 104 L104 124 H116 L${act ? 124 : 116} 98Z" fill="${dark}" ${O()}/><path d="M${act ? 74 : 82} 118 H96 V126 H${act ? 72 : 80}Z M104 118 H118 L${act ? 128 : 120} 126 H104Z" fill="url(#${g}me)" ${O(1.2)}/>`;
    const fxl = act ? `<path d="M30 40 L60 54 M24 70 L58 72 M30 100 L62 90" stroke="${P.fx}" stroke-width="2" opacity=".7"/>` : '';
    return shadow(36) + `<g transform="translate(100 124) scale(${s}) translate(-100 -124)">${fxl}${wings}${cape}${legs}${torso}${weapon}${arms}<path d="M96 52 h8 v6 h-8Z" fill="${skin}"/>${face}${hat}${halo}</g>`;
  },
  ghost(r, P, g, o) {
    const m = `url(#${g}m)`;
    const wisps = Array.from({ length: 5 }, () => { const x = 40 + r() * 120, y = 30 + r() * 80; return `<path d="M${x} ${y} q-4 -8 2 -14 q-1 8 5 10 q-2 4 -7 4Z" fill="${P.acc}" opacity=".7"/>`; }).join('');
    return `<ellipse cx="100" cy="126" rx="30" ry="5" fill="#000" opacity=".3"/>${wisps}
      <path d="M68 74 Q64 30 100 26 Q136 30 132 74 Q134 96 146 112 Q128 108 120 118 Q112 104 100 120 Q90 104 80 118 Q72 108 56 110 Q70 96 68 74Z" fill="${m}" ${O()}/>
      <path d="M78 52 Q82 36 98 34" stroke="#fff" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>
      ${o.horns ? `<path d="M80 40 Q64 26 70 8 Q76 24 88 32Z M120 40 Q136 26 130 8 Q124 24 112 32Z" fill="url(#${g}d)" ${O(1.6)}/>` : ''}
      <path d="M68 70 Q52 72 46 86 L52 84 L50 92 L58 84 L58 92 Q64 80 72 80Z M132 70 Q148 72 154 86 L148 84 L150 92 L142 84 L142 92 Q136 80 128 80Z" fill="${m}" ${O(1.6)}/>
      ${eye(89, 60, .95, P.eye, { angry: true })}${eye(111, 60, .95, P.eye, { angry: true })}
      <path d="M88 76 Q100 ${86 + r() * 4} 112 76 Q100 80 88 76Z" fill="#2a0a2a" ${O(1.4)}/><path d="M92 77 l2 4 2 -3 M104 78 l2 3 2 -4" stroke="#fff" stroke-width="1.2" fill="none"/>
      ${o.chains ? `<path d="M64 88 Q54 110 70 124 M136 88 Q146 110 130 124" stroke="#c8c8d8" stroke-width="3" stroke-dasharray="5 3" fill="none"/>` : ''}
      ${o.lantern ? `<path d="M152 50 v14" ${O(1.2)}/><path d="M146 64 h12 l-2 18 h-8Z" fill="${P.acc}" ${O(1.4)}/><circle cx="152" cy="72" r="4" fill="#fff"/><circle cx="152" cy="72" r="12" fill="${P.acc}" opacity=".25"/>` : ''}`;
  },
  insect(r, P, g, o) {
    const m = `url(#${g}m)`;
    const legs = [0, 1, 2].map(i => `<path d="M${92 + i * 12} 96 L${82 + i * 10} 108 L${76 + i * 12} 124 M${92 + i * 12} 96 L${104 + i * 12} 110 L${108 + i * 14} 124" stroke="${OL}" stroke-width="4.5" fill="none"/><path d="M${92 + i * 12} 96 L${82 + i * 10} 108 L${76 + i * 12} 124 M${92 + i * 12} 96 L${104 + i * 12} 110 L${108 + i * 14} 124" stroke="${P.dark}" stroke-width="2.4" fill="none"/>`).join('');
    const wings = o.wings ? `<path d="M100 72 Q80 30 46 34 Q60 58 98 78Z M104 72 Q120 26 156 28 Q146 56 106 78Z" fill="#e8f8ff" opacity=".55" ${O(1.2)}/><path d="M100 72 Q78 46 52 38 M104 72 Q124 44 150 32" stroke="${P.light}" stroke-width=".9" fill="none"/>` : '';
    const abd = o.shell
      ? `<path d="M74 88 Q74 62 104 60 Q140 62 140 90 Q136 108 104 110 Q76 108 74 88Z" fill="${m}" ${O()}/><path d="M106 60 V110" ${O(1.6)}/>${[[90, 78], [120, 78], [88, 96], [122, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${P.bg1}" ${O(1)}/>`).join('')}<path d="M84 70 Q96 64 102 66" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/>`
      : `<path d="M106 86 Q108 70 130 70 Q160 72 164 88 Q160 104 132 106 Q110 104 106 86Z" fill="${m}" ${O()}/>${[0, 1, 2, 3].map(i => `<path d="M${120 + i * 10} 72 Q${116 + i * 10} 88 ${120 + i * 10} 104" stroke="${o.stripes ? OL : P.dark}" stroke-width="${o.stripes ? 3.5 : 1.4}" fill="none"/>`).join('')}<path d="M122 76 Q140 72 152 80" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>
         <path d="M84 84 Q86 72 100 72 Q112 74 112 86 Q110 98 98 98 Q86 98 84 84Z" fill="url(#${g}d)" ${O()}/>`;
    const head = `<path d="M60 76 Q62 60 76 60 Q90 62 90 76 Q88 90 76 90 Q62 90 60 76Z" fill="${m}" ${O()}/>
      ${eye(70, 72, .85, P.eye, { round: true })}<path d="M60 84 Q52 88 54 96 L60 92 Z M66 88 Q62 96 66 100 L70 92Z" fill="${P.light}" ${O(1.2)}/>
      <path d="M68 62 Q58 40 44 36 M78 60 Q80 38 92 30" ${O(1.6)} fill="none"/><circle cx="44" cy="36" r="2.4" fill="${P.acc}" ${O(1)}/><circle cx="92" cy="30" r="2.4" fill="${P.acc}" ${O(1)}/>
      ${o.horn ? `<path d="M66 62 Q56 34 70 22 Q70 40 78 58Z" fill="url(#${g}go)" ${O(1.4)}/>` : ''}`;
    const blades = o.blades ? `<path d="M80 82 L58 50 L66 48 L86 76Z M86 86 L70 46 L78 46 L92 80Z" fill="url(#${g}me)" ${O(1.4)}/>` : '';
    return shadow(46) + legs + wings + abd + blades + head;
  },
  plant(r, P, g, o) {
    const leaf = (x, y, k, a) => `<path d="M${x} ${y} q${k} ${-k * .8} ${k * 2} 0 q${-k} ${k * .8} ${-k * 2} 0Z" fill="url(#${g}m)" ${O(1.2)} transform="rotate(${a} ${x} ${y})"/>`;
    const crown = Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2; return leaf(100 + Math.cos(a) * 30, 42 + Math.sin(a) * 22, 10 + r() * 4, a * 57); }).join('');
    return shadow(48) + `<path d="M78 124 Q82 98 90 80 M122 124 Q118 98 110 80" stroke="${OL}" stroke-width="13" fill="none"/><path d="M78 124 Q82 98 90 80 M122 124 Q118 98 110 80" stroke="#7a4f2a" stroke-width="10" fill="none"/>
      <path d="M86 124 Q84 90 88 58 Q100 50 112 58 Q116 90 114 124Z" fill="#8a5a30" ${O()}/>${[0, 1, 2, 3].map(i => `<path d="M${90 + i * 6} 64 q-2 26 1 56" stroke="#5a3418" stroke-width="1.4" fill="none"/>`).join('')}
      <path d="M88 70 Q60 62 46 44 M112 70 Q140 62 154 44" stroke="${OL}" stroke-width="8" fill="none"/><path d="M88 70 Q60 62 46 44 M112 70 Q140 62 154 44" stroke="#8a5a30" stroke-width="5.5" fill="none"/>
      <ellipse cx="100" cy="42" rx="36" ry="26" fill="url(#${g}d)" ${O()}/>${crown}${leaf(40, 44, 9, -30)}${leaf(150, 40, 9, 30)}
      ${o.flower ? [[86, 34], [114, 30], [100, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${P.acc}" ${O(1)}/><circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('') : ''}
      ${eye(94, 84, .8, P.eye, { angry: true })}${eye(108, 84, .8, P.eye, { angry: true })}<path d="M93 98 Q100 104 108 98 Q100 100 93 98Z" fill="#3a2010" ${O(1)}/>`;
  },
  machine(r, P, g, o) {
    const me = `url(#${g}me)`, m = `url(#${g}m)`, round = o.round;
    const headK = round ? 'dome' : (o.headK || pick(r, ['visor', 'mono', 'fin']));
    const tall = pick(r, [.9, 1, 1.12]), treads = o.treads, stripeCol = pick(r, [P.acc, P.eye, '#ff5a3d', '#ffd34d']);
    const arm = (x, flip) => `<path d="M${x} 60 h${flip * 18} v14 h${-flip * 18}Z" fill="${m}" ${O()}/><path d="M${x + flip * 4} 74 h${flip * 12} v22 h${-flip * 12}Z" fill="${me}" ${O()}/><path d="M${x + flip * 2} 96 h${flip * 16} v8 h${-flip * 16}Z" fill="${m}" ${O()}/>`;
    const cannon = o.cannon ? `<path d="M128 70 h46 v12 h-46Z" fill="${me}" ${O()}/><path d="M170 66 h8 v20 h-8Z" fill="${m}" ${O(1.4)}/><circle cx="182" cy="76" r="5" fill="${P.acc}" opacity=".9"/><circle cx="182" cy="76" r="10" fill="${P.acc}" opacity=".3"/>` : arm(126, 1);
    const shield = o.shield ? `<path d="M44 56 h26 v34 q-13 16 -26 0Z" fill="${m}" ${O()}/><path d="M57 60 v34 M48 70 h18" stroke="${P.light}" stroke-width="2"/>` : arm(74, -1);
    const head = headK === 'dome'
      ? `<path d="M80 46 Q80 22 100 22 Q120 22 120 46 Z" fill="${m}" ${O()}/><path d="M84 36 h32 v8 h-32Z" fill="${P.bg1}" ${O(1.2)}/>${eye(93, 40, .55, P.eye, { round: true })}${eye(107, 40, .55, P.eye, { round: true })}`
      : headK === 'mono'
      ? `<path d="M84 46 L82 30 Q100 18 118 30 L116 46Z" fill="${m}" ${O()}/><circle cx="100" cy="36" r="8" fill="${P.bg1}" ${O(1.4)}/><circle cx="100" cy="36" r="4.5" fill="${P.eye}"/><circle cx="98" cy="34" r="1.5" fill="#fff"/><path d="M82 30 L74 22 M118 30 L126 22" ${O(2.4)}/>`
      : headK === 'fin'
      ? `<path d="M84 46 L86 26 H114 L116 46Z" fill="${m}" ${O()}/><path d="M100 26 L100 4 L110 26Z" fill="${stripeCol}" ${O(1.2)}/><path d="M88 34 H112 V40 H88Z" fill="${P.bg1}" ${O(1)}/>${eye(94, 37, .45, P.eye, { round: true })}${eye(106, 37, .45, P.eye, { round: true })}`
      : `<path d="M82 46 L84 26 Q100 18 116 26 L118 46Z" fill="${m}" ${O()}/><path d="M86 34 H114 L112 42 H88Z" fill="${P.bg1}" ${O(1.2)}/><path d="M89 38 H111" stroke="${P.eye}" stroke-width="2.6"/><path d="M100 22 L86 8 L98 18 L100 14 L102 18 L114 8Z" fill="url(#${g}go)" ${O(1.2)}/>`;
    const bolts = Array.from({ length: 6 }, (_, i) => `<circle cx="${84 + (i % 3) * 16}" cy="${i < 3 ? 56 : 92}" r="1.6" fill="${P.light}" ${O(.6)}/>`).join('');
    return shadow(50) + `<g transform="translate(100 124) scale(1 ${tall}) translate(-100 -124)">${cannon}${shield}<path d="M76 52 h48 l4 44 h-56Z" fill="${me}" ${O()}/><path d="M84 60 h32 v22 h-32Z" fill="${m}" ${O(1.4)}/>
      <circle cx="100" cy="71" r="7" fill="${P.bg1}" ${O(1.2)}/><circle cx="100" cy="71" r="4" fill="${P.acc}"/><circle cx="100" cy="71" r="10" fill="${P.acc}" opacity=".25"/>${bolts}
      <path d="M80 54 Q70 46 76 40 Q86 40 90 52Z M120 54 Q130 46 124 40 Q114 40 110 52Z" fill="${m}" ${O(1.4)}/>${head}
      ${treads ? `<path d="M64 102 h72 q10 0 10 11 q0 11 -10 11 h-72 q-10 0 -10 -11 q0 -11 10 -11Z" fill="${P.dark}" ${O()}/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${68 + i * 16}" cy="113" r="5" fill="${me}" ${O(1.2)}/>`).join('')}` : `<path d="M80 96 h16 v14 h-16Z M104 96 h16 v14 h-16Z" fill="${m}" ${O()}/><path d="M76 110 h22 v14 h-22Z M102 110 h22 v14 h-22Z" fill="${me}" ${O()}/>`}
      <path d="M76 ${86} h52" stroke="${stripeCol}" stroke-width="3" opacity=".85"/>
      <path d="M78 60 Q90 56 96 58" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/></g>`;
  },
  golem(r, P, g, o) {
    const m = `url(#${g}m)`;
    const rock = (x, y, w, h) => `<path d="M${x} ${y + h * .3} L${x + w * .2} ${y} L${x + w * .8} ${y + h * .05} L${x + w} ${y + h * .45} L${x + w * .8} ${y + h} L${x + w * .15} ${y + h * .95}Z" fill="${m}" ${O()}/><path d="M${x + w * .25} ${y + h * .2} L${x + w * .5} ${y + h * .5}" stroke="${P.light}" stroke-width="1.4" opacity=".8"/>`;
    return shadow(54) + rock(48, 54, 30, 40) + rock(122, 54, 30, 40) + rock(66, 48, 68, 58) + rock(70, 100, 24, 24) + rock(106, 100, 24, 24) + rock(78, 20, 44, 34)
      + `${eye(92, 36, .8, P.eye, { angry: true })}${eye(108, 36, .8, P.eye, { angry: true })}<path d="M88 72 L100 64 L112 72 L100 82Z" fill="${P.acc}" ${O(1.4)}/><circle cx="100" cy="72" r="14" fill="${P.acc}" opacity=".25"/>`
      + Array.from({ length: 4 }, () => sparkle(60 + r() * 80, 30 + r() * 70, 3)).join('');
  },
  sea(r, P, g, o) {
    const m = `url(#${g}m)`;
    if (o.kind === 'crab') return shadow(50) + [0, 1, 2].map(i => `<path d="M${74 - i * 6} ${98 + i * 4} l-16 6 l-6 14 M${126 + i * 6} ${98 + i * 4} l16 6 l6 14" stroke="${OL}" stroke-width="5" fill="none"/><path d="M${74 - i * 6} ${98 + i * 4} l-16 6 l-6 14 M${126 + i * 6} ${98 + i * 4} l16 6 l6 14" stroke="${P.main}" stroke-width="3" fill="none"/>`).join('')
      + `<path d="M72 84 Q56 70 46 74 L40 52 Q54 40 66 50 L56 58 Q66 64 76 76Z M128 84 Q144 70 154 74 L160 52 Q146 40 134 50 L144 58 Q134 64 124 76Z" fill="${m}" ${O()}/>
         <path d="M66 92 Q66 70 100 68 Q134 70 134 92 Q130 110 100 110 Q70 110 66 92Z" fill="${m}" ${O()}/><path d="M78 80 Q96 72 112 76" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6"/>
         ${[0, 1, 2].map(i => `<circle cx="${86 + i * 14}" cy="98" r="2" fill="${P.dark}"/>`).join('')}<path d="M90 70 v-12 M110 70 v-12" ${O(2)}/>${eye(90, 56, .7, P.eye, { round: true })}${eye(110, 56, .7, P.eye, { round: true })}`;
    if (o.kind === 'tentacle') return shadow(50) + Array.from({ length: 6 }, (_, i) => { const x = 74 + i * 10, ex = 30 + i * 28 + r() * 8; return `<path d="M${x} 92 Q${x + (ex - x) * .3} 126 ${ex} ${108 + r() * 14}" stroke="${OL}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M${x} 92 Q${x + (ex - x) * .3} 126 ${ex} ${108 + r() * 14}" stroke="${P.main}" stroke-width="7" fill="none" stroke-linecap="round"/>${[.4, .6, .8].map(t => `<circle cx="${x + (ex - x) * t}" cy="${92 + 26 * Math.sin(t * Math.PI) + (t > .6 ? 10 : 0)}" r="1.4" fill="${P.light}"/>`).join('')}`; }).join('')
      + `<path d="M66 94 Q60 30 100 24 Q140 30 134 94 Q100 104 66 94Z" fill="${m}" ${O()}/>${o.jelly ? `<path d="M66 94 Q60 30 100 24 Q140 30 134 94" fill="#fff" opacity=".18"/>` : ''}<path d="M78 46 Q86 32 100 30" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>
         ${eye(88, 70, 1.05, P.eye, { angry: true })}${eye(112, 70, 1.05, P.eye, { angry: true })}${[0, 1, 2, 3].map(i => `<circle cx="${80 + i * 13}" cy="${44 + (i % 2) * 6}" r="3" fill="${P.dark}" opacity=".6"/>`).join('')}`;
    if (o.kind === 'serpent') return shadow(56) + `<path d="M24 114 Q46 76 72 104 T120 100 T150 66 Q160 44 148 34" stroke="${OL}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M24 114 Q46 76 72 104 T120 100 T150 66 Q160 44 148 34" stroke="${P.main}" stroke-width="18" fill="none" stroke-linecap="round"/>
         <path d="M24 114 Q46 76 72 104 T120 100 T150 66" stroke="${P.light}" stroke-width="5" fill="none" opacity=".8" stroke-dasharray="2 5"/>
         ${[[60, 88], [100, 102], [138, 80]].map(([x, y]) => `<path d="M${x} ${y - 8} l6 -12 l4 12Z" fill="${P.light}" ${O(1.2)}/>`).join('')}
         <path d="M132 38 Q138 18 162 22 L180 32 Q182 40 174 42 L156 46 Q138 50 132 38Z" fill="${m}" ${O()}/><path d="M140 24 L136 6 L148 20Z M152 22 L156 4 L162 22Z" fill="${P.light}" ${O(1.2)}/>
         ${eye(156, 32, .75, P.eye, { slit: true, angry: true })}<path d="M162 42 l2 4 2 -4 2 4" stroke="#fff" stroke-width="1.2" fill="none"/>`;
    // pesce / squalo
    return shadow(52) + `<path d="M150 80 L184 54 L178 82 L188 110Z" fill="url(#${g}d)" ${O()}/>
      <path d="M36 82 Q56 50 110 50 Q154 52 160 82 Q154 110 110 112 Q56 112 36 82Z" fill="${m}" ${O()}/><path d="M44 88 Q70 104 110 106 Q146 104 156 88 Q140 98 110 98 Q70 98 44 88Z" fill="url(#${g}b)" ${O(1)}/>
      <path d="M96 52 L112 22 L124 54Z M100 106 L110 124 L118 108Z" fill="url(#${g}d)" ${O(1.6)}/><path d="M70 64 Q90 54 110 56" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6"/>
      ${[0, 1, 2].map(i => `<path d="M${74 + i * 5} 70 q-3 8 0 16" stroke="${P.dark}" stroke-width="1.6" fill="none"/>`).join('')}
      <path d="M40 86 L58 88 L54 92 L62 92 L58 96 L44 92Z" fill="#fff" ${O(1.2)}/>${eye(56, 74, .85, P.eye, { angry: true })}
      ${o.glow ? `<path d="M56 56 Q44 34 58 26" ${O(1.6)} fill="none"/><circle cx="58" cy="26" r="5" fill="${P.acc}" ${O(1)}/><circle cx="58" cy="26" r="11" fill="${P.acc}" opacity=".3"/>` : ''}`;
  },
  item(r, P, g, o) {
    const glow = `<circle cx="100" cy="70" r="48" fill="url(#${g}gl)"/>` + Array.from({ length: 5 }, () => sparkle(40 + r() * 120, 20 + r() * 90, 2 + r() * 3)).join('');
    const me = `url(#${g}me)`, m = `url(#${g}m)`, go = `url(#${g}go)`;
    const K = {
      trident: `<path d="M97 124 V44 h6 V124Z" fill="${go}" ${O(1.6)}/><path d="M76 60 V26 l4 -8 4 8 V54 Q100 64 116 54 V26 l4 -8 4 8 V60 Q100 76 76 60Z" fill="${me}" ${O(1.6)}/><path d="M96 50 V16 l4 -10 4 10 V50Z" fill="${me}" ${O(1.6)}/><circle cx="100" cy="62" r="4" fill="${P.acc}" ${O(1)}/>`,
      claw: [0, 1, 2].map(i => `<path d="M${74 + i * 24} 116 Q${62 + i * 24} 70 ${86 + i * 22} 22 Q${94 + i * 22} 70 ${90 + i * 24} 116Z" fill="${me}" ${O(1.6)}/><path d="M${80 + i * 24} 100 Q${74 + i * 24} 70 ${86 + i * 22} 32" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>`).join('') + `<path d="M66 108 h70 v14 h-70Z" fill="${m}" ${O(1.6)}/>`,
      cloak: `<path d="M70 28 Q100 18 130 28 L150 120 Q126 108 100 122 Q74 108 50 120Z" fill="${m}" ${O()}/><path d="M74 32 L60 116 M100 26 V118 M126 32 L140 116" stroke="${P.dark}" stroke-width="1.4" opacity=".7"/><path d="M78 30 Q100 40 122 30" stroke="${go}" stroke-width="4" fill="none"/><circle cx="100" cy="34" r="5" fill="${P.acc}" ${O(1.2)}/>`,
      armor: `<path d="M62 36 Q100 22 138 36 L132 80 Q100 120 68 80Z" fill="${m}" ${O()}/><path d="M74 44 Q100 34 126 44 L122 76 Q100 102 78 76Z" fill="${me}" ${O(1.4)}/><path d="M100 36 V104 M72 56 H128" stroke="${go}" stroke-width="3"/><circle cx="100" cy="56" r="6" fill="${P.acc}" ${O(1.2)}/>`,
      wings: [-1, 1].map(d => `<path d="M${100 + d * 4} 76 Q${100 + d * 46} 16 ${100 + d * 80} 22 Q${100 + d * 66} 40 ${100 + d * 82} 50 Q${100 + d * 64} 60 ${100 + d * 76} 74 Q${100 + d * 46} 84 ${100 + d * 4} 86Z" fill="#fff" ${O(1.6)}/>${[0, 1, 2].map(k => `<path d="M${100 + d * (30 + k * 14)} ${70 - k * 10} q${d * 10} -8 ${d * 20} -4" stroke="${P.light}" stroke-width="1.4" fill="none"/>`).join('')}`).join('') + `<circle cx="100" cy="80" r="6" fill="${P.acc}" ${O(1.2)}/>`,
      halo: `<ellipse cx="100" cy="70" rx="44" ry="16" fill="none" stroke="${OL}" stroke-width="12"/><ellipse cx="100" cy="70" rx="44" ry="16" fill="none" stroke="${go}" stroke-width="8"/><ellipse cx="100" cy="66" rx="40" ry="12" fill="none" stroke="#fff" stroke-width="1.6" opacity=".8"/>${sparkle(144, 62, 7)}${sparkle(58, 78, 5)}`,
      horn: `<path d="M60 116 Q66 50 146 22 Q108 62 94 118Z" fill="${go}" ${O()}/>${[0, 1, 2, 3].map(i => `<path d="M${70 + i * 10} ${100 - i * 18} q8 2 14 -4" stroke="${P.dark}" stroke-width="1.6" fill="none"/>`).join('')}`,
      cannon: `<path d="M50 60 h92 q8 0 8 14 q0 14 -8 14 h-92Z" fill="${me}" ${O()}/><path d="M60 60 v28 M80 60 v28" stroke="${P.dark}" stroke-width="1.6"/><circle cx="152" cy="74" r="10" fill="${P.acc}" ${O(1.4)}/><circle cx="152" cy="74" r="18" fill="${P.acc}" opacity=".3"/><path d="M70 88 l-6 30 h22 l-4 -30Z" fill="${m}" ${O()}/>`,
      anchor: `<path d="M100 30 V112 M70 90 Q100 128 130 90 M82 48 H118" stroke="${OL}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M100 30 V112 M70 90 Q100 128 130 90 M82 48 H118" stroke="${P.light}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="100" cy="24" r="8" fill="none" stroke="${OL}" stroke-width="7"/><circle cx="100" cy="24" r="8" fill="none" stroke="${P.light}" stroke-width="4"/><path d="M64 84 l6 6 l4 -10Z M136 84 l-6 6 l-4 -10Z" fill="${P.light}" ${O(1.2)}/>`,
      scythe: `<path d="M126 124 L86 22" stroke="${OL}" stroke-width="7"/><path d="M126 124 L86 22" stroke="#8a6a4a" stroke-width="4"/><path d="M88 26 Q36 16 22 58 Q50 36 94 44Z" fill="${me}" ${O(1.6)}/><path d="M86 30 Q52 26 34 46" stroke="#fff" stroke-width="1.6" fill="none"/><circle cx="90" cy="34" r="4" fill="${P.acc}" ${O(1)}/>`,
      sword: `<path d="M96 104 L96 26 L100 12 L104 26 L104 104Z" fill="${me}" ${O(1.6)}/><path d="M100 16 V100" stroke="#fff" stroke-width="1.4" opacity=".8"/><path d="M76 100 Q100 94 124 100 L124 108 Q100 104 76 108Z" fill="${go}" ${O(1.6)}/><path d="M96 108 h8 v16 h-8Z" fill="${P.dark}" ${O(1.4)}/><circle cx="100" cy="104" r="4" fill="${P.acc}" ${O(1)}/>${o.fire ? `<path d="M100 14 Q84 50 96 96 Q102 60 100 14Z" fill="url(#${g}fx)" opacity=".7"/>` : ''}`,
    };
    return glow + (K[o.kind] || K.sword);
  },
  place(r, P, g, o) {
    const m = `url(#${g}m)`, d = `url(#${g}d)`;
    const ground = `<path d="M0 112 Q100 98 200 112 V140 H0Z" fill="${d}" ${O(1.4)}/>`;
    const K = {
      volcano: `<path d="M20 122 L80 36 H120 L180 122Z" fill="${d}" ${O()}/><path d="M80 36 Q100 22 120 36 L112 58 Q104 50 100 62 Q96 50 88 58Z" fill="url(#${g}fx)" ${O(1.4)}/><path d="M100 60 Q96 90 104 122" stroke="${P.fx}" stroke-width="4" fill="none"/><path d="M90 30 Q80 8 100 -4 Q96 12 108 18" fill="#666" opacity=".5"/>`,
      tower: ground + `<path d="M82 112 L86 30 H114 L118 112Z" fill="${d}" ${O()}/><path d="M78 32 L100 0 L122 32Z" fill="${m}" ${O()}/><rect x="94" y="44" width="12" height="18" rx="6" fill="${P.acc}" ${O(1.2)}/><circle cx="100" cy="53" r="14" fill="${P.acc}" opacity=".25"/>${[0, 1, 2].map(i => `<path d="M86 ${70 + i * 14} H114" stroke="${OL}" stroke-width="1" opacity=".6"/>`).join('')}`,
      forest: ground + Array.from({ length: 6 }, (_, i) => { const x = 10 + i * 34, h = 46 + r() * 30; return `<path d="M${x} 116 L${x + 18} ${116 - h} L${x + 36} 116Z" fill="${i % 2 ? m : d}" ${O(1.4)}/><path d="M${x + 6} ${116 - h * .4} L${x + 18} ${116 - h * .7} L${x + 30} ${116 - h * .4}" stroke="${P.light}" stroke-width="1" fill="none" opacity=".6"/>`; }).join('') + Array.from({ length: 6 }, () => `<circle cx="${r() * 200}" cy="${40 + r() * 60}" r="1.6" fill="${P.acc}"/>`).join(''),
      temple: ground + `<path d="M44 48 L100 16 L156 48Z" fill="${m}" ${O()}/><path d="M48 48 H152 V56 H48Z" fill="url(#${g}go)" ${O(1.4)}/>${[0, 1, 2, 3, 4].map(i => `<path d="M${54 + i * 22} 56 h10 v52 h-10Z" fill="#fffaf0" ${O(1.2)}/>`).join('')}<path d="M40 106 H160 V114 H40Z" fill="#fffaf0" ${O(1.4)}/><circle cx="100" cy="36" r="5" fill="${P.acc}" ${O(1)}/>`,
      lighthouse: `<path d="M0 104 Q100 94 200 104 V140 H0Z" fill="${m}" ${O(1.2)}/><path d="M86 104 L92 32 H108 L114 104Z" fill="#f6f6f6" ${O()}/><path d="M89 60 h22 M90 84 h20" stroke="#e03a3a" stroke-width="8"/><path d="M90 20 h20 v12 h-20Z" fill="${P.acc}" ${O(1.4)}/><path d="M86 18 L100 8 L114 18Z" fill="${d}" ${O(1.2)}/><path d="M110 26 L200 4 V48Z" fill="${P.acc}" opacity=".25"/>`,
      graves: ground + Array.from({ length: 5 }, (_, i) => `<path d="M${22 + i * 34} 112 v-24 q12 -14 24 0 v24Z" fill="#9a9aa8" ${O(1.4)}/><path d="M${34 + i * 34} 92 v10 M${30 + i * 34} 96 h8" stroke="${OL}" stroke-width="1.4"/>`).join('') + [[50, 40], [140, 50], [100, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${P.acc}"/><circle cx="${x}" cy="${y}" r="10" fill="${P.acc}" opacity=".3"/>`).join(''),
      station: ground + `<circle cx="100" cy="58" r="30" fill="url(#${g}me)" ${O()}/><path d="M30 54 H170 V62 H30Z" fill="${m}" ${O(1.4)}/><circle cx="100" cy="58" r="12" fill="${P.bg1}" ${O(1.2)}/><circle cx="100" cy="58" r="6" fill="${P.acc}"/><path d="M30 50 v16 M170 50 v16" ${O(3)}/>`,
      glacier: `<path d="M0 120 L28 56 L58 92 L96 22 L132 84 L162 46 L200 110 V140 H0Z" fill="#f6fbff" ${O()}/><path d="M96 22 L106 62 L132 84 M28 56 L36 84" stroke="${P.dark}" stroke-width="1.4" fill="none"/><path d="M96 22 L88 50 L70 62" stroke="#fff" stroke-width="2" fill="none"/>`,
      harbor: `<path d="M0 100 Q50 92 100 100 T200 100 V140 H0Z" fill="${m}" ${O(1.2)}/><path d="M12 84 h86 v10 h-86Z" fill="#8a5a30" ${O(1.2)}/>${[0, 1, 2, 3].map(i => `<path d="M${18 + i * 24} 94 v18" ${O(3)}/>`).join('')}<path d="M118 92 h58 l-10 14 h-38Z" fill="#6a3a1a" ${O(1.4)}/><path d="M144 92 V36 L178 80Z" fill="#fff" ${O(1.4)}/><path d="M144 36 L120 72 H144" fill="#eee" ${O(1.2)}/>`,
      arena: ground + `<path d="M28 112 V62 Q100 40 172 62 V112Z" fill="${d}" ${O(1.4)}/>${Array.from({ length: 7 }, (_, i) => `<path d="M${36 + i * 20} 112 v-30 q6 -8 12 0 v30Z" fill="${P.bg1}" ${O(1)}/>`).join('')}<path d="M28 62 Q100 40 172 62" stroke="url(#${g}go)" stroke-width="4" fill="none"/>${[50, 100, 150].map(x => `<path d="M${x} 52 v-26" ${O(1.6)}/><path d="M${x} 26 l18 5 -18 6Z" fill="${P.acc}" ${O(1)}/>`).join('')}`,
      nest: ground + `<path d="M40 104 Q100 132 160 104 Q150 84 100 86 Q50 84 40 104Z" fill="#8a5a30" ${O(1.6)}/>${Array.from({ length: 9 }, (_, i) => `<path d="M${46 + i * 13} ${98 + (i % 2) * 6} l14 ${i % 2 ? -8 : 8}" stroke="#5a3a1a" stroke-width="2"/>`).join('')}${[[78, 84], [100, 80], [122, 84]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="15" fill="${P.light}" ${O(1.6)}/><path d="M${x - 6} ${y - 2} l4 4 4 -6 4 6" stroke="${P.dark}" stroke-width="1.6" fill="none"/>`).join('')}`,
      throne: ground + `<path d="M64 112 V40 L78 22 L92 38 L100 16 L108 38 L122 22 L136 40 V112Z" fill="${d}" ${O(1.6)}/><path d="M74 112 V70 H126 V112Z" fill="${m}" ${O(1.4)}/><path d="M70 70 H130 V80 H70Z" fill="url(#${g}go)" ${O(1.2)}/><circle cx="100" cy="46" r="7" fill="${P.acc}" ${O(1.4)}/><path d="M56 112 V84 H70 V112 M130 112 V84 H144 V112" fill="${m}" ${O(1.4)}/>`,
      thorns: ground + Array.from({ length: 7 }, (_, i) => { const x = 14 + i * 28; return `<path d="M${x} 116 Q${x + 18} 70 ${x + 4} ${38 + (i % 3) * 10} Q${x + 30} 74 ${x + 22} 116" stroke="${P.dark}" stroke-width="5" fill="none" stroke-linecap="round"/>${[0, 1, 2].map(k => `<path d="M${x + 8 + k * 3} ${96 - k * 18} l-7 -3 6 6Z" fill="${P.dark}"/>`).join('')}`; }).join('') + `<circle cx="70" cy="64" r="5" fill="#e04a6a" ${O(1)}/><circle cx="134" cy="56" r="5" fill="#e04a6a" ${O(1)}/>`,
      bigtree: ground + `<path d="M88 116 Q92 80 86 58 H114 Q108 80 112 116Z" fill="#7a4a24" ${O(1.6)}/><path d="M88 116 q-20 4 -30 -2 M112 116 q20 4 30 -2" stroke="#7a4a24" stroke-width="6" fill="none"/><circle cx="100" cy="42" r="36" fill="${m}" ${O(1.6)}/><circle cx="70" cy="56" r="20" fill="${d}" ${O(1.4)}/><circle cx="132" cy="54" r="22" fill="${d}" ${O(1.4)}/>${Array.from({ length: 6 }, () => `<circle cx="${70 + r() * 60}" cy="${22 + r() * 40}" r="3" fill="${P.acc}" ${O(.8)}/>`).join('')}`,
      launch: ground + `<path d="M70 112 L80 96 H120 L130 112Z" fill="url(#${g}me)" ${O(1.4)}/><path d="M92 96 V44 Q100 20 108 44 V96Z" fill="#f4f4f4" ${O(1.6)}/><path d="M92 80 l-12 16 h12Z M108 80 l12 16 h-12Z" fill="${P.acc}" ${O(1.2)}/><circle cx="100" cy="56" r="5" fill="${P.light}" ${O(1.2)}/><path d="M94 100 Q100 128 106 100" fill="url(#${g}fx)" ${O(1)}/><path d="M48 112 V60 M48 70 H92" stroke="${OL}" stroke-width="4"/>`,
      wall: `<path d="M0 112 Q100 102 200 112 V140 H0Z" fill="${d}" ${O(1.4)}/><path d="M6 112 V58 H194 V112Z" fill="#eaf6ff" ${O(1.8)}/>${Array.from({ length: 10 }, (_, i) => `<path d="M${6 + i * 19} 58 v-10 h11 v10" fill="#eaf6ff" ${O(1.4)}/>`).join('')}${Array.from({ length: 4 }, (_, i) => `<path d="M6 ${70 + i * 12} H194" stroke="${P.dark}" stroke-width="1" opacity=".5"/>`).join('')}<path d="M86 112 V84 Q100 70 114 84 V112Z" fill="${P.bg1}" ${O(1.4)}/>`,
      lab: ground + `<path d="M40 112 V78 Q100 20 160 78 V112Z" fill="url(#${g}me)" ${O(1.8)}/><path d="M60 64 Q100 30 140 64" stroke="${P.light}" stroke-width="3" fill="none" opacity=".7"/><circle cx="100" cy="80" r="14" fill="${P.acc}" ${O(1.4)}/><circle cx="100" cy="80" r="22" fill="none" stroke="${P.acc}" stroke-width="2" stroke-dasharray="4 4"/><path d="M100 34 V14 M92 18 L108 10" ${O(2)}/>`,
      library: ground + `<path d="M30 112 V40 H170 V112Z" fill="${d}" ${O(1.6)}/>${[0, 1, 2].map(row => Array.from({ length: 10 }, (_, i) => `<rect x="${36 + i * 13}" y="${46 + row * 22}" width="${9 + (i % 3)}" height="18" fill="${['#e04a4a', '#3a7ae0', '#e8b828', '#3aa655', P.acc][(i + row) % 5]}" ${O(1)}/>`).join('')).join('')}<path d="M30 40 L100 16 L170 40Z" fill="url(#${g}go)" ${O(1.6)}/>`,
      currents: `<path d="M0 0 H200 V140 H0Z" fill="${d}" opacity=".4"/>${Array.from({ length: 6 }, (_, i) => `<path d="M-10 ${30 + i * 18} q30 -16 60 0 t60 0 t60 0 t60 0" stroke="${i % 2 ? '#dff6ff' : P.light}" stroke-width="${6 - i * .6}" fill="none" ${O(0)} opacity=".85"/>`).join('')}<path d="M100 70 m-26 0 a26 26 0 1 1 52 0 a18 18 0 1 1 -36 0 a10 10 0 1 1 20 0" stroke="#fff" stroke-width="4" fill="none"/>`,
      coral: `<path d="M0 116 Q100 104 200 116 V140 H0Z" fill="#e8d6a8" ${O(1.4)}/>${Array.from({ length: 6 }, (_, i) => { const x = 18 + i * 32, c = ['#ff7a9a', '#ffb35c', '#7affc8', '#c07aff'][i % 4]; return `<path d="M${x} 116 V${84 - (i % 2) * 14} M${x} 96 l-10 -12 M${x} 92 l10 -14 M${x - 10} 84 v-8 M${x + 10} 78 v-8" stroke="${OL}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M${x} 116 V${84 - (i % 2) * 14} M${x} 96 l-10 -12 M${x} 92 l10 -14 M${x - 10} 84 v-8 M${x + 10} 78 v-8" stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none"/>`; }).join('')}${Array.from({ length: 6 }, () => `<circle cx="${r() * 200}" cy="${10 + r() * 60}" r="${2 + r() * 3}" fill="none" stroke="#dff6ff" stroke-width="1.2"/>`).join('')}`,
      trench: `<path d="M0 60 L60 64 L80 140 H0Z M200 56 L140 62 L120 140 H200Z" fill="${d}" ${O(1.6)}/><path d="M80 140 L100 70 L120 140Z" fill="${P.bg1}"/><ellipse cx="100" cy="112" rx="12" ry="18" fill="${P.acc}" opacity=".7"/><circle cx="100" cy="108" r="5" fill="#fff" opacity=".9"/>${Array.from({ length: 5 }, () => `<circle cx="${84 + r() * 32}" cy="${60 + r() * 40}" r="2" fill="#dff6ff"/>`).join('')}`,
      pit: ground + `<ellipse cx="100" cy="112" rx="70" ry="16" fill="${P.bg1}" ${O(1.6)}/><ellipse cx="100" cy="112" rx="54" ry="10" fill="#000" opacity=".5"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${56 + i * 16} ${108 + (i % 2) * 4} l12 -6 M${56 + i * 16} ${102 + (i % 2) * 4} l12 6" stroke="#f4f0e6" stroke-width="3" stroke-linecap="round"/>`).join('')}<path d="M90 90 Q90 76 100 76 Q110 76 110 90 Q110 96 104 98 V102 H96 V98 Q90 96 90 90Z" fill="#f4f0e6" ${O(1.4)}/>`,
      mausoleum: ground + `<path d="M50 112 V56 H150 V112Z" fill="${m}" ${O(1.6)}/><path d="M42 56 L100 26 L158 56Z" fill="${d}" ${O(1.6)}/><path d="M84 112 V78 Q100 64 116 78 V112Z" fill="${P.bg1}" ${O(1.4)}/><path d="M60 64 h80" stroke="${P.light}" stroke-width="2" opacity=".6"/><circle cx="100" cy="44" r="6" fill="${P.eye}" ${O(1)}/>`,
      path: ground + `<path d="M84 140 Q96 110 98 80 Q100 60 110 40 L118 40 Q110 62 108 82 Q106 112 124 140Z" fill="#c8a878" ${O(1.4)}/>${Array.from({ length: 5 }, (_, i) => `<path d="M${100 + (i % 2) * 8} ${126 - i * 18} q3 -4 6 0 q-3 4 -6 0Z" fill="#7a5a30"/>`).join('')}${Array.from({ length: 5 }, (_, i) => `<path d="M${16 + i * 12} 116 L${24 + i * 12} ${70 + i * 4} L${32 + i * 12} 116Z M${150 + i * 10} 116 L${156 + i * 10} ${74 + i * 3} L${164 + i * 10} 116Z" fill="${m}" ${O(1.2)}/>`).join('')}`,
      city: `<path d="M0 116 H200 V140 H0Z" fill="${d}" ${O(1.4)}/>${[[10, 60], [34, 40], [58, 70], [82, 28], [110, 50], [136, 36], [162, 64]].map(([x, y], i) => `<path d="M${x} 116 V${y} h${i === 3 ? 26 : 22} V116Z" fill="${i % 2 ? m : d}" ${O(1.4)}/>${i === 3 ? `<path d="M${x} ${y} L${x + 13} ${y - 18} L${x + 26} ${y}Z" fill="url(#${g}go)" ${O(1.2)}/>` : ''}${[0, 1, 2].map(k => `<rect x="${x + 6}" y="${y + 8 + k * 14}" width="4" height="6" fill="${P.acc}"/><rect x="${x + 13}" y="${y + 8 + k * 14}" width="4" height="6" fill="${P.acc}"/>`).join('')}`).join('')}`,
      factory: ground + `<path d="M24 112 V72 L56 56 V72 L88 56 V72 L120 56 V112Z" fill="url(#${g}me)" ${O(1.6)}/><path d="M132 112 V36 H150 V112Z" fill="${d}" ${O(1.4)}/><path d="M140 34 q-8 -12 4 -20 q10 -6 6 -16" stroke="#cfd8e3" stroke-width="8" fill="none" opacity=".6" stroke-linecap="round"/>${[0, 1, 2].map(i => `<circle cx="${42 + i * 30}" cy="92" r="9" fill="${P.bg1}" ${O(1.2)}/><path d="M${42 + i * 30} 83 v18 M${33 + i * 30} 92 h18" stroke="${P.acc}" stroke-width="2"/>`).join('')}`,
      meadow: `<path d="M0 92 Q60 80 120 92 T200 88 V140 H0Z" fill="${m}" ${O(1.4)}/>${Array.from({ length: 16 }, () => { const x = 6 + r() * 188, y = 96 + r() * 36, c = pick(r, ['#fff', '#ffd2f0', '#fff36b', P.acc]); return `<path d="M${x} ${y + 10} v-10" stroke="${P.dark}" stroke-width="1.4"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="${x + Math.cos(k * 1.26) * 3.2}" cy="${y + Math.sin(k * 1.26) * 3.2}" r="2.2" fill="${c}"/>`).join('')}<circle cx="${x}" cy="${y}" r="1.6" fill="#e8a020"/>`; }).join('')}${Array.from({ length: 5 }, () => `<circle cx="${r() * 200}" cy="${30 + r() * 50}" r="2" fill="#fff36b" opacity=".9"/>`).join('')}`,
      bell: ground + `<path d="M80 112 L84 40 H116 L120 112Z" fill="#fffaf0" ${O(1.6)}/><path d="M76 42 L100 10 L124 42Z" fill="url(#${g}go)" ${O(1.6)}/><path d="M88 58 Q100 46 112 58 V76 H88Z" fill="${P.bg1}" ${O(1.2)}/><path d="M92 74 Q92 60 100 58 Q108 60 108 74Z" fill="url(#${g}go)" ${O(1.2)}/><circle cx="100" cy="76" r="2.6" fill="${OL}"/><path d="M64 56 q-6 -6 0 -12 M136 56 q6 -6 0 -12" stroke="${P.light}" stroke-width="2" fill="none"/>`,
      cathedral: ground + `<path d="M40 112 V54 H160 V112Z" fill="#fffaf0" ${O(1.6)}/><path d="M40 54 L60 30 L80 54 M120 54 L140 30 L160 54" fill="url(#${g}go)" ${O(1.4)}/><path d="M76 54 L100 14 L124 54Z" fill="url(#${g}go)" ${O(1.6)}/><circle cx="100" cy="74" r="16" fill="${P.acc}" ${O(1.4)}/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M100 74 L${100 + Math.cos(k * 1.047) * 16} ${74 + Math.sin(k * 1.047) * 16}" stroke="${OL}" stroke-width="1.2"/>`).join('')}<path d="M90 112 V96 Q100 86 110 96 V112Z" fill="${P.bg1}" ${O(1.2)}/>`,
      crypt: ground + `<path d="M56 112 V80 Q100 50 144 80 V112Z" fill="${d}" ${O(1.6)}/><path d="M84 112 V92 Q100 80 116 92 V112Z" fill="#000" opacity=".6" ${O(1.2)}/><path d="M100 50 V30 M92 38 H108" ${O(3)}/><path d="M100 50 V30 M92 38 H108" stroke="${P.light}" stroke-width="2"/>${[[40, 104], [160, 104]].map(([x, y]) => `<path d="M${x - 6} ${y} v-14 q6 -8 12 0 v14Z" fill="#9a9aa8" ${O(1.2)}/>`).join('')}`,
    };
    return K[o.kind] || K.tower;
  },
  sigil(r, P, g, o) {
    const ICON = {
      destroy: `<path d="M100 44 Q78 66 88 88 Q92 76 100 78 Q108 76 112 88 Q122 66 100 44Z" fill="url(#${g}fx)" ${O(1.6)}/>`,
      coreShoot: `<path d="M88 64 Q88 50 100 50 Q112 50 112 64 Q112 72 106 74 V80 H94 V74 Q88 72 88 64Z" fill="#f4f0e6" ${O(1.6)}/><circle cx="95" cy="63" r="3.4" fill="${OL}"/><circle cx="105" cy="63" r="3.4" fill="${OL}"/>`,
      exhaust: `<path d="M84 90 Q86 58 100 50 Q114 58 116 90" stroke="${OL}" stroke-width="6" fill="none"/><path d="M84 90 Q86 58 100 50 Q114 58 116 90" stroke="${P.acc}" stroke-width="3.5" fill="none"/><path d="M100 58 q14 -6 16 6 q-12 2 -16 -6Z M100 70 q-14 -6 -16 6 q12 2 16 -6Z" fill="${P.acc}" ${O(1.2)}/>`,
      bounce: `<path d="M100 50 a18 18 0 1 1 -18 18" stroke="${OL}" stroke-width="8" fill="none"/><path d="M100 50 a18 18 0 1 1 -18 18" stroke="#fff" stroke-width="5" fill="none"/><path d="M74 62 l8 10 8 -10Z" fill="#fff" ${O(1.2)}/>`,
      boost: `<path d="M100 44 l20 22 h-12 v22 h-16 v-22 h-12Z" fill="url(#${g}go)" ${O(1.8)}/>`,
      weaken: `<path d="M100 92 l20 -22 h-12 v-22 h-16 v22 h-12Z" fill="${P.acc}" ${O(1.8)}/>`,
      draw: `<rect x="84" y="50" width="22" height="32" rx="3" fill="#fff" ${O(1.4)} transform="rotate(-12 95 66)"/><rect x="94" y="50" width="22" height="32" rx="3" fill="#fff" ${O(1.4)}/><path d="M105 58 l3 6 6 2 -6 2 -3 6 -3 -6 -6 -2 6 -2Z" fill="${P.main}"/>`,
      heal: `<path d="M100 90 l-18 -18 a10 10 0 0 1 18 -14 a10 10 0 0 1 18 14Z" fill="#ff7a92" ${O(1.8)}/><path d="M90 64 q2 -6 8 -6" stroke="#fff" stroke-width="2" fill="none"/>`,
      mill: `<path d="M78 66 q11 -12 22 0 t22 0 M78 80 q11 -12 22 0 t22 0" stroke="${OL}" stroke-width="7" fill="none"/><path d="M78 66 q11 -12 22 0 t22 0 M78 80 q11 -12 22 0 t22 0" stroke="#fff" stroke-width="4" fill="none"/>`,
      change: `<path d="M82 62 h28 l-6 -7 M118 78 h-28 l6 7" stroke="${OL}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M82 62 h28 l-6 -7 M118 78 h-28 l6 7" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
      grant: `<path d="M86 86 L112 54 M108 52 l8 -2 -2 8Z" stroke="${OL}" stroke-width="6" fill="none"/><path d="M86 86 L112 54" stroke="url(#${g}me)" stroke-width="3.5"/><path d="M84 74 l4 4 M92 82 l4 4" stroke="url(#${g}go)" stroke-width="4"/>${sparkle(114, 80, 7, '#fff36b')}`,
      revive: `<path d="M86 92 V64 Q86 52 100 52 Q114 52 114 64 V92Z" fill="#9a9aa8" ${O(1.6)}/><path d="M100 60 V84 M92 68 L100 60 L108 68" stroke="${P.light}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
      raise: `<path d="M90 66 Q90 52 100 52 Q110 52 110 66 Q110 74 104 76 V82 H96 V76 Q90 74 90 66Z" fill="#f4f0e6" ${O(1.6)}/><circle cx="96" cy="65" r="3" fill="${P.eye}"/><circle cx="104" cy="65" r="3" fill="${P.eye}"/><path d="M80 92 q20 -10 40 0" stroke="${P.light}" stroke-width="3" fill="none"/>`,
      barrier: `<path d="M74 88 Q74 50 100 46 Q126 50 126 88Z" fill="#bfefff" opacity=".55" ${O(1.8)}/><path d="M82 84 Q82 58 100 54" stroke="#fff" stroke-width="2.5" fill="none"/>`,
      smashNexus: `<path d="M90 92 L92 54 H108 L110 92Z" fill="${P.dark}" ${O(1.6)}/><path d="M100 50 L96 66 L104 70 L98 92" stroke="#fff36b" stroke-width="3" fill="none"/><path d="M86 56 l-8 -6 M114 56 l8 -6" stroke="#fff36b" stroke-width="2.5"/>`,
      rally: `<path d="M100 50 a20 20 0 1 1 -19 14" stroke="${OL}" stroke-width="7" fill="none"/><path d="M100 50 a20 20 0 1 1 -19 14" stroke="url(#${g}go)" stroke-width="4" fill="none"/><path d="M74 58 l7 10 7 -10Z" fill="url(#${g}go)" ${O(1)}/>`,
      seek: `<circle cx="96" cy="66" r="14" fill="${P.bg1}" ${O(1.8)}/><circle cx="96" cy="66" r="14" fill="url(#${g}gl)"/><path d="M106 76 L118 88" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M106 76 L118 88" stroke="url(#${g}me)" stroke-width="4" stroke-linecap="round"/>`,
      destroyAll: [[86, 78], [100, 66], [114, 78]].map(([x, y]) => `<path d="M${x} ${y - 16} Q${x - 10} ${y - 2} ${x - 4} ${y + 8} Q${x} ${y} ${x + 4} ${y + 8} Q${x + 10} ${y - 2} ${x} ${y - 16}Z" fill="url(#${g}fx)" ${O(1.4)}/>`).join(''),
      coreCharge: [[90, 74], [110, 74], [100, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="url(#${g}go)" ${O(1.4)}/><circle cx="${x - 2}" cy="${y - 3}" r="2" fill="#fff"/>`).join(''),
    };
    const runes = Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<path d="M${100 + Math.cos(a) * 48} ${70 + Math.sin(a) * 48} l${Math.cos(a + 1.5) * 4} ${Math.sin(a + 1.5) * 4}" stroke="${P.light}" stroke-width="2"/>`; }).join('');
    const pts = 6 + Math.floor(r() * 2);
    const star = Array.from({ length: pts * 2 }, (_, i) => { const a = Math.PI * i / pts - Math.PI / 2, rr = i % 2 ? 22 : 42; return `${100 + Math.cos(a) * rr},${70 + Math.sin(a) * rr}`; }).join(' ');
    return `<circle cx="100" cy="70" r="56" fill="none" stroke="${OL}" stroke-width="5"/><circle cx="100" cy="70" r="56" fill="none" stroke="${P.light}" stroke-width="2.5"/>
      <circle cx="100" cy="70" r="44" fill="none" stroke="${P.light}" stroke-width="1" stroke-dasharray="2 3"/>${runes}
      <polygon points="${star}" fill="url(#${g}m)" ${O(1.6)} opacity=".95"/><circle cx="100" cy="70" r="24" fill="${P.bg1}" ${O(1.6)}/><circle cx="100" cy="70" r="24" fill="url(#${g}gl)"/>
      ${ICON[o.act] || ''}${o.flash ? `<g transform="translate(140 6)"><path d="M14 0 L4 22 H12 L2 44 L26 16 H16 L24 0Z" fill="#fff36b" ${O(1.6)}/></g>` : ''}`;
  },
};

// ---------- scelta del modello in base a famiglia e nome ----------
function artSpec(def) {
  const n = def.name.toLowerCase(), f = (def.family || '').toLowerCase(), has = w => n.includes(w);
  if (def.type === 'magic') { const e = def.effects.find(x => x.trigger === 'main') || def.effects[0]; return ['sigil', { flash: def.effects.some(x => x.trigger === 'flash'), act: e.actions[0].do }]; }
  if (def.type === 'nexus') {
    const T = [['lanterna', 'graves'], ['nido', 'nest'], ['trono', 'throne'], ['arena', 'arena'], ['campo di battaglia', 'arena'], ['rovi', 'thorns'], ['albero', 'bigtree'], ['cuore della foresta', 'bigtree'],
      ['pista', 'launch'], ['muraglia', 'wall'], ['bastione', 'wall'], ['laboratorio', 'lab'], ['biblioteca', 'library'], ['correnti', 'currents'], ['barriera corallina', 'coral'], ['fossa abissale', 'trench'],
      ['fossa', 'pit'], ['mausoleo', 'mausoleum'], ['sentiero', 'path'], ['citt', 'city'], ['fabbrica', 'factory'], ['hangar', 'factory'], ['prato', 'meadow'], ['campanile', 'bell'], ['cattedrale', 'cathedral'],
      ['chiostro', 'cathedral'], ['cripta', 'crypt'], ['vulcano', 'volcano'], ['fortezza celeste', 'city'], ['fortezza', 'volcano'], ['altare', 'temple'], ['santuario', 'temple'], ['cimitero', 'graves'],
      ['torre', 'tower'], ['foresta', 'forest'], ['bosco', 'forest'], ['base', 'station'], ['ghiacciaio', 'glacier'], ['porto', 'harbor'], ['faro', 'lighthouse']];
    const k = (T.find(([w]) => has(w)) || [0, 'tower'])[1];
    return ['place', { kind: k }];
  }
  if (def.type === 'brave') {
    const k = has('maschera') ? 'cloak' : has('stendardo') ? 'cloak' : has('pinne') ? 'wings' : has('zoccoli') ? 'horn' : has('artigli') ? 'claw' : has('tridente') || has('arpione') ? 'trident' : has('scudo') || has('corazza') || has('elmo') ? 'armor' : has('catene') ? 'claw' : has('artiglio') ? 'claw' : has('mantello') ? 'cloak' : has('armatura') ? 'armor'
      : has('ali') ? 'wings' : has('aureola') ? 'halo' : has('corno') ? 'horn' : has('zanne') ? 'claw' : has('cannone') ? 'cannon' : has('ancora') ? 'anchor' : has('falce') ? 'scythe' : 'sword';
    return ['item', { kind: k, fire: def.color === 'red' }];
  }
  if (f === 'zodiaco') {
    const Z = { ariete: ['beast', { species: 'boar', pose: 'pounce' }], leone: ['beast', { species: 'lion', pose: 'roar' }], scorpione: ['insect', { blades: true, shell: true, horn: true }],
      capricorno: ['beast', { species: 'deer', unicorn: false }], toro: ['beast', { species: 'rhino', pose: 'stand' }], vergine: ['humanoid', { halo: true, robe: true, longHair: true, weapon: 'staff', hair: '#c8f5a0', wings: false }],
      bilancia: ['machine', { shield: true, round: true }], acquario: ['humanoid', { robot: true, weapon: 'staff', armor: true, longHair: true, hair: '#bfefff' }],
      sagittario: ['humanoid', { weapon: 'sword', armor: true, hat: 'helm', wings: true }], gemelli: ['humanoid', { robe: true, longHair: true, weapon: 'staff', hair: '#fff0b0', halo: true }],
      pesci: ['sea', { kind: 'fish', glow: true }], cancro: ['sea', { kind: 'crab' }] };
    const k = Object.keys(Z).find(w => has(w)); if (k) return Z[k];
  }
  if (has('drag') || has('viverna') || f === 'rettile') return ['dragon', { wingless: f === 'rettile' || has('germoglio'), armored: has('corazzat') || has('bicorno'), wingType: has('celeste') || has('glaciale') || has('cristallino') ? 'feather' : null, headType: has('bicorno') || has('gemello') ? 'twin' : has('marino') ? 'crest' : null }];
  if (has('pipistrello')) return ['bird', { bat: true }];
  if (f === 'guerriero') return ['humanoid', { hat: has('imperatore') ? 'crown' : 'helm', weapon: 'sword', armor: true, angry: true, wings: has('grifone') }];
  if (has('fenice') || has('grifone') || has('colomba') || has('pinguino') || has('aquila') || has('gufo') || has('corvo') || has('pulcino') || has('pegaso'))
    return ['bird', { flame: has('fenice'), cute: has('pulcino') || has('colomba') || has('pinguino') || has('gufo'), crest: !(has('pinguino') || has('pulcino')) }];
  if (has('granchio')) return ['sea', { kind: 'crab' }];
  if (has('kraken') || has('medusa') || has('polpo') || has('calamaro')) return ['sea', { kind: 'tentacle', jelly: has('medusa') }];
  if (has('serpente') || has('leviatano') || has('anguilla') || has('murena')) return ['sea', { kind: 'serpent' }];
  if (has('pesce') || has('squalo') || has('orca') || has('testuggine')) return ['sea', { kind: 'fish', glow: has('lanterna') }];
  if (f === 'insetto') return ['insect', { wings: has('vespa') || has('coccinella') || has('calabrone'), shell: has('coccinella') || has('scarabeo'), horn: has('scarabeo'), blades: has('mantide') || has('cavalletta'), stripes: has('vespa') || has('formica') || has('calabrone') }];
  if (f === 'pianta') return ['plant', { flower: has('fiore') || has('germoglio') || has('primo') }];
  if (has('gatto')) return ['ghost', { horns: true }];
  if (f === 'bestia' || f === 'bestia sacra' || has('lupo')) {
    const sp = has('lupo') || has('iena') || has('lince') ? 'wolf' : has('gatto') || has('pantera') ? 'cat' : has('orso') || has('gorilla') ? 'bear' : has('cinghiale') || has('tricheco') ? 'boar'
      : has('cervo') || has('alce') || has('unicorno') || has('pegaso') ? 'deer' : has('leone') ? 'lion' : has('rinoceronte') ? 'rhino' : has('foca') ? 'seal' : has('tartaruga') || has('coniglio') ? 'bear' : null;
    return ['beast', { species: sp, unicorn: has('unicorno') || has('pegaso'), tusk: has('iena') }];
  }
  if (f === 'spettro' || f === 'demone') {
    if (has('samurai') || has('ninja')) return ['humanoid', { hat: 'helm', weapon: 'katana', armor: true, angry: true, eyeCol: P_EYE.purple }];
    if (has('imperatrice') || has('regina')) return ['humanoid', { hat: 'crown', robe: true, weapon: 'staff', hair: '#efe4ff', longHair: true, angry: true }];
    if (has('strega')) return ['humanoid', { hat: 'witch', weapon: 'staff', robe: true, hair: '#3a1060', longHair: true }];
    if (has('assassino')) return ['humanoid', { hat: 'helm', weapon: 'katana', angry: true, cape: true }];
    if (has('signora')) return ['humanoid', { hat: 'crown', robe: true, weapon: 'staff', longHair: true, angry: true }];
    if (has('vampir')) return ['humanoid', { robe: true, weapon: 'none', hair: '#1a0a2a', angry: true, eyeCol: '#ff3a5a' }];
    if (has('vampira')) return ['humanoid', { robe: true, weapon: 'none', hair: '#1a0a2a', longHair: true, angry: true, eyeCol: '#ff3a5a' }];
    if (has('bambola')) return ['humanoid', { small: true, robe: true, hair: '#2a1a40', longHair: true, weapon: 'none', cape: false }];
    if (has('lanterna')) return ['ghost', { lantern: true }];
    return ['ghost', { horns: f === 'demone', chains: has('catene') || has('urlante'), lantern: has('fatuo') }];
  }
  if (f === 'non morto') {
    if (has('mietitore')) return ['humanoid', { skull: true, weapon: 'scythe', robe: true }];
    if (has('negromante')) return ['humanoid', { skull: true, weapon: 'staff', robe: true, hat: 'witch' }];
    if (has('zombie')) return ['humanoid', { skull: true, weapon: 'none', cape: false }];
    return ['humanoid', { skull: true, hat: has('sovrano') || has('re lich') ? 'crown' : has('cavaliere') ? 'helm' : null, weapon: 'sword', armor: true }];
  }
  if (f === 'golem') return has('sentinella') && false ? ['machine', {}] : ['golem', {}];
  if (f === 'macchina') {
    if (has('valchiria')) return ['humanoid', { robot: true, wings: true, weapon: 'sword', armor: true }];
    if (has('lupo')) return ['beast', { pose: 'pounce', species: 'wolf', metal: true }];
    if (has('samurai')) return ['humanoid', { robot: true, weapon: 'katana', armor: true }];
    return ['machine', { shield: has('scudo') || has('fortezza') || has('scudiero'), cannon: has('lanciere') || has('carro') || has('gru') || has('orbitale'), round: has('droide') || has('robottino') || has('drone'), treads: has('carro') || has('gru') || has('fortezza'), headK: has('gigante') ? 'mono' : null }];
  }
  if (f === 'angelo') return ['humanoid', { wings: true, halo: true, robe: !has('paladin') && !has('valchiria'), armor: has('paladin') || has('valchiria'), weapon: has('paladin') || has('valchiria') ? 'sword' : 'staff', hair: '#ffe9a8', longHair: !has('cherubino'), small: has('cherubino'), hat: has('arcangela') || has('dea') || has('serafino') ? 'crown' : null }];
  if (f === 'fata') return ['humanoid', { wings: !has('sirena') && !has('driade'), small: true, robe: true, cape: false, longHair: true, hair: has('sirena') ? '#5ad1c8' : has('driade') ? '#3a8a2a' : '#ffc2ea', hat: has('regina') ? 'crown' : null, weapon: 'staff' }];
  if (f === 'pirata') return ['humanoid', { hat: 'pirate', weapon: 'sword', hair: '#3a2a1a', angry: true }];
  if (f === 'gigante') return ['humanoid', { big: true, armor: true, weapon: has('signore') || has('re dei') ? 'trident' === 'x' ? 'staff' : 'staff' : 'none', hair: '#cfe8ff', longHair: true, hat: has('signore') || has('re dei') ? 'crown' : null, angry: true }];
  if (f === 'guerriero') return ['humanoid', { hat: has('imperatore') ? 'crown' : 'helm', weapon: 'sword', armor: true, angry: true }];
  if (f === 'abissale') return ['sea', { kind: 'fish' }];
  return ['beast', {}];
}
const P_EYE = { purple: '#ff4a7a' };

// ---------- composizioni uniche delle X-Rare ----------
const XSPEC = {
  r11: { pose: 'roar', aura: 'sun', crown: true }, r12: { pose: 'fly', aura: 'stars' }, r36: { pose: 'stand', aura: 'flames', crown: true }, r37: { aura: 'phoenix' }, r38: { pose: 'roar', aura: 'eruption' },
  p11: { aura: 'void', pose: 'action' }, p12: { pose: 'roar', aura: 'bones' }, p36: { aura: 'runes', pose: 'action' }, p37: { pose: 'fly', aura: 'void' }, p38: { aura: 'moon', pose: 'action' },
  g11: { pose: 'pounce', aura: 'leaves' }, g12: { pose: 'stand', aura: 'bloom' }, g36: { pose: 'stand', aura: 'forest' }, g37: { aura: 'leaves' }, g38: { aura: 'bloom' },
  w11: { aura: 'gears' }, w12: { pose: 'fly', aura: 'crystal' }, w36: { aura: 'gears' }, w37: { pose: 'roar', aura: 'crystal' }, w38: { aura: 'blizzard', pose: 'action' },
  y11: { aura: 'sun', pose: 'action' }, y12: { aura: 'phoenix', pose: 'spread' }, y36: { aura: 'halo', pose: 'action' }, y37: { pose: 'fly', aura: 'sun' }, y38: { aura: 'stars', pose: 'action' },
  r63: { pose: 'roar', aura: 'eruption' }, r64: { pose: 'fly', aura: 'crystal' }, r65: { aura: 'flames', pose: 'action' },
  p63: { aura: 'void', pose: 'action' }, p64: { pose: 'roar', aura: 'moon' }, p65: { aura: 'runes', pose: 'action' },
  g63: { pose: 'pounce', aura: 'leaves' }, g64: { pose: 'fly', aura: 'bloom' }, g65: { aura: 'forest' },
  w63: { aura: 'gears' }, w64: { aura: 'halo', pose: 'action' }, w65: { aura: 'blizzard', pose: 'action' },
  y63: { aura: 'sun', pose: 'action' }, y64: { pose: 'roar', aura: 'stars' }, y65: { aura: 'halo', pose: 'action' },
  b63: { aura: 'whirl', pose: 'action' }, b64: { pose: 'stand', aura: 'storm' }, b65: { aura: 'abyss' },
  r81: { pose: 'roar', aura: 'sun' }, r82: { aura: 'flames' }, y81: { pose: 'spread', aura: 'stars' }, y82: { aura: 'stars' },
  g81: { pose: 'stand', aura: 'forest' }, g82: { aura: 'leaves' }, b81: { aura: 'storm' }, b82: { aura: 'whirl' },
  w81: { aura: 'gears' }, w82: { aura: 'crystal' }, y83: { aura: 'phoenix', pose: 'spread' }, y84: { aura: 'sun' },
  p81: { aura: 'moon', pose: 'spread' }, p82: { aura: 'void' }, r83: { pose: 'roar', aura: 'eruption' }, r84: { aura: 'flames' },
  p83: { aura: 'void', pose: 'action' }, p84: { aura: 'runes' }, w83: { aura: 'void' }, w84: { aura: 'blizzard' },
  b11: { aura: 'whirl', pose: 'action' }, b12: { aura: 'storm' }, b36: { aura: 'whirl', pose: 'action' }, b37: { aura: 'abyss' }, b38: { pose: 'roar', aura: 'storm' },
};
function xAura(kind, P, g, r) {
  const ring = (rad, w, c, op) => `<circle cx="100" cy="70" r="${rad}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${op}"/>`;
  switch (kind) {
    case 'sun': return `<circle cx="100" cy="62" r="50" fill="#fff6c0" opacity=".35"/>` + Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return `<path d="M${100 + Math.cos(a) * 52} ${62 + Math.sin(a) * 52} L${100 + Math.cos(a) * 70} ${62 + Math.sin(a) * 70}" stroke="#fff2a0" stroke-width="3" opacity=".7"/>`; }).join('');
    case 'stars': return Array.from({ length: 22 }, () => sparkle(r() * 200, r() * 110, 1.5 + r() * 4)).join('') + ring(60, 1.5, '#fff', .5);
    case 'flames': case 'eruption': return Array.from({ length: kind === 'eruption' ? 12 : 8 }, (_, i) => { const x = 10 + i * (180 / (kind === 'eruption' ? 11 : 7)); return `<path d="M${x} 140 Q${x - 12} 100 ${x + 2} ${60 + r() * 30} Q${x + 14} 100 ${x + 10} 140Z" fill="url(#${g}fx)" opacity=".75"/>`; }).join('');
    case 'phoenix': return `<path d="M100 70 Q40 20 0 30 Q40 50 100 80 Q160 50 200 30 Q160 20 100 70Z" fill="url(#${g}fx)" opacity=".5"/>` + ring(62, 2, P.acc, .6);
    case 'void': return `<circle cx="100" cy="66" r="58" fill="#05000f" opacity=".55"/>` + ring(58, 3, P.fx, .8) + ring(66, 1, P.light, .6) + Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<path d="M${100 + Math.cos(a) * 58} ${66 + Math.sin(a) * 58} q${Math.cos(a + 1) * 14} ${Math.sin(a + 1) * 14} ${Math.cos(a) * 22} ${Math.sin(a) * 22}" stroke="${P.fx}" stroke-width="2" fill="none" opacity=".7"/>`; }).join('');
    case 'bones': return Array.from({ length: 6 }, (_, i) => `<path d="M${16 + i * 34} 140 Q${20 + i * 34} 110 ${10 + i * 34} 96" stroke="#eee" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/>`).join('') + ring(60, 2, P.fx, .6);
    case 'runes': return ring(62, 2, P.acc, .8) + ring(52, 1, P.acc, .6) + Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<text x="${100 + Math.cos(a) * 57}" y="${72 + Math.sin(a) * 57}" font-size="8" fill="${P.acc}" text-anchor="middle" opacity=".9">${'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ'[i]}</text>`; }).join('');
    case 'moon': return `<circle cx="100" cy="56" r="52" fill="#f4eaff" opacity=".9"/><circle cx="100" cy="56" r="52" fill="url(#${g}gl)"/>`;
    case 'leaves': case 'forest': return Array.from({ length: 26 }, () => { const x = r() * 200, y = r() * 130, a = r() * 360; return `<path d="M${x} ${y} q6 -7 12 0 q-6 7 -12 0Z" transform="rotate(${a} ${x} ${y})" fill="${pick(r, [P.acc, P.light, P.main])}" opacity=".85" ${O(.6)}/>`; }).join('');
    case 'bloom': return Array.from({ length: 10 }, () => { const x = r() * 200, y = 20 + r() * 100; return [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${y - 4}" rx="2.6" ry="5" transform="rotate(${a} ${x} ${y})" fill="#ffc2ea" ${O(.5)}/>`).join('') + `<circle cx="${x}" cy="${y}" r="2" fill="${P.acc}"/>`; }).join('');
    case 'gears': return [[30, 30, 22], [172, 40, 18], [160, 112, 14]].map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="${k}" fill="none" stroke="${P.light}" stroke-width="${k / 3}" stroke-dasharray="${k / 3} ${k / 4}" opacity=".6"/><circle cx="${x}" cy="${y}" r="${k / 2.5}" fill="none" stroke="${P.light}" stroke-width="2" opacity=".6"/>`).join('');
    case 'crystal': case 'blizzard': return Array.from({ length: kind === 'blizzard' ? 30 : 9 }, () => { const x = r() * 200, y = r() * 130, k = kind === 'blizzard' ? 1.5 + r() * 2 : 6 + r() * 10; return kind === 'blizzard' ? `<circle cx="${x}" cy="${y}" r="${k}" fill="#fff" opacity=".8"/>` : `<path d="M${x} ${y - k} L${x + k * .5} ${y} L${x} ${y + k} L${x - k * .5} ${y}Z" fill="${P.acc}" opacity=".55" ${O(.8)}/>`; }).join('');
    case 'halo': return ring(58, 6, '#fff3a0', .7) + ring(58, 1.5, '#fff', .9) + ring(46, 1, '#fff', .5);
    case 'whirl': case 'storm': case 'abyss': return Array.from({ length: 5 }, (_, i) => `<path d="M${100 - 20 - i * 14} 70 a${20 + i * 14} ${14 + i * 10} 0 1 1 ${40 + i * 28} 0" stroke="${P.acc}" stroke-width="${2.5 - i * .3}" fill="none" opacity="${.7 - i * .1}"/>`).join('') + (kind === 'storm' ? `<path d="M40 0 L30 30 L40 30 L26 60" stroke="#fff36b" stroke-width="3" fill="none"/><path d="M168 0 L176 26 L166 26 L178 52" stroke="#fff36b" stroke-width="3" fill="none"/>` : '');
    default: return '';
  }
}


// ---------- unicità delle illustrazioni: scenari, inquadrature, dettagli legati al nome ----------
// scenario alternativo (sopra lo sfondo di base): 4 varianti per colore, scelte dalla carta
function sceneLayer(def, P, r, g) {
  const v = Math.floor(seeded(def.id + 'scene')() * 4); if (v === 0) return '';
  const dk = P.bg1, md = P.dark, lt = P.light;
  const S = {
    red: [, `<path d="M0 140 V96 L20 96 L20 80 L30 80 L30 70 L40 70 L40 80 L50 80 L50 96 H150 L150 74 L160 74 L160 62 L172 62 L172 74 L182 74 L182 96 H200 V140Z" fill="${dk}" opacity=".9"/><rect x="164" y="66" width="4" height="6" fill="${P.acc}"/>`,
      `<circle cx="150" cy="40" r="22" fill="${P.acc}" opacity=".8"/><path d="M0 140 Q40 104 90 116 T200 108 V140Z" fill="${md}" opacity=".9"/><path d="M0 128 Q60 112 120 126 T200 124" stroke="${lt}" stroke-width="2" fill="none" opacity=".5"/>`,
      `<path d="M0 118 Q50 108 100 120 T200 116 V140 H0Z" fill="${P.fx}" opacity=".85"/><path d="M0 124 Q50 114 100 126 T200 122" stroke="#fff3a0" stroke-width="2" fill="none" opacity=".8"/>${Array.from({ length: 6 }, () => `<circle cx="${r() * 200}" cy="${110 + r() * 14}" r="${1 + r() * 2}" fill="#fff3a0"/>`).join('')}`],
    purple: [, Array.from({ length: 6 }, (_, i) => `<path d="M${14 + i * 34} 120 v-22 M${8 + i * 34} 106 h12" stroke="${dk}" stroke-width="4" opacity=".85"/>`).join(''),
      `<path d="M120 140 V70 L130 60 L140 70 V52 L150 40 L160 52 V70 L170 60 L180 70 V140Z" fill="${dk}" opacity=".9"/><rect x="146" y="60" width="6" height="8" fill="${P.eye}" opacity=".8"/>`,
      Array.from({ length: 4 }, (_, i) => `<path d="M${10 + i * 56} 140 Q${14 + i * 56} 100 ${6 + i * 56} 80 M${10 + i * 56} 108 l-10 -10 M${11 + i * 56} 96 l12 -12" stroke="${dk}" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')],
    green: [, Array.from({ length: 3 }, (_, i) => `<path d="M${20 + i * 80} 140 V112" stroke="#e8dcc0" stroke-width="6"/><path d="M${4 + i * 80} 114 Q${20 + i * 80} 92 ${36 + i * 80} 114Z" fill="${i % 2 ? '#e04a4a' : P.acc}" stroke="${OL}" stroke-width="1.2"/>`).join(''),
      `<path d="M150 0 H200 V140 H160 Q150 80 156 40Z" fill="${dk}" opacity=".85"/><path d="M162 0 Q158 60 168 140" stroke="#bfefff" stroke-width="8" opacity=".55"/>`,
      `<path d="M0 140 Q50 100 100 118 T200 112 V140Z" fill="${md}"/>${Array.from({ length: 10 }, () => `<circle cx="${r() * 200}" cy="${116 + r() * 20}" r="2" fill="${pick(r, ['#fff', '#ffd2f0', P.acc])}"/>`).join('')}`],
    white: [, Array.from({ length: 6 }, (_, i) => `<rect x="${i * 34}" y="${70 + (i % 3) * 12}" width="20" height="${70 - (i % 3) * 12}" fill="${md}" opacity=".7"/><rect x="${i * 34 + 8}" y="${78 + (i % 3) * 12}" width="4" height="6" fill="${P.eye}" opacity=".9"/>`).join(''),
      Array.from({ length: 8 }, (_, i) => `<path d="M${i * 26} 0 L${i * 26 + 8} ${18 + (i % 3) * 10} L${i * 26 + 16} 0Z" fill="#eaf6ff" opacity=".85" stroke="${OL}" stroke-width=".8"/>`).join(''),
      `<path d="M0 30 Q50 10 100 30 T200 24" stroke="#7affc8" stroke-width="8" fill="none" opacity=".35"/><path d="M0 44 Q60 22 120 42 T200 36" stroke="#b07aff" stroke-width="6" fill="none" opacity=".3"/>`],
    yellow: [, Array.from({ length: 4 }, (_, i) => `<rect x="${16 + i * 50}" y="40" width="12" height="80" fill="#fffaf0" opacity=".75" stroke="${OL}" stroke-width="1"/>`).join(''),
      `<circle cx="100" cy="128" r="40" fill="#fff6c0" opacity=".7"/><path d="M0 120 H200 V140 H0Z" fill="#c8a020" opacity=".7"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 17} 140 l4 -14 4 14" fill="#e8c04a"/>`).join('')}`,
      `<path d="M120 50 Q150 40 180 50 L170 68 Q150 74 130 68Z" fill="#fffaf0" opacity=".9" stroke="${OL}" stroke-width="1"/><path d="M140 68 l6 16 6 -16" fill="${md}" opacity=".6"/>`],
    blue: [, Array.from({ length: 5 }, (_, i) => `<path d="M${10 + i * 44} 140 Q${4 + i * 44} 116 ${14 + i * 44} 100 Q${20 + i * 44} 116 ${16 + i * 44} 140" fill="${pick(r, ['#ff7a9a', '#ffb35c', '#7affc8'])}" opacity=".8" stroke="${OL}" stroke-width="1"/>`).join(''),
      `<path d="M120 96 h70 l-10 14 h-50Z" fill="#3a2a1a" opacity=".85"/><path d="M150 96 V40 L182 84Z" fill="#e8e8e8" opacity=".8"/><path d="M150 46 l-24 34 h24" fill="#cfcfcf" opacity=".7"/>`,
      Array.from({ length: 5 }, (_, i) => `<path d="M${30 + i * 36} 0 L${10 + i * 36} 140 L${44 + i * 36} 140 L${44 + i * 36} 0Z" fill="#bfefff" opacity=".07"/>`).join('')],
  };
  return (S[def.color] || [])[v] || '';
}
// dettagli legati al nome della carta
function nameDeco(def, P, r, g) {
  const n = def.name.toLowerCase(), has = (...w) => w.some(x => n.includes(x));
  let back = '', front = '';
  if (has('fiamm', 'brace', 'fuoco', 'ardent', 'ignis', 'pyr', 'cener', 'lava', 'magma', 'vulcan', 'fornace', 'solar'))
    back += Array.from({ length: 7 }, (_, i) => { const x = 40 + i * 20 + r() * 8; return `<path d="M${x} 126 Q${x - 8} 100 ${x + 2} ${78 + r() * 20} Q${x + 10} 100 ${x + 6} 126Z" fill="url(#${g}fx)" opacity=".6"/>`; }).join('');
  if (has('ghiacc', 'glacial', 'neve', 'polar', 'gelo', 'brina', 'cristall', 'frost', 'hiem'))
    front += Array.from({ length: 5 }, () => { const x = 30 + r() * 140, y = 30 + r() * 80, k = 4 + r() * 6; return `<path d="M${x} ${y - k} L${x + k * .5} ${y} L${x} ${y + k} L${x - k * .5} ${y}Z" fill="#dff6ff" opacity=".85" stroke="${OL}" stroke-width=".8"/>`; }).join('');
  if (has('tempest', 'tuono', 'tonante', 'fulmin', 'elettric', 'storm'))
    front += `<path d="M30 4 L20 34 L30 34 L16 64" stroke="#fff36b" stroke-width="3" fill="none"/><path d="M176 6 L184 30 L174 30 L186 56" stroke="#fff36b" stroke-width="3" fill="none"/>`;
  if (has('ombra', 'notte', 'oscur', 'crepusc', 'tenebr', 'nyx', 'nocturn', 'eclis'))
    back += Array.from({ length: 5 }, () => `<ellipse cx="${30 + r() * 140}" cy="${90 + r() * 30}" rx="${20 + r() * 20}" ry="8" fill="#000" opacity=".35"/>`).join('');
  if (has('stell', 'astra', 'celest', 'cometa', 'meteor'))
    back += Array.from({ length: 10 }, () => sparkle(r() * 200, r() * 80, 2 + r() * 3, '#fffbe0')).join('') + `<path d="M150 14 L110 40" stroke="#fff" stroke-width="2" opacity=".7"/>`;
  if (has('muschi', 'foglie', 'fronde', 'radic', 'liana', 'spore', 'germogl', 'bosco', 'silv'))
    front += Array.from({ length: 6 }, () => { const x = 30 + r() * 140, y = 40 + r() * 80; return `<path d="M${x} ${y} q5 -7 11 0 q-5 7 -11 0Z" fill="${pick(r, [P.acc, P.light])}" ${O(.7)}/>`; }).join('');
  if (has('catene', 'mietitor', 'tomb', 'lament', 'anime', 'spettral'))
    back += `<circle cx="100" cy="118" r="44" fill="none" stroke="${P.acc}" stroke-width="1.5" opacity=".5" stroke-dasharray="3 4"/>`;
  if (has('scudo', 'guardian', 'bastion', 'fortezz', 'corazz', 'sentinell', 'testuggin'))
    front += `<path d="M14 84 h22 v22 q-11 12 -22 0Z" fill="url(#${g}me)" ${O(1.2)}/><path d="M25 88 v20 M17 96 h16" stroke="${P.dark}" stroke-width="1.5"/>`;
  if (/\b(re|dio|dea)\b/.test(n) || has('regina', 'imperat', 'sovran', 'signor'))
    front += `<path d="M170 14 l3 -8 4 5 3 -8 3 8 4 -5 3 8Z" fill="url(#${g}go)" ${O(1)}/>`;
  if (has('maree', 'abiss', 'mare', 'onda', 'sirena', 'corall', 'sommers'))
    back += Array.from({ length: 8 }, () => `<circle cx="${r() * 200}" cy="${20 + r() * 100}" r="${1.5 + r() * 3}" fill="none" stroke="#dff6ff" stroke-width="1" opacity=".7"/>`).join('');
  if (has('sole', 'alba', 'luce', 'aurora', 'lucent', 'dorat', 'aure'))
    back += `<circle cx="${pick(r, [40, 160])}" cy="30" r="16" fill="#fff6c0" opacity=".8"/>`;
  if (has('veleno', 'sangue', 'maledett', 'vampir'))
    front += Array.from({ length: 4 }, () => { const x = 40 + r() * 120, y = 40 + r() * 60; return `<path d="M${x} ${y} q-3 6 0 8 q3 -2 0 -8Z" fill="#d0224a" ${O(.6)}/>`; }).join('');
  if (has('vento', 'tornado', 'vortic', 'gorgo', 'turbin'))
    back += Array.from({ length: 3 }, (_, i) => `<path d="M${20 + i * 10} ${40 + i * 20} q40 -20 80 0 t80 0" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/>`).join('');
  if (has('rune', 'patto', 'rituale', 'profeta', 'sacerdot', 'negromant', 'strega'))
    back += `<ellipse cx="100" cy="124" rx="56" ry="9" fill="none" stroke="${P.acc}" stroke-width="2" opacity=".7"/><ellipse cx="100" cy="124" rx="46" ry="6" fill="none" stroke="${P.acc}" stroke-width="1" opacity=".6" stroke-dasharray="4 3"/>`;
  return { back, front };
}
// segni particolari sul corpo (strisce, macchie, rune) sovrapposti con trasparenza
function markings(def, P, r, kind) {
  if (!['dragon', 'beast', 'ghost', 'insect', 'sea', 'machine', 'golem'].includes(kind)) return '';
  const t = Math.floor(seeded(def.id + 'mark')() * 5), col = pick(r, [P.acc, P.light, '#ffffff', P.eye]);
  if (t === 0) return '';
  if (t === 1) return Array.from({ length: 3 }, (_, i) => `<path d="M${88 + i * 9} 76 q4 8 0 18" stroke="${col}" stroke-width="2.5" fill="none" opacity=".75"/>`).join('');
  if (t === 2) return Array.from({ length: 4 }, () => `<circle cx="${84 + r() * 34}" cy="${76 + r() * 24}" r="${1.5 + r() * 2}" fill="${col}" opacity=".8"/>`).join('');
  if (t === 3) return `<path d="M94 82 l6 -6 6 6 -6 6Z M98 94 h6" stroke="${col}" stroke-width="1.6" fill="none" opacity=".85"/>`;
  return `<path d="M82 88 Q100 80 118 88" stroke="${col}" stroke-width="3" fill="none" opacity=".7"/>`;
}

// =====================================================================
// v23.7 · grafica più ricca e varia: paesaggi, luci, particelle, sfondi-simbolo, magie illustrate
// =====================================================================
// paesaggi: 4 per colore (il primo è quello classico di background()); scelti dalla carta
const BIOME = {
  red: [null,
    (P, r) => `<path d="M0 140 V70 Q30 60 44 74 L60 58 L78 76 Q100 50 124 72 L146 52 L170 74 Q186 64 200 70 V140Z" fill="#5a1408"/><path d="M0 140 V96 L30 88 L54 100 L90 84 L124 98 L160 86 L200 96 V140Z" fill="#2a0804"/>` + Array.from({ length: 5 }, (_, i) => `<path d="M${20 + i * 42} 140 Q${26 + i * 42} 112 ${18 + i * 42} 98" stroke="${P.fx}" stroke-width="3" fill="none" opacity=".75"/>`).join(''),
    (P, r) => `<circle cx="${40 + r() * 120}" cy="36" r="26" fill="#ffcf6a" opacity=".85"/><path d="M0 140 V84 L18 84 V60 L30 60 V84 L52 84 V70 L66 56 L80 70 V84 H110 V50 L124 40 L138 50 V84 H160 V66 L176 66 V84 H200 V140Z" fill="#2a0a06"/>${Array.from({ length: 10 }, () => `<rect x="${r() * 196}" y="${88 + r() * 40}" width="3" height="4" fill="${P.acc}" opacity=".8"/>`).join('')}`,
    (P, r) => `<path d="M0 0 H200 V140 H0Z" fill="#ff7a2a" opacity=".18"/><path d="M0 118 Q50 96 100 112 T200 104 V140 H0Z" fill="#c8501a"/><path d="M0 128 Q60 112 120 124 T200 118 V140 H0Z" fill="#7a2a0a"/>${Array.from({ length: 4 }, (_, i) => `<path d="M${30 + i * 48} 112 l6 -30 4 30" fill="#4a1a08"/>`).join('')}`],
  purple: [null,
    (P, r) => `<circle cx="${50 + r() * 100}" cy="34" r="24" fill="#e8dcff" opacity=".9"/><path d="M0 140 V90 L14 90 V64 L22 54 L30 64 V90 H60 V72 L70 60 L80 72 V90 H130 V58 L142 44 L154 58 V90 H200 V140Z" fill="#0c0418"/>${Array.from({ length: 6 }, () => `<rect x="${10 + r() * 180}" y="${64 + r() * 20}" width="3" height="5" fill="${P.eye}" opacity=".9"/>`).join('')}`,
    (P, r) => `<path d="M0 0 H200 V140 H0Z" fill="#000" opacity=".25"/>${Array.from({ length: 4 }, (_, i) => `<ellipse cx="100" cy="70" rx="${90 - i * 18}" ry="${50 - i * 10}" fill="none" stroke="${P.fx}" stroke-width="${2 + i}" opacity="${.15 + i * .08}" transform="rotate(${i * 18 + r() * 10} 100 70)"/>`).join('')}<circle cx="100" cy="70" r="16" fill="#000" opacity=".6"/>`,
    (P, r) => `<path d="M0 120 Q50 110 100 122 T200 118 V140 H0Z" fill="#1a2a1a"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${8 + i * 30} 140 Q${4 + i * 30} 100 ${16 + i * 30} 76 Q${22 + i * 30} 104 ${18 + i * 30} 140" fill="#0c140c"/>`).join('')}${Array.from({ length: 8 }, () => `<circle cx="${r() * 200}" cy="${60 + r() * 60}" r="2" fill="#9cff6a" opacity=".8"/>`).join('')}`],
  green: [null,
    (P, r) => `<path d="M0 140 V92 Q40 70 80 90 Q120 64 160 86 Q180 78 200 84 V140Z" fill="#1a4a22"/><path d="M0 140 V112 Q60 100 110 114 T200 108 V140Z" fill="#0e2e14"/><path d="M60 140 Q90 120 100 100 Q112 120 150 140Z" fill="#5ac8ff" opacity=".55"/>`,
    (P, r) => Array.from({ length: 5 }, (_, i) => { const x = 14 + i * 44, h = 30 + r() * 40; return `<path d="M${x} 140 V${140 - h}" stroke="#e8dcc0" stroke-width="${6 + r() * 4}"/><path d="M${x - 22} ${144 - h} Q${x} ${110 - h} ${x + 22} ${144 - h}Z" fill="${pick(r, ['#e04a7a', '#ffb35c', '#7affc8', '#c07aff'])}" opacity=".85"/>`; }).join(''),
    (P, r) => `<path d="M0 140 V60 L30 30 L56 70 L90 24 L124 72 L160 36 L200 64 V140Z" fill="#2a5a3a" opacity=".85"/><path d="M90 24 L100 40 L80 44Z M30 30 L38 44 L22 44Z" fill="#fff" opacity=".9"/><path d="M0 140 V104 Q100 90 200 106 V140Z" fill="#3a8a3a"/>`],
  white: [null,
    (P, r) => `<path d="M0 0 H200 V140 H0Z" fill="#cfe8ff" opacity=".12"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${10 + i * 34} 140 L${22 + i * 34} ${60 + r() * 30} L${34 + i * 34} 140Z" fill="#bfefff" opacity=".7" stroke="#fff" stroke-width="1"/>`).join('')}`,
    (P, r) => `<path d="M0 140 V100 H200 V140Z" fill="#3a4a64"/>${Array.from({ length: 5 }, (_, i) => `<path d="M${i * 44} 100 V${50 + r() * 30} h30 V100" fill="#5a6a88" stroke="#9ab" stroke-width="1"/><rect x="${i * 44 + 8}" y="${62 + r() * 20}" width="12" height="3" fill="${P.acc}"/>`).join('')}<path d="M0 30 H200" stroke="${P.acc}" stroke-width="1" opacity=".5"/>`,
    (P, r) => `<path d="M0 0 H200 V140 H0Z" fill="#0a1430" opacity=".5"/>${Array.from({ length: 30 }, () => `<circle cx="${r() * 200}" cy="${r() * 90}" r="${.5 + r()}" fill="#fff"/>`).join('')}<path d="M0 30 Q50 10 100 30 T200 24" stroke="#7affc8" stroke-width="10" fill="none" opacity=".3"/><path d="M0 140 V110 Q100 96 200 112 V140Z" fill="#eaf6ff"/>`],
  yellow: [null,
    (P, r) => `<path d="M0 0 H200 V140 H0Z" fill="#fff0c0" opacity=".2"/>${Array.from({ length: 6 }, (_, i) => `<ellipse cx="${10 + i * 38}" cy="${100 + (i % 2) * 14}" rx="34" ry="14" fill="#fffbe6"/>`).join('')}${Array.from({ length: 5 }, (_, i) => `<path d="M${30 + i * 36} 0 L${20 + i * 36} 140" stroke="#fff6c0" stroke-width="10" opacity=".18"/>`).join('')}`,
    (P, r) => `<path d="M0 140 V96 Q50 84 100 96 T200 92 V140Z" fill="#e8b84a"/><path d="M60 96 L100 40 L140 96Z" fill="#c8901a" stroke="${OL}" stroke-width="1"/><path d="M100 40 L120 96 L140 96Z" fill="#a8700e"/><path d="M0 140 V114 Q100 104 200 116 V140Z" fill="#c8901a"/>`,
    (P, r) => `<circle cx="100" cy="108" r="40" fill="#fff3a0" opacity=".9"/><path d="M0 110 H200 V140 H0Z" fill="#2a62a0"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${i * 26} ${116 + (i % 2) * 6} h18" stroke="#ffe08a" stroke-width="2" opacity=".8"/>`).join('')}`],
  blue: [null,
    (P, r) => `<path d="M0 0 H200 V140 H0Z" fill="#00061a" opacity=".45"/>${Array.from({ length: 4 }, (_, i) => `<path d="M${40 + i * 40} 0 L${20 + i * 40} 140 L${50 + i * 40} 140 L${56 + i * 40} 0Z" fill="#7fd8ff" opacity=".08"/>`).join('')}${Array.from({ length: 12 }, () => `<circle cx="${r() * 200}" cy="${r() * 140}" r="${1 + r() * 2}" fill="${P.acc}" opacity=".7"/>`).join('')}`,
    (P, r) => `<path d="M0 0 H200 V70 H0Z" fill="#7fc8ff" opacity=".3"/><path d="M0 70 Q25 62 50 70 T100 70 T150 70 T200 70 V140 H0Z" fill="#1a62c0"/><path d="M0 84 Q25 76 50 84 T100 84 T150 84 T200 84" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/><path d="M150 70 l10 -16 10 16Z" fill="#fff" opacity=".9"/>`,
    (P, r) => `<path d="M0 0 H200 V140 H0Z" fill="#bfefff" opacity=".12"/><path d="M0 140 V96 L30 80 L50 100 L84 76 L120 98 L150 78 L200 96 V140Z" fill="#dff6ff" opacity=".8"/><path d="M0 140 V118 Q100 108 200 120 V140Z" fill="#2a7ae0"/>`],
};
// ora del giorno: tinta sopra lo sfondo
const TINT = [null, ['#ff8a3a', .18], ['#1a2a6a', .3], ['#ff7ac8', .13], ['#ffffff', .08]];
// particelle davanti alla scena, legate al colore
const PARTS = {
  red: ['ember', 'spark', 'ash'], purple: ['wisp', 'ash', 'spark'], green: ['leaf', 'petal', 'spore'],
  white: ['snow', 'spark', 'gear'], yellow: ['mote', 'feather', 'petal'], blue: ['bubble', 'mote', 'snow'],
};
function particles(kind, P, r, n) {
  return Array.from({ length: n }, () => { const x = r() * 200, y = r() * 135, k = .6 + r() * 1.4, a = Math.round(r() * 360), o = (.45 + r() * .5).toFixed(2);
    switch (kind) {
      case 'ember': return `<circle cx="${x}" cy="${y}" r="${k * 1.6}" fill="${pick(r, [P.fx, P.acc, '#fff3a0'])}" opacity="${o}"/>`;
      case 'spark': return sparkle(x, y, 2 + k * 2, pick(r, ['#fff', P.acc]));
      case 'ash': return `<rect x="${x}" y="${y}" width="${k * 2}" height="${k}" fill="#2a1a1a" opacity="${o}" transform="rotate(${a} ${x} ${y})"/>`;
      case 'wisp': return `<path d="M${x} ${y} q4 -8 0 -14" stroke="${P.fx}" stroke-width="${k * 1.5}" fill="none" opacity="${o}" stroke-linecap="round"/>`;
      case 'leaf': return `<path d="M${x} ${y} q5 -6 10 0 q-5 6 -10 0Z" fill="${pick(r, [P.light, P.acc, P.main])}" transform="rotate(${a} ${x} ${y})" opacity="${o}"/>`;
      case 'petal': return `<ellipse cx="${x}" cy="${y}" rx="${2.2 * k}" ry="${1.2 * k}" fill="${pick(r, ['#ffd2f0', '#fff', '#ffb3d0'])}" transform="rotate(${a} ${x} ${y})" opacity="${o}"/>`;
      case 'spore': return `<circle cx="${x}" cy="${y}" r="${k}" fill="#efffb0" opacity="${o}"/>`;
      case 'snow': return `<circle cx="${x}" cy="${y}" r="${k * 1.3}" fill="#fff" opacity="${o}"/>`;
      case 'gear': return `<circle cx="${x}" cy="${y}" r="${k * 2.4}" fill="none" stroke="${P.light}" stroke-width="${k}" stroke-dasharray="1.5 1.5" opacity="${o}"/>`;
      case 'mote': return `<circle cx="${x}" cy="${y}" r="${k * 1.2}" fill="#fff8c0" opacity="${o}"/>`;
      case 'feather': return `<path d="M${x} ${y} q3 -8 0 -14 q-3 6 0 14Z" fill="#fff" transform="rotate(${a} ${x} ${y})" opacity="${o}"/>`;
      case 'bubble': return `<circle cx="${x}" cy="${y}" r="${k * 2}" fill="none" stroke="#dff6ff" stroke-width=".9" opacity="${o}"/>`;
    }
  }).join('');
}
// simbolo grande dietro alla creatura: rende ogni carta riconoscibile a colpo d'occhio
function backdrop(k, P, r, g) {
  const c = `cx="100" cy="66"`;
  switch (k) {
    case 'sun': return `<circle ${c} r="46" fill="${P.light}" opacity=".35"/>` + Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<path d="M${100 + Math.cos(a) * 48} ${66 + Math.sin(a) * 48} L${100 + Math.cos(a + .1) * 64} ${66 + Math.sin(a + .1) * 64} L${100 + Math.cos(a - .1) * 64} ${66 + Math.sin(a - .1) * 64}Z" fill="${P.light}" opacity=".3"/>`; }).join('');
    case 'moon': return `<circle ${c} r="44" fill="#fff" opacity=".22"/><circle cx="116" cy="56" r="40" fill="${P.bg1}" opacity=".35"/>`;
    case 'rune': return `<circle ${c} r="50" fill="none" stroke="${P.acc}" stroke-width="2.5" opacity=".45"/><circle ${c} r="40" fill="none" stroke="${P.acc}" stroke-width="1" stroke-dasharray="3 3" opacity=".5"/><polygon points="${Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2 - Math.PI / 2; return `${100 + Math.cos(a) * 40},${66 + Math.sin(a) * 40}`; }).join(' ')}" fill="none" stroke="${P.acc}" stroke-width="1.5" opacity=".45"/>`;
    case 'burst': return `<polygon points="${Array.from({ length: 28 }, (_, i) => { const a = i / 28 * Math.PI * 2, rr = i % 2 ? 30 : 70 + r() * 14; return `${100 + Math.cos(a) * rr},${66 + Math.sin(a) * rr * .8}`; }).join(' ')}" fill="${P.fx}" opacity=".32"/>`;
    case 'crystal': return Array.from({ length: 5 }, (_, i) => { const x = 54 + i * 23, h = 40 + (i === 2 ? 30 : r() * 20); return `<path d="M${x} 112 L${x + 8} ${112 - h} L${x + 16} 112Z" fill="${P.light}" opacity=".3" stroke="#fff" stroke-width=".8" stroke-opacity=".4"/>`; }).join('');
    case 'vortex': return Array.from({ length: 4 }, (_, i) => `<path d="M${100 - 16 - i * 12} 66 a${16 + i * 12} ${12 + i * 9} 0 1 1 ${32 + i * 24} 0" stroke="${P.fx}" stroke-width="${3 - i * .5}" fill="none" opacity="${.45 - i * .08}"/>`).join('');
    case 'banner': return `<path d="M70 0 V96 L100 82 L130 96 V0Z" fill="${P.dark}" opacity=".55"/><path d="M76 0 V86 L100 74 L124 86 V0" fill="none" stroke="${P.acc}" stroke-width="2" opacity=".5"/>`;
    case 'speed': return Array.from({ length: 22 }, () => { const a = r() * Math.PI * 2, r1 = 40 + r() * 20; return `<path d="M${100 + Math.cos(a) * r1} ${70 + Math.sin(a) * r1} L${100 + Math.cos(a) * 140} ${70 + Math.sin(a) * 140}" stroke="#fff" stroke-width="${.6 + r() * 1.4}" opacity=".35"/>`; }).join('');
    default: return '';
  }
}
const BACKDROPS = ['', 'sun', 'moon', 'rune', 'burst', 'crystal', 'vortex', 'banner', 'speed'];
// sagoma scura generica (il bersaglio degli incantesimi)
const silhouette = (x, y, s = 1, c = '#0a0614') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18 30 Q-22 6 -10 -6 Q-14 -20 -4 -26 Q0 -16 6 -24 Q16 -18 10 -6 Q24 6 18 30Z" fill="${c}" ${O(1.4)}/><circle cx="-4" cy="-8" r="2.4" fill="#ff4a4a"/><circle cx="6" cy="-8" r="2.4" fill="#ff4a4a"/></g>`;
// magie illustrate: una scena per ogni tipo di effetto
function magicScene(act, P, r, g) {
  const fx = `url(#${g}fx)`, go = `url(#${g}go)`;
  switch (act) {
    case 'destroy': return silhouette(100, 92, 1.3) + `<path d="M150 0 L104 70" stroke="${P.fx}" stroke-width="14" opacity=".5" stroke-linecap="round"/><path d="M150 0 L104 70" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="102" cy="74" r="20" fill="${fx}"/>` + Array.from({ length: 10 }, () => { const a = r() * Math.PI * 2; return `<path d="M102 74 L${102 + Math.cos(a) * 46} ${74 + Math.sin(a) * 40}" stroke="${P.acc}" stroke-width="2.5"/>`; }).join('');
    case 'destroyAll': return [50, 100, 150].map(x => silhouette(x, 96, .9) + `<circle cx="${x}" cy="80" r="18" fill="${fx}" opacity=".85"/>`).join('') + Array.from({ length: 5 }, (_, i) => `<path d="M${20 + i * 40} 0 L${40 + i * 30} 70" stroke="#fff" stroke-width="3" opacity=".8"/>`).join('');
    case 'coreShoot': return silhouette(100, 96, 1.2) + Array.from({ length: 4 }, (_, i) => { const x = 70 + i * 20, y = 40 - (i % 2) * 14; return `<path d="M100 84 Q${x} ${y + 30} ${x} ${y}" stroke="${P.fx}" stroke-width="2" fill="none" opacity=".7" stroke-dasharray="3 3"/><circle cx="${x}" cy="${y}" r="7" fill="${go}" ${O(1.2)}/><circle cx="${x - 2}" cy="${y - 2}" r="2" fill="#fff"/>`; }).join('');
    case 'exhaust': return silhouette(100, 92, 1.3, '#16223a') + `<path d="M64 70 Q100 60 136 70 M60 92 Q100 82 140 92 M66 112 Q100 104 134 112" stroke="#cfd8e8" stroke-width="5" fill="none" ${O(0)}/>` + Array.from({ length: 6 }, (_, i) => `<circle cx="${66 + i * 14}" cy="${70 + (i % 2) * 22}" r="3" fill="none" stroke="#fff" stroke-width="1.4"/>`).join('') + `<text x="140" y="44" font-size="16" fill="#fff" opacity=".9">Z z</text>`;
    case 'bounce': return Array.from({ length: 5 }, (_, i) => `<ellipse cx="100" cy="70" rx="${60 - i * 10}" ry="${40 - i * 7}" fill="none" stroke="${i % 2 ? P.light : P.fx}" stroke-width="3" opacity="${.8 - i * .1}" transform="rotate(${i * 25} 100 70)"/>`).join('') + silhouette(100, 74, .6);
    case 'boost': case 'grant': return `<path d="M60 130 Q100 0 140 130" fill="${P.fx}" opacity=".25"/>` + silhouette(100, 90, 1.3, P.dark) + Array.from({ length: 5 }, (_, i) => `<path d="M${64 + i * 18} ${120 - (i % 2) * 20} l8 -12 8 12 h-5 v10 h-6 v-10Z" fill="${go}" ${O(1)}/>`).join('');
    case 'weaken': return silhouette(100, 92, 1.3) + `<path d="M60 60 Q100 100 140 60 M60 80 Q100 120 140 80" stroke="#8a8a9a" stroke-width="6" fill="none" ${O(0)}/>` + Array.from({ length: 4 }, (_, i) => `<path d="M${68 + i * 22} 30 l8 12 8 -12 h-5 v-10 h-6 v10Z" fill="${P.acc}" ${O(1)}/>`).join('');
    case 'draw': case 'seek': return Array.from({ length: 5 }, (_, i) => { const a = -40 + i * 20; return `<g transform="rotate(${a} 100 120)"><rect x="88" y="30" width="24" height="34" rx="3" fill="#fff" ${O(1.2)}/><rect x="91" y="33" width="18" height="28" rx="2" fill="${P.main}" opacity=".8"/>${sparkle(100, 47, 5, '#fff')}</g>`; }).join('');
    case 'heal': return `<path d="M80 0 H120 L130 140 H70Z" fill="#fff6c0" opacity=".3"/><path d="M100 104 l-24 -24 a14 14 0 0 1 24 -18 a14 14 0 0 1 24 18Z" fill="#ff7a92" ${O(1.6)}/><path d="M86 70 q3 -8 10 -8" stroke="#fff" stroke-width="2.5" fill="none"/>` + Array.from({ length: 6 }, () => `<path d="M${40 + r() * 120} ${20 + r() * 90} q3 -8 0 -14 q-3 6 0 14Z" fill="#fff" opacity=".85"/>`).join('');
    case 'mill': return Array.from({ length: 12 }, () => { const x = 30 + r() * 140, y = 10 + r() * 110, a = r() * 80 - 40; return `<rect x="${x}" y="${y}" width="14" height="18" rx="2" fill="#f4f0e6" ${O(1)} transform="rotate(${a} ${x} ${y})"/>`; }).join('') + `<path d="M0 100 Q50 80 100 100 T200 96" stroke="${P.light}" stroke-width="6" fill="none" opacity=".6"/>`;
    case 'revive': case 'raise': return `<path d="M60 120 h80 l-6 10 h-68Z" fill="#6a6a7a" ${O(1.4)}/><path d="M80 120 V70 Q80 56 100 56 Q120 56 120 70 V120Z" fill="#9a9aa8" ${O(1.6)}/><path d="M100 0 V56" stroke="${P.light}" stroke-width="16" opacity=".25"/><path d="M92 112 Q90 90 100 84 Q110 90 108 112" fill="${P.fx}" opacity=".85" ${O(1)}/>`;
    case 'barrier': return silhouette(100, 104, 1) + `<path d="M40 122 Q40 30 100 26 Q160 30 160 122Z" fill="#bfefff" opacity=".35" ${O(1.8)}/><path d="M54 110 Q56 46 100 40" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${50 + i * 20} 120 l10 -18 10 18Z" fill="none" stroke="#fff" stroke-width=".8" opacity=".5"/>`).join('');
    case 'change': return silhouette(64, 92, 1) + silhouette(136, 92, 1, P.dark) + `<path d="M70 50 Q100 26 130 50 M130 50 l-10 -2 M130 50 l-2 -10 M130 104 Q100 128 70 104 M70 104 l10 2 M70 104 l2 10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    case 'rally': case 'refresh': return `<circle cx="100" cy="74" r="40" fill="none" stroke="${go}" stroke-width="6"/><path d="M140 74 l-8 -10 M140 74 l8 -10" stroke="${go}" stroke-width="5" stroke-linecap="round"/>` + silhouette(100, 82, .9, P.dark);
    case 'coreCharge': return Array.from({ length: 6 }, (_, i) => { const x = 50 + i * 20, y = 60 + (i % 2) * 24; return `<circle cx="${x}" cy="${y}" r="10" fill="${go}" ${O(1.4)}/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="#fff"/>`; }).join('') + `<path d="M100 140 V20" stroke="${P.light}" stroke-width="20" opacity=".15"/>`;
    case 'sealNexus': return `<path d="M80 124 L84 40 H116 L120 124Z" fill="${P.dark}" ${O(1.6)}/><path d="M84 40 L100 26 L116 40Z" fill="${P.main}" ${O(1.4)}/>` + [52, 78, 104].map(y => `<path d="M70 ${y} Q100 ${y - 10} 130 ${y}" stroke="#cfd8e8" stroke-width="5" fill="none" stroke-dasharray="7 3" ${O(0)}/>`).join('') + `<rect x="91" y="72" width="18" height="16" rx="3" fill="${go}" ${O(1.3)}/><path d="M94 72 v-6 q6 -8 12 0 v6" stroke="${OL}" stroke-width="2.4" fill="none"/><circle cx="100" cy="80" r="2.4" fill="${OL}"/><circle cx="100" cy="80" r="40" fill="none" stroke="${P.acc}" stroke-width="2" stroke-dasharray="4 5" opacity=".8"/>`;
    case 'bounceNexus': return `<path d="M0 118 Q50 100 100 116 T200 110 V140 H0Z" fill="#5ab4ff" opacity=".6"/><g transform="rotate(-14 100 90)"><path d="M84 120 L88 46 H112 L116 120Z" fill="${P.dark}" ${O(1.6)}/><path d="M88 46 L100 32 L112 46Z" fill="${P.main}" ${O(1.4)}/></g><path d="M140 100 Q170 60 140 30 Q120 14 96 18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M96 8 L82 18 L98 28Z" fill="#fff" ${O(1)}/>` + Array.from({ length: 6 }, (_, i) => `<circle cx="${30 + i * 28}" cy="${104 - (i % 2) * 8}" r="3" fill="none" stroke="#dff6ff" stroke-width="1.2"/>`).join('');
    case 'smashNexus': return `<path d="M80 124 L84 40 H116 L120 124Z" fill="${P.dark}" ${O(1.6)}/><path d="M100 36 L92 62 L106 70 L96 100 L108 124" stroke="#fff36b" stroke-width="4" fill="none"/><path d="M76 50 l-14 -8 M124 50 l14 -8 M70 80 l-16 2 M130 80 l16 2" stroke="#fff36b" stroke-width="3"/>`;
    case 'discard': return Array.from({ length: 4 }, (_, i) => `<rect x="${60 + i * 22}" y="${40 + (i % 2) * 18}" width="22" height="30" rx="3" fill="#f4f0e6" ${O(1.2)} transform="rotate(${-20 + i * 14} ${71 + i * 22} ${55})"/>`).join('') + `<path d="M60 110 L140 40" stroke="${P.fx}" stroke-width="6" stroke-linecap="round" opacity=".8"/>`;
    default: return `<circle cx="100" cy="70" r="30" fill="${fx}" opacity=".7"/>` + silhouette(100, 92, 1);
  }
}
// atmosfera dei Nexus: cielo, nuvole o stelle, raggi di luce
function nexusSky(P, r) {
  const v = Math.floor(r() * 4);
  const sky = [`<path d="M0 0 H200 V90 H0Z" fill="${P.light}" opacity=".12"/>`, `<path d="M0 0 H200 V90 H0Z" fill="#ff9a4a" opacity=".18"/><circle cx="${30 + r() * 140}" cy="70" r="24" fill="#ffd27a" opacity=".6"/>`,
    Array.from({ length: 28 }, () => `<circle cx="${r() * 200}" cy="${r() * 80}" r="${.4 + r() * .9}" fill="#fff" opacity=".9"/>`).join('') + `<path d="M0 0 H200 V90 H0Z" fill="#05081e" opacity=".35"/>`,
    Array.from({ length: 4 }, (_, i) => `<ellipse cx="${20 + i * 55 + r() * 10}" cy="${16 + r() * 20}" rx="${22 + r() * 14}" ry="7" fill="#fff" opacity=".5"/>`).join('')][v];
  const beams = Array.from({ length: 3 }, (_, i) => `<path d="M${40 + i * 50 + r() * 20} 0 L${20 + i * 50} 140 L${50 + i * 50} 140Z" fill="#fff" opacity=".06"/>`).join('');
  return sky + beams;
}
// Brave: l'oggetto su un piedistallo che si carica di energia
function braveStage(P, r, g) {
  return `<path d="M60 130 L70 112 H130 L140 130Z" fill="#5a5a6a" ${O(1.4)}/><path d="M70 112 H130 V106 H70Z" fill="url(#${g}go)" ${O(1.2)}/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${100 + Math.cos(i) * 20} 106 Q${100 + Math.cos(i) * 60} ${60 - i * 6} ${100 + Math.cos(i + 1) * 30} ${20 + i * 4}" stroke="${P.fx}" stroke-width="2" fill="none" opacity=".55"/>`).join('');
}

// =====================================================================
// v23.8 · corpi e pose: scheletri snodati per umanoidi e quadrupedi, nuove forme per ogni famiglia
// =====================================================================
const f1 = v => (+v).toFixed(1), pt = a => `${f1(a[0])} ${f1(a[1])}`;
const rotP = (p, deg, c = [0, 0]) => { const a = deg * Math.PI / 180, x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]; };
// arto a "tubo" con contorno e riflesso (spezzata con giunti arrotondati, o curva se smooth)
function tube(pts, w, col, hl, smooth) {
  const d = smooth && pts.length === 3 ? `M${pt(pts[0])} Q${pt(pts[1])} ${pt(pts[2])}` : 'M' + pts.map(pt).join(' L');
  const k = `fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  return `<path class="tol" d="${d}" stroke="${OL}" stroke-width="${f1(w + 2.7)}" ${k}/><path d="${d}" stroke="${col}" stroke-width="${f1(w)}" ${k}/>` + (hl ? `<path d="${d}" stroke="${hl}" stroke-width="${f1(w * .28)}" ${k} opacity=".55" transform="translate(${f1(-w * .18)} ${f1(-w * .18)})"/>` : '');
}
const mid = (a, b, bx = 0, by = 0) => [(a[0] + b[0]) / 2 + bx, (a[1] + b[1]) / 2 + by];

// ---------------- UMANOIDI ----------------
const SKINS = ['s', 's', 's2', 's3', 's', 's4'];
function hWeapon(k, P, g) {
  const me = `url(#${g}me)`, go = `url(#${g}go)`, fx = `url(#${g}fx)`;
  const grip = (len = 10) => `<path d="M-2.4 -1 h4.8 v${len} h-4.8Z" fill="${P.dark}" ${O(1)}/>`;
  const shaft = (a, b, c = '#8a6a4a') => `<path d="M0 ${a} V${b}" stroke="${OL}" stroke-width="5.6" stroke-linecap="round"/><path d="M0 ${a} V${b}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  switch (k) {
    case 'sword': return `<path d="M-3.2 -6 V-56 L0 -66 L3.2 -56 V-6Z" fill="${me}" ${O(1.4)}/><path d="M0 -10 V-60" stroke="#fff" stroke-width="1" opacity=".85"/><path d="M-11 -7 Q0 -10 11 -7 V-2 Q0 -5 -11 -2Z" fill="${go}" ${O(1.2)}/>${grip()}<circle cx="0" cy="11" r="2.4" fill="${P.acc}" ${O(.8)}/>`;
    case 'great': return `<path d="M-5.5 -8 V-70 L0 -82 L5.5 -70 V-8Z" fill="${me}" ${O(1.5)}/><path d="M0 -12 V-74" stroke="#fff" stroke-width="1.3" opacity=".85"/><path d="M-1.5 -20 V-60" stroke="${P.acc}" stroke-width="1.6" opacity=".7"/><path d="M-15 -9 L-10 -4 H10 L15 -9 L10 -12 H-10Z" fill="${go}" ${O(1.3)}/>${grip(14)}<circle cx="0" cy="15" r="3" fill="${P.acc}" ${O(.8)}/>`;
    case 'katana': return `<path d="M-1.8 -4 Q5 -40 -1 -72 Q9 -40 2.6 -4Z" fill="${me}" ${O(1.2)}/><ellipse cx="0" cy="-3" rx="6.5" ry="2.2" fill="${go}" ${O(1)}/><path d="M-2.4 -1 h4.8 v15 h-4.8Z" fill="${P.dark}" ${O(1)}/><path d="M-2.4 3 l4.8 3 M-2.4 8 l4.8 3" stroke="#fff" stroke-width=".8"/>`;
    case 'dagger': return `<path d="M-2.4 -4 V-24 L0 -32 L2.4 -24 V-4Z" fill="${me}" ${O(1.2)}/><path d="M-7 -5 h14 v3 h-14Z" fill="${go}" ${O(1)}/>${grip(7)}`;
    case 'spear': return shaft(30, -54) + `<path d="M0 -78 L6.5 -56 L0 -51 L-6.5 -56Z" fill="${me}" ${O(1.3)}/><path d="M-5 -51 h10" stroke="${P.acc}" stroke-width="3" stroke-linecap="round"/><path d="M0 -50 q-6 6 -4 14 M0 -50 q6 6 4 14" stroke="${P.acc}" stroke-width="1.6" fill="none"/>`;
    case 'lance': return `<path d="M-7 0 L0 -88 L7 0Z" fill="${me}" ${O(1.4)}/><path d="M0 -6 L0 -80" stroke="#fff" stroke-width="1" opacity=".7"/><ellipse cx="0" cy="0" rx="10" ry="4" fill="${go}" ${O(1.2)}/>${grip(10)}`;
    case 'axe': return shaft(24, -46) + `<path d="M1 -48 Q28 -58 30 -30 Q26 -18 1 -24Z" fill="${me}" ${O(1.4)}/><path d="M6 -44 Q24 -48 25 -32" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8"/><path d="M-1 -46 Q-12 -44 -12 -34 L-1 -32Z" fill="${me}" ${O(1.2)}/>`;
    case 'hammer': return shaft(24, -40) + `<path d="M-16 -58 h32 v18 h-32Z" fill="${me}" ${O(1.5)}/><path d="M-16 -52 h32" stroke="${P.acc}" stroke-width="3"/><path d="M-13 -55 h10" stroke="#fff" stroke-width="1.4" opacity=".8"/>`;
    case 'staff': return shaft(34, -48, '#c9a040') + `<path d="M-7 -50 Q0 -66 7 -50" fill="none" ${O(2)}/><circle cx="0" cy="-58" r="12" fill="${P.acc}" opacity=".3"/><circle cx="0" cy="-58" r="6.5" fill="${P.acc}" ${O(1.4)}/><circle cx="-2" cy="-60" r="2" fill="#fff"/>${sparkle(10, -66, 4)}`;
    case 'scythe': return shaft(36, -54, '#6a4a3a') + `<path d="M0 -52 Q-36 -64 -48 -32 Q-32 -46 0 -43Z" fill="${me}" ${O(1.5)}/><path d="M-4 -50 Q-30 -56 -42 -38" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8"/><circle cx="0" cy="-48" r="3.4" fill="${P.acc}" ${O(.8)}/>`;
    case 'trident': return shaft(32, -46, '#c9a040') + `<path d="M-12 -46 V-64 l2.5 -6 2.5 6 V-52 Q0 -48 7 -52 V-64 l2.5 -6 2.5 6 V-46 Q0 -38 -12 -46Z" fill="${me}" ${O(1.3)}/><path d="M-2.4 -50 V-74 l2.4 -7 2.4 7 V-50Z" fill="${me}" ${O(1.3)}/>`;
    case 'orb': return `<circle cx="0" cy="-12" r="13" fill="${P.acc}" opacity=".28"/><circle cx="0" cy="-12" r="6.5" fill="${P.light}" ${O(1.2)}/><circle cx="-2" cy="-14" r="2" fill="#fff"/>${sparkle(10, -22, 4)}${sparkle(-9, -4, 3, P.acc)}`;
    case 'book': return `<g transform="translate(8 -18) rotate(-8)"><path d="M-13 0 Q-6 -5 0 0 Q6 -5 13 0 V11 Q6 6 0 11 Q-6 6 -13 11Z" fill="#fffaf0" ${O(1.2)}/><path d="M0 0 V11" ${O(1)}/><path d="M-10 3 h7 M-10 6 h6 M3 3 h7 M3 6 h6" stroke="${P.dark}" stroke-width=".8"/><circle cx="0" cy="-6" r="9" fill="${P.acc}" opacity=".25"/>${sparkle(0, -10, 3.5)}</g>`;
    case 'flame': return `<path d="M0 -4 Q-12 -14 -4 -30 Q-2 -20 2 -22 Q0 -32 8 -40 Q8 -26 12 -16 Q12 -4 0 -4Z" fill="${fx}" ${O(1)}/><circle cx="0" cy="-14" r="12" fill="${P.fx}" opacity=".25"/>`;
    case 'fist': return `<circle cx="0" cy="0" r="10" fill="${P.acc}" opacity=".35"/><circle cx="0" cy="0" r="6" fill="${P.light}" opacity=".6"/>${sparkle(8, -8, 4)}`;
    default: return '';
  }
}
// poses: punti in coordinate standard (spalle 86/114,60; anche 93/107,96); hipY abbassa il busto, lift solleva tutto
const HPOSE = {
  stand: { L: [[80, 76], [78, 92]], R: [[122, 76], [128, 90]], LL: [[91, 110], [89, 123]], RL: [[109, 110], [111, 123]], w: -8 },
  action: { L: [[76, 66], [64, 60]], R: [[128, 50], [132, 32]], LL: [[86, 110], [78, 123]], RL: [[114, 108], [122, 123]], w: 25, tilt: -6, expr: 'shout' },
  cast: { L: [[72, 50], [68, 34]], R: [[128, 50], [132, 34]], LL: [[91, 110], [88, 123]], RL: [[109, 110], [112, 123]], w: 2, tilt: -4, expr: 'calm' },
  guard: { hipY: 102, L: [[82, 78], [100, 76]], R: [[120, 80], [116, 74]], LL: [[80, 110], [70, 123]], RL: [[122, 108], [132, 123]], w: 55, expr: 'grim' },
  lunge: { hipY: 101, lean: 9, L: [[74, 70], [62, 80]], R: [[132, 62], [148, 60]], LL: [[82, 112], [66, 123]], RL: [[124, 106], [136, 123]], w: 84, expr: 'shout' },
  leap: { lift: -14, L: [[70, 54], [60, 42]], R: [[130, 50], [140, 36]], LL: [[84, 104], [90, 116]], RL: [[118, 100], [124, 110]], w: 38, tilt: -8, expr: 'shout' },
  kneel: { hipY: 108, L: [[80, 78], [90, 88]], R: [[124, 78], [130, 92]], LL: [[84, 123], [68, 122]], RL: [[120, 106], [120, 123]], w: 180, tilt: 6, expr: 'grim' },
  float: { lift: -10, L: [[76, 74], [64, 84]], R: [[124, 74], [136, 84]], LL: [[96, 110], [97, 122]], RL: [[104, 110], [104, 121]], w: -20, expr: 'calm' },
  crossed: { L: [[84, 80], [110, 72]], R: [[116, 80], [90, 72]], LL: [[89, 110], [86, 123]], RL: [[111, 110], [114, 123]], w: 0, back: true, expr: 'grim' },
  point: { L: [[80, 78], [90, 92]], R: [[132, 52], [150, 40]], LL: [[87, 110], [82, 123]], RL: [[112, 110], [118, 123]], w: 60, expr: 'shout' },
  aim: { L: [[70, 62], [56, 62]], R: [[110, 70], [98, 64]], LL: [[86, 110], [80, 123]], RL: [[112, 110], [118, 123]], w: 0, tilt: 0, expr: 'grim' },
};
const HPOSE_MAP = { roar: 'action', fly: 'leap', pounce: 'lunge', spread: 'cast', dive: 'leap' };
function hHead(r, P, g, o, hair, hstyle, skin, expr) {
  const ec = o.eyeCol || P.eye, ang = o.angry || expr === 'shout' || expr === 'grim';
  if (o.skull) return `<path d="M86 40 Q86 22 100 22 Q114 22 114 40 Q114 50 108 52 L106 58 H94 L92 52 Q86 50 86 40Z" fill="#efe9dc" ${O()}/><ellipse cx="94" cy="40" rx="4" ry="5" fill="${OL}"/><ellipse cx="106" cy="40" rx="4" ry="5" fill="${OL}"/><circle cx="94" cy="40" r="1.8" fill="${ec}"/><circle cx="106" cy="40" r="1.8" fill="${ec}"/><circle cx="94" cy="40" r="4" fill="${ec}" opacity=".3"/><circle cx="106" cy="40" r="4" fill="${ec}" opacity=".3"/><path d="M96 54 v4 M100 54 v4 M104 54 v4" ${O(1)}/><path d="M98 46 l2 3 2 -3" fill="${OL}"/>`;
  if (o.robot) return `<path d="M86 42 Q86 24 100 24 Q114 24 114 42 L110 54 H90Z" fill="url(#${g}me)" ${O()}/><path d="M88 38 H112 L110 46 H90Z" fill="${P.bg1}" ${O(1.2)}/><path d="M91 42 H109" stroke="${ec}" stroke-width="2.4"/><path d="M91 42 H109" stroke="#fff" stroke-width=".8"/><path d="M100 24 L92 12 L100 18 L108 12Z" fill="url(#${g}go)" ${O(1.2)}/><path d="M86 40 l-6 -4 v10Z M114 40 l6 -4 v10Z" fill="${P.main}" ${O(1)}/>`;
  const sk = `url(#${g}${skin})`;
  const lash = o.fem ? `<path d="M88 36 l-2.5 -2 M112 36 l2.5 -2" ${O(1.2)}/>` : '';
  const eyes = expr === 'calm' && !o.angry ? `<path d="M90 40 Q94 43 98 40 M102 40 Q106 43 110 40" ${O(1.4)} fill="none"/>` : eye(94, 40, .62, ec, { round: !ang, angry: ang }) + eye(106, 40, .62, ec, { round: !ang, angry: ang });
  const mouth = expr === 'shout' ? `<path d="M96 48 Q100 47 104 48 Q103 54 100 54 Q97 54 96 48Z" fill="#5a1020" ${O(1)}/><path d="M97 48.5 h6" stroke="#fff" stroke-width="1"/>`
    : expr === 'grim' ? `<path d="M97 50 h6" ${O(1.1)}/>` : expr === 'smirk' ? `<path d="M97 49 Q101 51 104 47" ${O(1.1)} fill="none"/>` : `<path d="M98 49 Q100 51 102 49" ${O(1)} fill="none"/>`;
  const H = {
    spiky: `<path d="M84 38 L76 24 L88 26 L86 10 L96 20 L100 4 L106 18 L116 8 L114 26 L126 22 L116 38 L112 28 L106 34 L100 24 L94 34 L88 28Z" fill="${hair}" ${O(1.6)}/>`,
    bob: `<path d="M84 46 Q80 14 100 14 Q120 14 116 46 L112 32 Q100 26 88 32Z" fill="${hair}" ${O(1.6)}/>`,
    short: `<path d="M84 36 Q82 16 100 14 Q120 14 117 38 L114 30 L110 36 L106 26 L100 34 L94 26 L90 36 L86 30Z" fill="${hair}" ${O(1.6)}/>`,
    long: `<path d="M86 32 Q74 58 80 82 L90 58Z M114 32 Q126 58 120 82 L110 58Z" fill="${hair}" ${O(1.4)}/><path d="M84 36 Q82 16 100 14 Q120 14 117 38 L112 28 L104 32 L98 24 L92 32 L88 28Z" fill="${hair}" ${O(1.6)}/>`,
    pony: `<path d="M114 24 Q138 26 136 56 Q130 42 116 34Z" fill="${hair}" ${O(1.4)}/><path d="M84 36 Q82 16 100 14 Q120 14 117 38 L112 28 L104 32 L98 24 L92 32 L88 28Z" fill="${hair}" ${O(1.6)}/><circle cx="116" cy="26" r="2.4" fill="${P.acc}" ${O(.8)}/>`,
    twin: `<path d="M86 26 Q64 30 68 60 Q76 46 86 36Z M114 26 Q136 30 132 60 Q124 46 114 36Z" fill="${hair}" ${O(1.4)}/><path d="M84 36 Q82 16 100 14 Q120 14 117 38 L112 28 L104 32 L98 24 L92 32 L88 28Z" fill="${hair}" ${O(1.6)}/>`,
    wild: `<path d="M82 44 L70 34 L80 30 L70 18 L86 20 L84 6 L96 14 L102 0 L108 14 L120 6 L118 20 L132 18 L122 30 L132 36 L118 42 L114 28 L100 24 L86 28Z" fill="${hair}" ${O(1.6)}/>`,
    bun: `<circle cx="100" cy="12" r="7" fill="${hair}" ${O(1.4)}/><path d="M84 38 Q82 16 100 16 Q118 16 116 38 L112 28 Q100 22 88 28Z" fill="${hair}" ${O(1.6)}/><path d="M94 12 h12" stroke="${P.acc}" stroke-width="2"/>`,
    side: `<path d="M84 40 Q80 14 104 14 Q122 16 118 34 L114 26 Q104 22 96 30 Q90 34 88 50Z" fill="${hair}" ${O(1.6)}/><path d="M88 50 Q84 60 86 68" stroke="${hair}" stroke-width="4" fill="none"/>`,
    bald: '',
  };
  const ears = o.ears === 'elf' ? `<path d="M87 40 L74 30 L86 46Z M113 40 L126 30 L114 46Z" fill="${sk}" ${O(1.2)}/>` : '';
  const animal = o.ears === 'fox' ? `<path d="M86 22 L82 2 L96 16Z M114 22 L118 2 L104 16Z" fill="${hair}" ${O(1.4)}/><path d="M87 18 L85 8 L92 15Z M113 18 L115 8 L108 15Z" fill="#ffb3c6"/>` : '';
  const horns = o.horns ? `<path d="M88 24 Q76 14 78 0 Q84 12 92 18Z M112 24 Q124 14 122 0 Q116 12 108 18Z" fill="url(#${g}d)" ${O(1.4)}/>` : '';
  const beard = o.beard ? `<path d="M88 44 Q90 62 100 66 Q110 62 112 44 Q106 52 100 50 Q94 52 88 44Z" fill="${o.beard === true ? '#d8d8e0' : o.beard}" ${O(1.3)}/>` : '';
  const patch = o.patch ? `<path d="M88 34 L114 30" ${O(1)}/><ellipse cx="106" cy="40" rx="5" ry="4.4" fill="${OL}"/>` : '';
  const mask = o.mask ? `<path d="M88 44 Q100 42 112 44 L110 54 Q100 58 90 54Z" fill="${P.bg1}" ${O(1.2)}/>` : '';
  const blush = !ang && !o.mask && !o.beard ? `<ellipse cx="90" cy="46" rx="2.6" ry="1.3" fill="#ff8aa8" opacity=".5"/><ellipse cx="110" cy="46" rx="2.6" ry="1.3" fill="#ff8aa8" opacity=".5"/>` : '';
  const scar = o.scar ? `<path d="M108 32 l4 12" stroke="#b04a4a" stroke-width="1.2"/>` : '';
  return `${ears}<path d="M87 38 Q87 22 100 22 Q113 22 113 38 Q113 50 100 56 Q87 50 87 38Z" fill="${sk}" ${O()}/>${blush}${eyes}${lash}${o.mask ? '' : mouth}${beard}${mask}${patch}${scar}${H[hstyle] || ''}${animal}${horns}<path d="M92 20 Q100 16 108 20" stroke="#fff" stroke-width="1.4" fill="none" opacity="${hstyle === 'bald' ? 0 : .6}"/>`;
}
function hHat(o, g, P) {
  const dark = `url(#${g}d)`;
  return o.hat === 'witch' ? `<path d="M80 26 Q98 22 120 26 L108 -8 Q96 4 80 26Z" fill="${dark}" ${O(1.6)}/><path d="M72 26 Q100 18 128 26 Q100 32 72 26Z" fill="${dark}" ${O(1.6)}/><path d="M86 24 Q100 20 114 24" stroke="${P.acc}" stroke-width="2.4"/>`
    : o.hat === 'pirate' ? `<path d="M74 26 Q100 2 126 26 Q100 20 74 26Z" fill="#2a1a2a" ${O(1.6)}/><path d="M80 24 Q100 16 120 24" stroke="#d8b040" stroke-width="1.6" fill="none"/><circle cx="100" cy="16" r="3" fill="#fff" ${O(.8)}/>`
    : o.hat === 'crown' ? `<path d="M88 22 L90 8 L95 16 L100 4 L105 16 L110 8 L112 22Z" fill="url(#${g}go)" ${O(1.4)}/><circle cx="100" cy="12" r="1.8" fill="${P.eye}"/>`
    : o.hat === 'tiara' ? `<path d="M90 22 Q100 12 110 22 Q100 18 90 22Z" fill="url(#${g}go)" ${O(1.2)}/><circle cx="100" cy="16" r="2" fill="${P.acc}" ${O(.6)}/>`
    : o.hat === 'helm' ? `<path d="M85 36 Q84 16 100 14 Q116 16 115 36 L110 30 H90Z" fill="url(#${g}me)" ${O(1.6)}/><path d="M100 14 L100 4 L104 10Z" fill="${P.main}" ${O(1)}/><path d="M90 30 H110" stroke="${P.dark}" stroke-width="1.2"/>`
    : o.hat === 'horned' ? `<path d="M85 36 Q84 16 100 14 Q116 16 115 36 L110 30 H90Z" fill="url(#${g}me)" ${O(1.6)}/><path d="M86 26 Q72 20 70 6 Q80 16 90 20Z M114 26 Q128 20 130 6 Q120 16 110 20Z" fill="#f4eee0" ${O(1.3)}/>`
    : o.hat === 'kabuto' ? `<path d="M83 34 Q84 14 100 13 Q116 14 117 34 L122 38 L112 32 H88 L78 38Z" fill="${dark}" ${O(1.6)}/><path d="M100 16 L88 0 Q96 8 100 10 Q104 8 112 0Z" fill="url(#${g}go)" ${O(1.2)}/>`
    : o.hat === 'hood' ? `<path d="M80 50 Q76 10 100 8 Q124 10 120 50 Q114 30 100 28 Q86 30 80 50Z" fill="${dark}" ${O(1.6)}/>`
    : o.hat === 'band' ? `<path d="M86 28 Q100 22 114 28 L114 32 Q100 26 86 32Z" fill="${P.acc}" ${O(1)}/><path d="M114 30 Q126 34 132 46 M114 30 Q124 30 134 36" stroke="${P.acc}" stroke-width="2.4" fill="none"/>`
    : o.hat === 'veil' ? `<path d="M84 30 Q100 10 116 30 L122 70 Q100 62 78 70Z" fill="#fff" opacity=".45" ${O(1)}/>`
    : '';
}
DRAW.humanoid = function (r, P, g, o) {
  const HAIRS = ['#2a1a14', '#6b3a1a', '#c97a2a', '#f2d27a', '#e8e8f0', '#3a5aa8', '#a83a5a', '#2a7a5a', '#7a3aa8', '#1a1a2a', '#e04a3a', '#ff9ad0'];
  const hair = o.hair || pick(r, HAIRS);
  const hstyle = o.hstyle || (o.fem || o.longHair ? pick(r, ['long', 'pony', 'twin', 'bun', 'side', 'long']) : o.big ? pick(r, ['wild', 'short', 'bald']) : pick(r, ['spiky', 'bob', 'short', 'wild', 'side', 'pony', 'spiky']));
  const outfit = o.robe ? pick(r, ['robe', 'robe', 'dress']) : o.armor ? pick(r, ['armor', 'armor', 'plate']) : o.fem ? pick(r, ['dress', 'tunic', 'coat', 'armor']) : pick(r, ['tunic', 'coat', 'armor', 'martial', 'plate']);
  const weapon = o.weapon === 'none' ? (o.robe ? pick(r, ['orb', 'none', 'book']) : pick(r, ['none', 'fist', 'orb'])) : o.weapon === 'sword' ? (o.big ? 'great' : pick(r, ['sword', 'sword', 'great', 'spear', 'axe', 'lance', 'hammer'])) : o.weapon === 'staff' ? pick(r, ['staff', 'staff', 'orb', 'book']) : (o.weapon || pick(r, ['sword', 'spear', 'axe', 'dagger', 'fist']));
  const build = o.big ? 'broad' : o.small ? 'chibi' : o.fem ? pick(r, ['femme', 'femme', 'slim']) : o.masc ? pick(r, ['broad', 'normal', 'normal', 'heavy']) : pick(r, ['slim', 'normal', 'broad', 'normal', 'heavy']);
  const B = { slim: [.88, .82, .9, 6.5], normal: [1, .95, 1, 7.5], broad: [1.22, 1.05, 1.05, 9], heavy: [1.18, 1.25, 1.15, 9.5], femme: [.86, .76, 1.02, 6.2], chibi: [.9, .9, .95, 7] }[build];
  const [sw, ww, hw, lw] = B;
  const isMagic = ['staff', 'orb', 'book', 'none', 'flame'].includes(weapon);
  let pn = HPOSE_MAP[o.pose] || o.pose;
  if (!HPOSE[pn]) pn = weapon === 'bow' ? 'aim' : isMagic ? pick(r, o.robe || o.wings ? ['cast', 'float', 'stand', 'point', 'cast'] : ['cast', 'stand', 'point', 'crossed', 'action'])
    : pick(r, ['stand', 'action', 'guard', 'lunge', 'leap', 'kneel', 'crossed', 'action', 'point']);
  if (o.tail && ['kneel', 'lunge', 'guard', 'leap'].includes(pn)) pn = 'float';
  const p = HPOSE[pn], hipY = p.hipY || 96, lift = p.lift || 0, lean = p.lean || 0, up = hipY - 96;
  const skin = o.skull ? null : o.robot ? null : (o.skin || pick(r, SKINS));
  const skf = skin ? `url(#${g}${skin})` : o.robot ? `url(#${g}me)` : '#efe9dc';
  const sleeve = outfit === 'armor' || outfit === 'plate' ? P.main : outfit === 'martial' ? null : P.dark;
  const sh = (x) => 100 + (x - 100) * sw; // allarga spalle
  const SL = [sh(86), 60], SR = [sh(114), 60], dxL = SL[0] - 86, dxR = SR[0] - 114;
  const armPts = (S, A, dx) => [S, [A[0][0] + dx, A[0][1]], [A[1][0] + dx, A[1][1]]];
  const AL = armPts(SL, p.L, dxL), AR = armPts(SR, p.R, dxR);
  const HL = [100 - 7 * hw, hipY], HR = [100 + 7 * hw, hipY];
  const armCol = sleeve || P.light;
  const arm = (A, front) => tube(A, lw, sleeve ? (front ? sleeve : shade(sleeve)) : (skin === 's3' ? '#9a6a46' : skin === 's2' ? '#d9a273' : '#f6cfae'), P.light, true)
    + (outfit === 'armor' || outfit === 'plate' ? `<circle cx="${f1(A[1][0])}" cy="${f1(A[1][1])}" r="${f1(lw * .62)}" fill="url(#${g}me)" ${O(1)}/>` : '')
    + `<circle cx="${f1(A[2][0])}" cy="${f1(A[2][1])}" r="${f1(lw * .55)}" fill="${skf}" ${O(1.1)}/>`;
  const shoe = (F, d) => `<path d="M${f1(F[0] - 4)} ${f1(F[1] - 3)} h${f1(6 + d * 2)} q${f1(3 + d)} 0 ${f1(3 + d)} 3.4 h-${f1(9 + d * 3)}Z" fill="url(#${g}me)" ${O(1.1)}/>`;
  const legs = o.tail ? `<path d="M${f1(HL[0] - 2)} ${hipY - 4} Q${HL[0] - 6} ${hipY + 18} 100 ${hipY + 26} Q118 ${hipY + 32} 132 ${hipY + 18} L${HR[0] + 2} ${hipY - 4}Z" fill="${o.tail}" ${O()}/><path d="M132 ${hipY + 18} l14 -14 l-2 16 l10 4 Z" fill="${o.tail}" ${O(1.3)}/>${[0, 1, 2].map(i => `<path d="M${96 + i * 8} ${hipY + 6 + i * 4} q4 3 8 0" stroke="#fff" stroke-width="1" fill="none" opacity=".6"/>`).join('')}`
    : tube([HL, ...p.LL], lw + 1, shade(P.dark), null) + shoe(p.LL[1], 0) + tube([HR, ...p.RL], lw + 1, P.dark, P.main) + shoe(p.RL[1], 1);
  const footMax = Math.max(p.LL[1][1], p.RL[1][1]) - up;
  const torso = `<path d="M${f1(sh(84))} 58 Q100 52 ${f1(sh(116))} 58 L${f1(100 + 12 * ww)} 84 L${f1(100 + 14 * hw)} 97 Q100 101 ${f1(100 - 14 * hw)} 97 L${f1(100 - 12 * ww)} 84Z" fill="${outfit === 'martial' ? skf : `url(#${g}m)`}" ${O()}/>`;
  const outfitArt = {
    tunic: `<path d="M${f1(100 - 12 * ww)} 84 L${f1(100 + 12 * ww)} 84" stroke="url(#${g}go)" stroke-width="3"/><path d="M100 56 L94 70 L100 76 L106 70Z" fill="${P.light}" ${O(1.2)}/>`,
    coat: `<path d="M${f1(sh(84))} 60 L${f1(100 - 16 * hw)} 112 L94 106 L100 76 L106 106 L${f1(100 + 16 * hw)} 112 L${f1(sh(116))} 60Z" fill="url(#${g}d)" ${O()}/><path d="M100 58 V96" ${O(1.2)}/><circle cx="104" cy="70" r="1.6" fill="url(#${g}go)"/><circle cx="104" cy="80" r="1.6" fill="url(#${g}go)"/><path d="M90 56 L100 66 L110 56" fill="${P.light}" ${O(1)}/>`,
    armor: `<path d="M${f1(sh(86))} 60 Q100 56 ${f1(sh(114))} 60 L112 78 Q100 82 88 78Z" fill="url(#${g}me)" ${O(1.4)}/><circle cx="100" cy="68" r="3" fill="${P.eye}" ${O(1)}/><path d="M90 86 h20" stroke="${P.dark}" stroke-width="1.4"/>`,
    plate: `<path d="M${f1(sh(84))} 60 Q100 54 ${f1(sh(116))} 60 L114 86 Q100 92 86 86Z" fill="url(#${g}me)" ${O(1.4)}/><path d="M100 58 V88 M88 70 Q100 74 112 70" stroke="${P.dark}" stroke-width="1.3" fill="none"/><path d="M92 62 Q100 59 104 61" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/>`,
    martial: `<path d="M${f1(sh(84))} 58 L100 80 L${f1(sh(116))} 58 L112 62 L100 72 L88 62Z" fill="url(#${g}m)" ${O(1.2)}/><path d="M92 72 Q100 76 108 72" stroke="#a8704a" stroke-width="1" fill="none"/>`,
    robe: `<path d="M100 56 L94 70 L100 76 L106 70Z" fill="${P.light}" ${O(1.2)}/><path d="M92 58 Q100 80 108 58" stroke="url(#${g}go)" stroke-width="2.4" fill="none"/>`,
    dress: `<path d="M90 60 Q100 66 110 60" stroke="${P.light}" stroke-width="2.4" fill="none"/><path d="M100 62 l-3 4 3 4 3 -4Z" fill="${P.acc}" ${O(.8)}/>`,
  }[outfit] || '';
  const belt = `<path d="M${f1(100 - 13 * hw)} 92 Q100 96 ${f1(100 + 13 * hw)} 92 L${f1(100 + 13.5 * hw)} 96 Q100 100 ${f1(100 - 13.5 * hw)} 96Z" fill="${outfit === 'martial' ? P.acc : `url(#${g}go)`}" ${O(1.1)}/>`;
  const flare = pn === 'action' || pn === 'leap' || pn === 'lunge' ? 10 : 0;
  const skirt = outfit === 'robe' ? `<path d="M${f1(100 - 13 * ww)} 86 L${f1(74 - flare)} ${f1(footMax)} Q100 ${f1(footMax + 4)} ${f1(126 + flare * .4)} ${f1(footMax)} L${f1(100 + 13 * ww)} 86Z" fill="url(#${g}m)" ${O()}/><path d="M92 92 L86 ${f1(footMax - 2)} M100 92 V${f1(footMax)} M108 92 L114 ${f1(footMax - 2)}" stroke="${P.dark}" stroke-width="1.2" opacity=".7"/><path d="M${f1(76 - flare)} ${f1(footMax - 3)} Q100 ${f1(footMax + 1)} ${f1(124 + flare * .4)} ${f1(footMax - 3)}" stroke="url(#${g}go)" stroke-width="2.4" fill="none"/>`
    : outfit === 'dress' ? `<path d="M${f1(100 - 12 * ww)} 86 Q${f1(80 - flare)} 102 ${f1(76 - flare)} 114 Q88 110 100 116 Q112 110 ${f1(124 + flare * .4)} 114 Q120 102 ${f1(100 + 12 * ww)} 86Z" fill="url(#${g}m)" ${O()}/><path d="M${f1(78 - flare)} 112 Q88 108 100 113 Q112 108 122 112" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/>`
    : outfit === 'coat' || outfit === 'plate' ? '' : `<path d="M${f1(100 - 14 * hw)} 96 L${f1(96 - 16 * hw)} 108 L100 104 L${f1(104 + 16 * hw)} 108 L${f1(100 + 14 * hw)} 96Z" fill="url(#${g}d)" ${O(1.2)}/>`;
  const pads = outfit === 'armor' || outfit === 'plate' || o.armor ? `<path d="M${f1(sh(78))} 64 Q${f1(sh(76))} 52 ${f1(sh(88))} 52 Q${f1(sh(94))} 56 ${f1(sh(92))} 62Z M${f1(sh(122))} 64 Q${f1(sh(124))} 52 ${f1(sh(112))} 52 Q${f1(sh(106))} 56 ${f1(sh(108))} 62Z" fill="url(#${g}me)" ${O(1.4)}/>` : '';
  const wind = flare ? -1 : 0;
  const cape = o.cape !== false && (o.cape || outfit === 'armor' || outfit === 'plate' || r() < .35) ? `<path d="M${f1(sh(86))} 56 Q${68 + wind * 20} 86 ${f1(62 + wind * 26)} ${f1(footMax - 2)} L100 ${f1(footMax - 10)} L${f1(138 + wind * 6)} ${f1(footMax - 2)} Q${132 + wind * 4} 86 ${f1(sh(114))} 56Z" fill="url(#${g}d)" ${O()}/><path d="M${f1(sh(88))} 60 Q${74 + wind * 18} 88 ${f1(70 + wind * 22)} ${f1(footMax - 6)}" stroke="${P.light}" stroke-width="1.1" fill="none" opacity=".5"/>` : '';
  const scarf = !cape && flare && r() < .6 ? `<path d="M94 56 Q70 46 40 ${50 + r() * 10} Q58 54 46 66 Q74 60 100 62Z" fill="${P.acc}" ${O(1.2)}/>` : '';
  const wings = o.wings ? `<g>${[-1, 1].map(d => `<path d="M${100 + d * 10} 60 Q${100 + d * 56} 16 ${100 + d * 76} 30 Q${100 + d * 62} 42 ${100 + d * 74} 52 Q${100 + d * 60} 60 ${100 + d * 68} 72 Q${100 + d * 42} 76 ${100 + d * 12} 76Z" fill="${o.wingCol || '#fff'}" ${O(1.6)}/>${[0, 1, 2].map(k => `<path d="M${100 + d * (24 + k * 14)} ${66 - k * 6} q${d * 8} -6 ${d * 14} -2" stroke="${o.wingCol ? P.dark : P.light}" stroke-width="1.2" fill="none"/>`).join('')}`).join('')}</g>` : '';
  const fwings = o.fairy ? [-1, 1].map(d => `<path d="M${100 + d * 6} 64 Q${100 + d * 40} 24 ${100 + d * 52} 44 Q${100 + d * 44} 62 ${100 + d * 8} 70Z M${100 + d * 6} 70 Q${100 + d * 36} 92 ${100 + d * 40} 82 Q${100 + d * 34} 72 ${100 + d * 8} 72Z" fill="#e8f8ff" opacity=".6" ${O(1)}/>`).join('') : '';
  const halo = o.halo ? `<ellipse cx="100" cy="10" rx="14" ry="4" fill="none" stroke="#fff6a8" stroke-width="3"/><ellipse cx="100" cy="10" rx="14" ry="4" fill="none" stroke="${OL}" stroke-width=".8"/>` : '';
  const expr = o.angry && p.expr === 'calm' ? 'grim' : (p.expr || (o.angry ? 'grim' : pick(r, ['smile', 'smirk', 'smile'])));
  const head = hHead(r, P, g, o, hair, hstyle, skin || 's', expr) + hHat(o, g, P) + halo;
  const hs = build === 'chibi' ? 1.28 : 1;
  const headG = `<g transform="rotate(${p.tilt || 0} 100 54) translate(100 56) scale(${hs}) translate(-100 -56)"><path d="M96 50 h8 v8 h-8Z" fill="${skf}" ${O(1)}/>${head}</g>`;
  const wk = weapon === 'bow' ? '' : weapon;
  const wpn = p.back && wk && !['orb', 'fist', 'flame', 'book', 'none'].includes(wk) ? `<g transform="translate(108 70) rotate(-35) scale(.9)">${hWeapon(wk, P, g)}</g>` : '';
  const hand = AR[2], wAng = p.w + (wk === 'staff' || wk === 'scythe' || wk === 'trident' || wk === 'spear' ? Math.max(-20, Math.min(30, p.w)) - p.w : 0);
  const inHand = !p.back && wk ? `<g transform="translate(${f1(hand[0])} ${f1(hand[1])}) rotate(${wk === 'orb' || wk === 'book' || wk === 'fist' || wk === 'flame' ? 0 : wAng})">${hWeapon(wk, P, g)}</g>` : '';
  const dual = wk === 'dagger' || (wk === 'katana' && r() < .3) ? `<g transform="translate(${f1(AL[2][0])} ${f1(AL[2][1])}) rotate(${-p.w * .6 - 20})">${hWeapon(wk, P, g)}</g>` : '';
  const bow = weapon === 'bow' ? `<g transform="translate(${f1(AL[2][0])} ${f1(AL[2][1])})"><path d="M2 -30 Q-16 0 2 30" stroke="${OL}" stroke-width="5" fill="none"/><path d="M2 -30 Q-16 0 2 30" stroke="#8a5a30" stroke-width="3" fill="none"/><path d="M2 -30 L${f1(AR[2][0] - AL[2][0])} ${f1(AR[2][1] - AL[2][1])} L2 30" stroke="#fff" stroke-width=".9" fill="none"/><path d="M${f1(AR[2][0] - AL[2][0])} ${f1(AR[2][1] - AL[2][1])} L-26 0" stroke="${OL}" stroke-width="2.4"/><path d="M-26 0 l6 -3 v6Z" fill="url(#${g}me)" ${O(.8)}/><circle cx="-24" cy="0" r="6" fill="${P.acc}" opacity=".35"/></g>` : '';
  const shield = o.shield ? `<g transform="translate(${f1(AL[2][0] - 4)} ${f1(AL[2][1])})"><path d="M-14 -16 h28 v14 q0 16 -14 22 q-14 -6 -14 -22Z" fill="url(#${g}m)" ${O(1.6)}/><path d="M-9 -12 h18 v10 q0 10 -9 15 q-9 -5 -9 -15Z" fill="url(#${g}me)" ${O(1)}/><circle cx="0" cy="-2" r="3.4" fill="${P.acc}" ${O(.8)}/></g>` : '';
  const fxl = flare ? `<path d="M22 40 L54 52 M16 70 L52 72 M24 100 L56 92" stroke="${P.fx}" stroke-width="2" opacity=".7"/>` : pn === 'cast' ? `<circle cx="100" cy="30" r="34" fill="none" stroke="${P.acc}" stroke-width="1.4" opacity=".55" stroke-dasharray="3 4"/>${sparkle(68, 30, 4)}${sparkle(132, 30, 4)}` : '';
  const armsOrder = pn === 'crossed' ? arm(AR, true) + arm(AL, true) : '';
  const upper = `<g transform="translate(0 ${up}) rotate(${lean} 100 96)">${wings}${fwings}${cape}${scarf}${wpn}${pn === 'crossed' ? '' : arm(AL, false)}${dual}${shield}${skirt}${torso}${outfitArt}${outfit === 'robe' || outfit === 'dress' ? '' : belt}${pads}${armsOrder}${headG}${pn === 'crossed' ? '' : inHand + arm(AR, true)}${bow}</g>`;
  const sc = o.big ? 1.15 : build === 'chibi' ? .84 : 1;
  const pet = o.pet === 'dragon' ? `<g transform="translate(40 ${pn === "leap" ? 56 : 46}) scale(.46) translate(-100 -76)">${DRAW.babyDragon(r, P, g, {})}</g>` : o.pet === 'shark' ? `<g transform="translate(4 70) scale(.5)">${DRAW.shark(r, P, g, {})}</g>` : '';
  return pet + shadow(pn === 'leap' || pn === 'float' ? 22 : 36) + `<g transform="translate(100 124) scale(${sc}) translate(-100 -124) translate(0 ${lift})">${fxl}${outfit === 'robe' ? '' : legs}${upper}${outfit === 'robe' && o.tail ? legs : ''}</g>`;
};
// tinta più scura per il lato in ombra
function shade(c) { if (!/^#[0-9a-f]{6}$/i.test(c)) return c; const n = parseInt(c.slice(1), 16), k = .72; return '#' + [16, 8, 0].map(s => Math.round(((n >> s) & 255) * k).toString(16).padStart(2, '0')).join(''); }

// ---------------- QUADRUPEDI ----------------
const BSPEC = {
  wolf: { len: 1, h: 1, leg: 1, lw: 7, head: 'canine', tail: 'bushy' }, fox: { len: .92, h: .85, leg: .9, lw: 6, head: 'canine', tail: 'fox', ear: 'big' },
  hyena: { len: 1, h: 1.05, leg: .95, lw: 7, head: 'canine', tail: 'stub', spots: true, mane: 'ridge' },
  cat: { len: .95, h: .88, leg: .95, lw: 6.5, head: 'feline', tail: 'long' }, tiger: { len: 1.12, h: 1, leg: 1, lw: 8, head: 'feline', tail: 'long', stripes: true },
  lynx: { len: .9, h: .9, leg: 1, lw: 6.5, head: 'feline', tail: 'stub', tufts: true }, lion: { len: 1.1, h: 1.05, leg: 1.02, lw: 8, head: 'feline', tail: 'tuft', mane: 'lion' },
  bear: { len: 1.15, h: 1.3, leg: .82, lw: 11, head: 'bear', tail: 'stub' }, boar: { len: 1.1, h: 1.15, leg: .72, lw: 8, head: 'boar', tail: 'curl', mane: 'ridge' },
  deer: { len: .95, h: .85, leg: 1.32, lw: 5.5, head: 'deer', tail: 'stub', antlers: true }, horse: { len: 1.12, h: .95, leg: 1.3, lw: 6.5, head: 'horse', tail: 'horse', mane: 'horse' },
  rhino: { len: 1.25, h: 1.25, leg: .78, lw: 11, head: 'rhino', tail: 'stub' }, ram: { len: 1, h: 1.05, leg: .95, lw: 6.5, head: 'ram', tail: 'stub', wool: true },
  hare: { len: .8, h: .85, leg: .8, lw: 6, head: 'hare', tail: 'puff' }, seal: { len: 1.15, h: 1, leg: .25, lw: 9, head: 'seal', tail: 'fin' },
  bull: { len: 1.2, h: 1.15, leg: .92, lw: 9, head: 'bull', tail: 'tuft' }, griffin: { len: 1.05, h: 1, leg: 1, lw: 7.5, head: 'eagle', tail: 'tuft', wings: 'feather' },
};
const BPOSES = ['stand', 'prowl', 'run', 'pounce', 'sit', 'roar', 'crouch', 'stand', 'run'];
function beastHead(sp, S, P, g, o, roar) {
  const m = `url(#${g}m)`, b = `url(#${g}b)`, ey = (x, y, k = .85, op = {}) => eye(x, y, k, P.eye, Object.assign({ angry: !['deer', 'hare', 'seal', 'horse'].includes(S.head) || roar }, op));
  const jaw = roar ? `<path d="M6 6 L28 12 Q26 20 10 18Z" fill="${m}" ${O(1.3)}/><path d="M6 6 L26 8 L24 14 L8 14Z" fill="#5a1020"/><path d="M10 8 l2 3 2 -3 M18 8 l2 3 2 -3" stroke="#fff" stroke-width="1.2" fill="none"/>` : '';
  const H = {
    canine: `${S.ear === 'big' ? `<path d="M-6 -12 L-8 -38 L8 -18Z M4 -14 L12 -38 L18 -12Z" fill="${m}" ${O(1.4)}/><path d="M-4 -16 L-6 -32 L4 -18Z" fill="#ffb3c6"/>` : `<path d="M-6 -10 L-6 -32 L8 -16Z M4 -12 L14 -32 L16 -10Z" fill="${m}" ${O(1.4)}/><path d="M-4 -14 L-4 -26 L3 -16Z" fill="#ffb3c6"/>`}
      <path d="M-14 0 Q-14 -20 4 -20 Q20 -20 22 -6 L38 0 Q40 8 32 10 L${roar ? 12 : 10} 12 Q-12 14 -14 0Z" fill="${m}" ${O()}/><path d="M20 2 Q30 2 38 2 Q38 8 30 9 Q22 9 20 2Z" fill="${b}" ${O(1)}/><ellipse cx="37" cy="0" rx="3" ry="2.2" fill="${OL}"/>${jaw}${ey(10, -8)}${S.spots ? `<circle cx="-6" cy="-6" r="2" fill="${P.dark}"/><circle cx="2" cy="4" r="1.6" fill="${P.dark}"/>` : ''}`,
    feline: `${S.tufts ? `<path d="M-8 -12 L-8 -34 L4 -18Z M6 -14 L16 -34 L16 -12Z" fill="${m}" ${O(1.4)}/><path d="M-8 -34 l-2 -6 M16 -34 l2 -6" ${O(1.6)}/>` : `<path d="M-8 -10 L-6 -28 L6 -16Z M6 -14 L14 -30 L18 -10Z" fill="${m}" ${O(1.4)}/>`}<path d="M-6 -14 L-5 -24 L3 -16Z" fill="#ffb3c6"/>
      <path d="M-14 -2 Q-14 -22 4 -22 Q22 -22 24 -6 Q30 0 28 6 Q24 14 8 14 Q-12 14 -14 -2Z" fill="${m}" ${O()}/><path d="M14 2 Q22 -2 28 4 Q26 12 18 12 Q12 10 14 2Z" fill="${b}" ${O(1)}/><path d="M27 1 l-4 0 2 3Z" fill="${OL}"/>${jaw}
      <path d="M20 6 l16 -3 M20 8 l16 3" stroke="#fff" stroke-width=".9"/>${S.stripes ? `<path d="M-10 -14 q6 2 4 8 M-4 -20 q4 4 2 8 M4 -21 q2 4 0 8" stroke="${OL}" stroke-width="2" fill="none"/>` : ''}${ey(8, -6, .9)}`,
    bear: `<circle cx="-6" cy="-18" r="7" fill="${m}" ${O(1.5)}/><circle cx="12" cy="-20" r="7" fill="${m}" ${O(1.5)}/><circle cx="-6" cy="-18" r="3.4" fill="#ffb3c6"/>
      <path d="M-16 0 Q-16 -24 4 -24 Q24 -24 26 -6 Q36 -2 34 6 Q30 14 12 14 Q-14 16 -16 0Z" fill="${m}" ${O()}/><path d="M18 -2 Q30 -4 34 4 Q30 12 22 12 Q16 8 18 -2Z" fill="${b}" ${O(1)}/><ellipse cx="32" cy="1" rx="3.4" ry="2.6" fill="${OL}"/>${jaw}${ey(8, -8)}`,
    boar: `<path d="M-6 -14 L-10 -28 L4 -18Z M8 -16 L10 -30 L18 -16Z" fill="${m}" ${O(1.4)}/><path d="M-16 0 Q-16 -22 6 -22 Q26 -20 30 -4 L36 -4 Q40 4 36 12 L14 14 Q-14 16 -16 0Z" fill="${m}" ${O()}/><ellipse cx="37" cy="4" rx="4" ry="7" fill="${b}" ${O(1.2)}/><circle cx="36" cy="2" r="1.2" fill="${OL}"/><circle cx="37" cy="7" r="1.2" fill="${OL}"/>
      <path d="M26 10 Q30 0 40 -6 Q34 4 32 12Z" fill="#fffbe6" ${O(1.2)}/>${jaw}${ey(10, -8)}`,
    deer: `<path d="M-6 -12 Q-24 -20 -22 -26 Q-10 -24 -2 -16Z M8 -14 Q20 -28 26 -26 Q20 -16 12 -12Z" fill="${m}" ${O(1.3)}/>${S.antlers ? `<path d="M-2 -18 Q-8 -40 -22 -54 M-8 -36 L-22 -40 M-12 -46 L-6 -60 M8 -18 Q14 -42 30 -56 M16 -38 L30 -38 M22 -48 L18 -62" stroke="${OL}" stroke-width="5.4" fill="none" stroke-linecap="round"/><path d="M-2 -18 Q-8 -40 -22 -54 M-8 -36 L-22 -40 M-12 -46 L-6 -60 M8 -18 Q14 -42 30 -56 M16 -38 L30 -38 M22 -48 L18 -62" stroke="${o.antlerCol || P.light}" stroke-width="2.8" fill="none" stroke-linecap="round"/>` : ''}
      <path d="M-12 -2 Q-12 -20 4 -20 Q16 -20 20 -8 L36 4 Q38 12 30 12 L8 12 Q-10 12 -12 -2Z" fill="${m}" ${O()}/><path d="M26 6 Q34 4 36 8 Q34 12 28 12Z" fill="${b}" ${O(1)}/><circle cx="35" cy="6" r="1.8" fill="${OL}"/>${ey(6, -8, .85, { round: true })}`,
    horse: `<path d="M-4 -16 L-2 -30 L6 -18Z" fill="${m}" ${O(1.3)}/><path d="M-12 -4 Q-14 -22 2 -22 Q14 -20 22 -4 L36 10 Q38 18 30 18 L18 16 Q-8 16 -12 -4Z" fill="${m}" ${O()}/><path d="M26 10 Q34 10 36 14 Q34 18 28 18Z" fill="${b}" ${O(1)}/><circle cx="33" cy="13" r="1.6" fill="${OL}"/>${ey(4, -8, .85, { round: true })}
      ${o.unicorn ? `<path d="M4 -20 L18 -50 L10 -18Z" fill="url(#${g}go)" ${O(1.4)}/><path d="M7 -26 l8 -2 M9 -32 l7 -2 M11 -38 l6 -2" stroke="#b8860b" stroke-width="1"/>` : ''}`,
    rhino: `<path d="M-4 -16 L-6 -28 L4 -18Z" fill="${m}" ${O(1.3)}/><path d="M-16 2 Q-16 -22 4 -22 Q24 -20 32 -2 Q42 6 38 14 L12 16 Q-14 18 -16 2Z" fill="${m}" ${O()}/><path d="M28 -2 L46 -28 L38 2Z" fill="url(#${g}go)" ${O(1.4)}/><path d="M16 -14 L24 -26 L22 -12Z" fill="url(#${g}go)" ${O(1.2)}/>${jaw}${ey(6, -8, .75)}`,
    ram: `<path d="M-12 -4 Q-12 -22 4 -22 Q18 -22 22 -8 L32 4 Q34 12 26 12 L8 12 Q-10 12 -12 -4Z" fill="${m}" ${O()}/><circle cx="31" cy="5" r="1.4" fill="${OL}"/>
      <path d="M-2 -18 Q-26 -28 -26 -6 Q-26 8 -12 6 Q-4 4 -8 -4 Q-12 -10 -16 -4" stroke="${OL}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-2 -18 Q-26 -28 -26 -6 Q-26 8 -12 6 Q-4 4 -8 -4 Q-12 -10 -16 -4" stroke="url(#${g}go)" stroke-width="6" fill="none" stroke-linecap="round"/>${ey(8, -8, .8)}`,
    bull: `<path d="M-14 -2 Q-14 -22 4 -22 Q22 -22 26 -6 Q36 0 34 10 Q28 16 12 16 Q-12 16 -14 -2Z" fill="${m}" ${O()}/><ellipse cx="28" cy="8" rx="8" ry="6" fill="${b}" ${O(1)}/><circle cx="26" cy="7" r="1.3" fill="${OL}"/><circle cx="31" cy="7" r="1.3" fill="${OL}"/>
      <path d="M-6 -18 Q-22 -22 -26 -38 Q-12 -28 0 -22Z M12 -20 Q26 -26 30 -42 Q20 -24 16 -18Z" fill="#fffbe6" ${O(1.3)}/><circle cx="28" cy="14" r="3" fill="none" stroke="url(#${g}go)" stroke-width="1.6"/>${ey(8, -8, .85)}`,
    hare: `<path d="M-4 -14 Q-16 -56 -4 -58 Q4 -40 4 -16Z M6 -16 Q14 -56 24 -52 Q20 -36 12 -14Z" fill="${m}" ${O(1.4)}/><path d="M-2 -20 Q-10 -48 -4 -50 Q0 -36 0 -20Z" fill="#ffb3c6"/>
      <path d="M-12 -2 Q-12 -20 4 -20 Q22 -20 26 -2 Q26 12 8 12 Q-10 12 -12 -2Z" fill="${m}" ${O()}/><ellipse cx="24" cy="2" rx="2.2" ry="1.8" fill="#ff8aa8" ${O(.6)}/><path d="M22 6 l12 -2 M22 8 l12 2" stroke="#fff" stroke-width=".8"/>${ey(10, -6, .9, { round: true })}`,
    seal: `<path d="M-12 0 Q-12 -20 6 -20 Q24 -20 26 -2 Q26 12 8 12 Q-10 12 -12 0Z" fill="${m}" ${O()}/><ellipse cx="22" cy="2" rx="6" ry="4.4" fill="${b}" ${O(1)}/><ellipse cx="25" cy="0" rx="2.2" ry="1.6" fill="${OL}"/><path d="M20 4 l14 -3 M20 6 l14 3" stroke="#fff" stroke-width=".8"/>
      ${o.tusk ? `<path d="M18 8 Q18 22 22 26 Q24 18 22 8Z M24 8 Q26 22 30 24 Q30 16 27 8Z" fill="#fffbe6" ${O(1.1)}/>` : ''}${ey(8, -6, .95, { round: true })}`,
    eagle: `<path d="M-12 -2 Q-14 -24 4 -24 Q22 -22 24 -8 Q32 -6 36 4 Q30 2 24 6 Q20 12 6 12 Q-10 12 -12 -2Z" fill="#fff" ${O()}/><path d="M22 -6 Q36 -6 38 6 Q32 4 26 8Z" fill="url(#${g}go)" ${O(1.3)}/><path d="M-6 -22 L-16 -34 L-2 -26 L4 -38 L8 -24" fill="#fff" ${O(1.2)}/>${ey(8, -10, .85, { angry: true })}`,
  };
  const mane = S.mane === 'lion' ? Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<path d="M2 -4 L${f1(2 + Math.cos(a) * 30)} ${f1(-4 + Math.sin(a) * 28)} L${f1(2 + Math.cos(a + .25) * 19)} ${f1(-4 + Math.sin(a + .25) * 18)}Z" fill="${o.maneCol || (i % 2 ? P.dark : P.acc)}" ${O(1.2)}/>`; }).join('')
    : S.mane === 'horse' ? `<path d="M-4 -20 Q-22 -16 -30 6 Q-20 0 -18 8 Q-12 -2 -8 4 Q-6 -10 2 -14Z" fill="${o.maneCol || P.acc}" ${O(1.3)}/>` : '';
  return mane + (H[S.head] || H.canine);
}
DRAW.beast = function (r, P, g, o) {
  let sp = o.species || pick(r, ['wolf', 'cat', 'fox', 'tiger', 'bear']);
  if (o.metal && !o.species) sp = 'wolf';
  if (sp === 'turtle') return DRAW.turtle(r, P, g, o);
  if (sp === 'ape') return DRAW.ape(r, P, g, o);
  const S = Object.assign({}, BSPEC[sp] || BSPEC.wolf);
  if (o.wings) S.wings = o.wings === true ? 'feather' : o.wings;
  let pose = { roar: 'roar', pounce: 'pounce', fly: 'run', action: 'pounce', spread: 'roar', stand: 'stand', dive: 'pounce' }[o.pose] || o.pose;
  if (!pose || !['stand', 'prowl', 'run', 'pounce', 'sit', 'roar', 'crouch', 'rear'].includes(pose)) pose = pick(r, sp === 'seal' ? ['stand', 'roar'] : sp === 'hare' ? ['sit', 'run', 'stand'] : sp === 'horse' || sp === 'deer' ? ['stand', 'run', 'rear', 'roar', 'run'] : sp === 'bear' ? ['stand', 'rear', 'roar', 'prowl'] : BPOSES);
  if (sp === 'seal' && !['stand', 'roar'].includes(pose)) pose = 'stand';
  const m = `url(#${g}m)`, rx = 30 * S.len, ry = 16 * S.h, L = 26 * S.leg, lw = S.lw * 1.45, ground = 123;
  const PZ = {
    stand: { tilt: 0, dy: 0, legs: [[4, 0, 1], [10, 0, 1], [-4, 0, 1], [4, 0, 1]], head: [6, -4], ht: 0 },
    prowl: { tilt: 4, dy: 6, legs: [[14, 0, 1], [-2, 0, 1], [-14, 0, 1], [6, 0, 1]], head: [10, 8], ht: 10 },
    run: { tilt: -4, dy: -10, legs: [[26, 12, 0], [18, 18, 0], [-28, 10, 0], [-20, 16, 0]], head: [10, 0], ht: -4 },
    pounce: { tilt: -20, dy: -10, legs: [[24, -6, 0], [18, 0, 0], [-6, 0, 1], [4, 0, 1]], head: [8, -4], ht: 10 },
    sit: { tilt: -30, dy: 0, legs: [[6, 0, 1], [12, 0, 1], [20, 0, 2], [26, 0, 2]], head: [2, -6], ht: 26 },
    roar: { tilt: -6, dy: 0, legs: [[12, 0, 1], [20, 0, 1], [-6, 0, 1], [2, 0, 1]], head: [4, -10], ht: -22, roar: true },
    crouch: { tilt: 6, dy: 12, legs: [[18, 0, 1], [8, 0, 1], [-10, 0, 1], [-2, 0, 1]], head: [14, 10], ht: 14 },
    rear: { tilt: -42, dy: -4, legs: [[16, -18, 0], [10, -10, 0], [-2, 0, 1], [6, 0, 1]], head: [2, -6], ht: 30, roar: true },
  };
  const pz = PZ[pose] || PZ.stand;
  const cx = 96, cy = ground - L - ry * .55 + pz.dy;
  const W = p => rotP([p[0] + cx, p[1] + cy], pz.tilt, [cx - rx * .6, cy + ry * .4]);
  const aF = W([rx * .55, ry * .5]), aB = W([-rx * .6, ry * .45]), neck = W([rx * .78, -ry * .45]), tailA = W([-rx * .98, -ry * .25]);
  const leg = (a, [dx, dy, planted], back, far) => {
    const foot = planted === 1 ? [a[0] + dx, ground] : planted === 2 ? [a[0] + dx, ground] : [a[0] + dx, a[1] + L * .75 + dy];
    let knee = mid(a, foot, back ? -6 : 3, 0);
    if (planted === 2) knee = [a[0] + dx * .8, ground - 6];
    if (pose === 'crouch' || pose === 'pounce' && back) knee = mid(a, foot, back ? -12 : 8, -4);
    const col = far ? shade(P.main) : P.main;
    const paw = sp === 'horse' || sp === 'deer' || sp === 'boar' || sp === 'ram' || sp === 'bull' ? `<path d="M${f1(foot[0] - 3.4)} ${f1(foot[1] - 4)} h7 v5 h-7Z" fill="${far ? '#2a1a14' : '#3a2a1a'}" ${O(1)}/>`
      : sp === 'seal' ? '' : `<ellipse cx="${f1(foot[0] + 2)}" cy="${f1(foot[1] - 1)}" rx="${f1(lw * .7)}" ry="${f1(lw * .42)}" fill="${col}" ${O(1.1)}/><path d="M${f1(foot[0])} ${f1(foot[1] - 2)} v2 M${f1(foot[0] + 3)} ${f1(foot[1] - 2)} v2" stroke="${OL}" stroke-width=".9"/>`;
    return tube([a, knee, foot], far ? lw * .9 : lw, col, far ? null : P.light) + paw;
  };
  const bodyPath = `M${-rx} 0 Q${-rx} ${-ry} ${f1(-rx * .2)} ${-ry} Q${f1(rx * .8)} ${f1(-ry * 1.12)} ${rx} ${f1(-ry * .15)} Q${f1(rx * 1.06)} ${f1(ry * .8)} ${f1(rx * .4)} ${ry} Q${f1(-rx * .3)} ${f1(ry * 1.1)} ${f1(-rx * .8)} ${f1(ry * .72)} Q${-rx} ${f1(ry * .5)} ${-rx} 0Z`;
  const body = `<g transform="translate(${cx} ${cy}) rotate(${pz.tilt} ${f1(-rx * .6)} ${f1(ry * .4)})"><path d="${bodyPath}" fill="${m}" ${O()}/>
    <path d="M${f1(-rx * .5)} ${f1(ry * .7)} Q0 ${f1(ry * 1.05)} ${f1(rx * .6)} ${f1(ry * .7)} Q${f1(rx * .2)} ${f1(ry * .4)} ${f1(-rx * .5)} ${f1(ry * .7)}Z" fill="url(#${g}b)" opacity=".9"/>
    <path d="M${f1(-rx * .7)} ${f1(-ry * .55)} Q0 ${f1(-ry * 1.05)} ${f1(rx * .6)} ${f1(-ry * .75)}" stroke="${P.light}" stroke-width="2.2" fill="none" opacity=".75"/>
    ${S.stripes || o.stripes ? Array.from({ length: 5 }, (_, i) => `<path d="M${f1(-rx * .6 + i * rx * .3)} ${f1(-ry * .95)} q4 ${f1(ry * .5)} -1 ${f1(ry * .9)}" stroke="${OL}" stroke-width="2.6" fill="none"/>`).join('') : ''}
    ${S.spots ? Array.from({ length: 6 }, (_, i) => `<circle cx="${f1(-rx * .6 + i * rx * .25)}" cy="${f1(-ry * .3 + (i % 2) * ry * .4)}" r="2.2" fill="${P.dark}"/>`).join('') : ''}
    ${S.wool ? Array.from({ length: 7 }, (_, i) => `<circle cx="${f1(-rx * .7 + i * rx * .24)}" cy="${f1(-ry * .7 + (i % 2) * 5)}" r="${f1(ry * .38)}" fill="#fffbe6" ${O(1)}/>`).join('') : ''}
    ${S.mane === 'ridge' ? Array.from({ length: 6 }, (_, i) => `<path d="M${f1(-rx * .6 + i * rx * .26)} ${f1(-ry * .9)} l4 -9 4 9Z" fill="${P.dark}" ${O(1)}/>`).join('') : ''}
    ${o.metal ? `<path d="M${f1(-rx * .6)} ${f1(-ry * .2)} h${f1(rx * 1.2)} M${f1(-rx * .5)} ${f1(ry * .3)} h${f1(rx)}" stroke="${P.dark}" stroke-width="1.6"/>${[0, 1, 2].map(i => `<circle cx="${f1(-rx * .3 + i * rx * .3)}" cy="${f1(ry * .05)}" r="2" fill="${P.acc}" ${O(.6)}/>`).join('')}` : ''}
    ${o.armor ? `<path d="M${f1(-rx * .5)} ${f1(-ry * .9)} Q0 ${f1(-ry * 1.3)} ${f1(rx * .5)} ${f1(-ry * .95)} L${f1(rx * .45)} ${f1(-ry * .2)} Q0 ${f1(-ry * .4)} ${f1(-rx * .45)} ${f1(-ry * .15)}Z" fill="url(#${g}me)" ${O(1.3)}/><path d="M0 ${f1(-ry * 1.15)} V${f1(-ry * .35)}" stroke="${P.dark}" stroke-width="1.2"/>` : ''}
    ${o.flame ? Array.from({ length: 5 }, (_, i) => `<path d="M${f1(-rx * .6 + i * rx * .28)} ${f1(-ry * .9)} q-4 -10 2 -18 q0 8 6 10 q-2 6 -8 8Z" fill="url(#${g}fx)"/>`).join('') : ''}</g>`;
  const tails = {
    bushy: `<path d="M0 0 Q-24 -2 -32 -22 Q-18 -16 -14 -24 Q-10 -10 0 -6Z" fill="${m}" ${O()}/><path d="M-32 -22 q5 4 10 2" stroke="${P.light}" stroke-width="2" fill="none"/>`,
    fox: `<path d="M0 0 Q-30 4 -40 -20 Q-34 -30 -22 -26 Q-14 -10 0 -6Z" fill="${m}" ${O()}/><path d="M-40 -20 Q-34 -30 -26 -27 Q-32 -20 -36 -14Z" fill="#fff" ${O(1)}/>`,
    long: `<path d="M0 0 Q-26 0 -28 -26 Q-26 -34 -20 -30" fill="none" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M0 0 Q-26 0 -28 -26 Q-26 -34 -20 -30" fill="none" stroke="${P.main}" stroke-width="5" stroke-linecap="round"/>`,
    tuft: `<path d="M0 0 Q-22 4 -26 -14" fill="none" stroke="${OL}" stroke-width="6"/><path d="M0 0 Q-22 4 -26 -14" fill="none" stroke="${P.main}" stroke-width="3.5"/><path d="M-26 -14 l-6 -8 10 2 2 -8 2 12Z" fill="${P.dark}" ${O(1.2)}/>`,
    curl: `<path d="M0 0 q-10 -4 -8 -12 q6 0 4 6" fill="none" ${O(2.4)}/>`, stub: `<path d="M0 -2 q-8 -4 -6 -10 q6 2 8 8Z" fill="${m}" ${O(1.4)}/>`,
    puff: `<circle cx="-4" cy="-4" r="7" fill="#fffbe6" ${O(1.2)}/>`,
    horse: `<path d="M0 0 Q-20 0 -26 24 Q-18 16 -14 22 Q-12 8 0 6Z" fill="${o.maneCol || P.acc}" ${O(1.3)}/>`,
    fin: `<path d="M0 4 Q-20 8 -30 -4 L-26 14 Q-14 18 0 12Z" fill="${m}" ${O()}/>`,
  };
  const ntail = o.tails || 1;
  const tailG = Array.from({ length: ntail }, (_, i) => `<g transform="translate(${f1(tailA[0])} ${f1(tailA[1])}) rotate(${pz.tilt + (pose === 'crouch' ? 20 : pose === 'run' ? -20 : 0) + (i - (ntail - 1) / 2) * 22})">${o.flame && sp !== 'horse' ? `<path d="M0 0 Q-24 -4 -30 -26 Q-20 -18 -14 -28 Q-10 -12 0 -6Z" fill="url(#${g}fx)" ${O(1)}/>` : tails[S.tail] || tails.stub}</g>`).join('');
  const nk = [neck[0] + pz.head[0], neck[1] + pz.head[1]];
  const neckT = tube([mid(neck, aF, 0, -4), neck, nk], ry * (S.head === 'horse' || S.head === 'deer' ? .75 : 1.05), P.main, null, true);
  const hsc = sp === 'hare' ? 1.05 : sp === 'bear' || sp === 'rhino' ? 1.15 : 1.1;
  const head = `<g transform="translate(${f1(nk[0] + 4)} ${f1(nk[1])}) rotate(${pz.ht}) scale(${hsc})">${beastHead(sp, S, P, g, o, pz.roar || o.pose === 'roar')}</g>`;
  const wingF = S.wings ? (back) => { const base = W([rx * .2, -ry * .8]), flap = pose === 'run' || pose === 'pounce' ? -16 : 0; return `<g transform="translate(${f1(base[0] + (back ? -10 : 0))} ${f1(base[1] + (back ? -4 : 0))}) scale(${back ? .85 : 1})" opacity="${back ? .85 : 1}">${S.wings === 'bat' ? `<path d="M0 0 L-30 ${-46 + flap} L-38 ${-30 + flap} L-54 ${-34 + flap} L-50 ${-14 + flap / 2} L-66 -10 Q-36 -2 0 8Z" fill="url(#${g}wm)" ${O(1.6)}/>` : [0, 1, 2, 3, 4].map(i => { const a = (-150 + i * 18 + flap) * Math.PI / 180, Lw = 56 - i * 6; return `<path d="M0 0 Q${f1(Math.cos(a) * Lw * .5 - 6)} ${f1(Math.sin(a) * Lw * .5 - 6)} ${f1(Math.cos(a) * Lw)} ${f1(Math.sin(a) * Lw)} Q${f1(Math.cos(a) * Lw * .6 + 6)} ${f1(Math.sin(a) * Lw * .6 + 6)} 0 5Z" fill="${o.wingCol || (i % 2 ? `url(#${g}wm)` : '#fffdf0')}" ${O(1.3)}/>`; }).join('')}</g>`; } : () => '';
  const far = leg(aF, pz.legs[1], false, true) + leg(aB, pz.legs[3], true, true);
  const haunch = (a, k) => `<ellipse cx="${f1(a[0])}" cy="${f1(a[1] - 2)}" rx="${f1(ry * k)}" ry="${f1(ry * k * 1.1)}" fill="${m}" ${O(1.6)} transform="rotate(${pz.tilt} ${f1(a[0])} ${f1(a[1])})"/><path d="M${f1(a[0] - ry * k * .5)} ${f1(a[1] - ry * k * .6)} q${f1(ry * k * .4)} ${f1(-ry * k * .3)} ${f1(ry * k * .8)} 0" stroke="${P.light}" stroke-width="1.6" fill="none" opacity=".7"/>`;
  const near = leg(aB, pz.legs[2], true, false) + (sp === 'seal' ? '' : haunch(aB, .72)) + leg(aF, pz.legs[0], false, false) + (sp === 'seal' ? '' : haunch(aF, .58));
  const shW = rx * 1.6 * (pose === 'run' || pose === 'pounce' ? .7 : 1);
  return shadow(shW) + `${wingF(true)}${tailG}${far}${body}${near}${neckT}${head}${wingF(false)}`;
};
DRAW.turtle = function (r, P, g, o) {
  const m = `url(#${g}m)`;
  return shadow(56) + `<path d="M140 92 Q156 80 170 86 Q178 94 168 102 Q154 104 142 104Z" fill="${m}" ${O()}/>${eye(162, 90, .75, P.eye, { round: true })}<path d="M166 98 q4 2 8 -1" ${O(1)} fill="none"/>
    ${[[66, 104], [130, 106]].map(([x, y]) => `<path d="M${x - 8} ${y} Q${x - 10} ${y + 18} ${x} ${y + 18} Q${x + 10} ${y + 18} ${x + 8} ${y}Z" fill="${m}" ${O()}/>`).join('')}
    <path d="M44 104 Q46 52 100 48 Q154 52 156 104 Z" fill="url(#${g}d)" ${O()}/><path d="M50 104 Q100 112 150 104" stroke="url(#${g}go)" stroke-width="5" fill="none"/>
    ${[[100, 66, 14], [74, 82, 11], [126, 82, 11], [100, 92, 10], [70, 98, 6], [130, 98, 6]].map(([x, y, k]) => `<path d="M${x - k} ${y} L${x - k / 2} ${y - k * .8} L${x + k / 2} ${y - k * .8} L${x + k} ${y} L${x + k / 2} ${y + k * .8} L${x - k / 2} ${y + k * .8}Z" fill="${m}" ${O(1.2)}/>`).join('')}
    ${o.moss ? Array.from({ length: 8 }, () => { const x = 60 + r() * 80, y = 52 + r() * 20; return `<path d="M${f1(x)} ${f1(y)} q5 -7 10 0 q-5 7 -10 0Z" fill="${P.acc}" ${O(.7)}/>`; }).join('') : ''}
    <path d="M70 60 Q90 52 108 54" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6"/>`;
};
DRAW.ape = function (r, P, g, o) {
  const m = `url(#${g}m)`, roar = r() < .5;
  return shadow(50) + `${tube([[78, 64], [60, 92], [58, 122]], 14, shade(P.main), null)}${tube([[90, 100], [82, 112], [80, 123]], 12, P.dark, null)}${tube([[110, 100], [120, 112], [122, 123]], 12, P.dark, null)}
    <path d="M70 72 Q68 46 100 42 Q134 46 132 74 Q132 104 100 106 Q70 104 70 72Z" fill="${m}" ${O()}/><path d="M86 70 Q100 62 114 70 Q114 96 100 98 Q86 96 86 70Z" fill="url(#${g}b)" ${O(1)}/>
    ${roar ? `${tube([[122, 64], [146, 46], [152, 24]], 14, P.main, P.light)}<circle cx="152" cy="22" r="8" fill="${m}" ${O(1.3)}/>` : tube([[122, 64], [140, 92], [142, 122]], 14, P.main, P.light)}
    <path d="M84 44 Q84 22 100 22 Q116 22 116 44 Q116 58 100 60 Q84 58 84 44Z" fill="${m}" ${O()}/><path d="M88 42 Q100 34 112 42 Q114 56 100 58 Q86 56 88 42Z" fill="url(#${g}b)" ${O(1)}/>
    ${eye(94, 38, .6, P.eye, { angry: true })}${eye(106, 38, .6, P.eye, { angry: true })}<path d="M88 34 Q100 28 112 34" ${O(2.4)} fill="none"/>
    ${roar ? `<path d="M93 48 Q100 46 107 48 Q106 56 100 56 Q94 56 93 48Z" fill="#5a1020" ${O(1)}/><path d="M95 49 l2 3 2 -3 2 3 2 -3" stroke="#fff" stroke-width="1" fill="none"/>` : `<path d="M95 51 Q100 49 105 51" ${O(1.2)} fill="none"/>`}
    ${o.armor ? `<path d="M76 62 Q100 52 126 62 L122 80 Q100 74 80 80Z" fill="url(#${g}me)" ${O(1.3)}/>` : ''}${o.moss ? Array.from({ length: 5 }, (_, i) => `<path d="M${74 + i * 12} ${i % 2 ? 60 : 64} q5 -7 10 0 q-5 7 -10 0Z" fill="${P.acc}" ${O(.7)}/>`).join('') : ''}`;
};

// ---------------- DRAGHI: nuove forme ----------------
function dHead(r, P, g, o, roar) {
  const m = `url(#${g}m)`;
  return `<path d="M-10 6 Q-18 -12 -2 -18 Q14 -22 28 -12 L38 -4 Q40 2 34 4 L18 10 Q2 16 -10 6Z" fill="${m}" ${O()}/>
    <path d="M0 -16 Q-12 -32 -26 -36 Q-12 -28 -6 -14Z M10 -18 Q4 -34 -6 -44 Q12 -36 16 -18Z" fill="${o.hornCol || P.light}" ${O(1.4)}/>
    ${roar ? `<path d="M8 4 L34 -2 L36 6 L14 14Z" fill="#3a0a14" ${O(1.3)}/><path d="M14 4 l3 4 3 -5 3 4 3 -5" stroke="#fff" stroke-width="1.3" fill="none"/>` : `<path d="M14 6 Q26 6 32 2" ${O(1.3)} fill="none"/>`}
    ${eye(14, -8, .8, P.eye, { slit: true, angry: true })}<circle cx="34" cy="-4" r="1.2" fill="${OL}"/>`;
}
DRAW.dragonSerpent = function (r, P, g, o) {
  const m = `url(#${g}m)`, roar = o.pose === 'roar' || r() < .5;
  const pts = [[14, 116], [40, 84], [70, 108], [100, 80], [128, 98], [146, 66]];
  const d = `M${pt(pts[0])} C30 70 56 72 ${pt(pts[2])} S96 60 ${pt(pts[3])} S124 112 ${pt(pts[4])} S150 84 ${pt(pts[5])}`;
  const legs = [[54, 92, -1], [112, 92, 1]].map(([x, y, s]) => tube([[x, y], [x + 6 * s, y + 14], [x + 2, y + 22]], 6, P.main, P.light) + `<path d="M${x - 4} ${y + 22} l-3 4 M${x + 2} ${y + 23} l0 5 M${x + 7} ${y + 22} l3 4" ${O(1.6)}/>`).join('');
  const whisk = `<path d="M178 60 Q196 64 198 80 M176 64 Q190 76 186 92" stroke="${P.light}" stroke-width="2" fill="none"/>`;
  const mane = Array.from({ length: 7 }, (_, i) => { const t = i / 7; const x = 30 + t * 110, y = 80 + Math.sin(t * Math.PI * 2.4) * 14; return `<path d="M${f1(x)} ${f1(y - 6)} q-4 -14 6 -20 q-2 10 6 14Z" fill="${P.acc}" ${O(1)}/>`; }).join('');
  return shadow(70) + `${mane}<path d="${d}" stroke="${OL}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${P.main}" stroke-width="18.5" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${P.light}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9" transform="translate(0 5)"/><path d="${d}" stroke="${P.dark}" stroke-width="2" fill="none" stroke-dasharray="1 6" transform="translate(0 -4)"/>
    <path d="M10 118 l-10 -6 6 -4 -6 -8 12 6Z" fill="${P.acc}" ${O(1.2)}/>${legs}<g transform="translate(150 60) rotate(-18) scale(1.1)">${dHead(r, P, g, o, roar)}</g>${whisk}
    ${o.pearl !== false ? `<circle cx="${roar ? 186 : 176}" cy="${roar ? 30 : 26}" r="7" fill="${P.light}" ${O(1.2)}/><circle cx="${roar ? 184 : 174}" cy="${roar ? 28 : 24}" r="2" fill="#fff"/><circle cx="${roar ? 186 : 176}" cy="${roar ? 30 : 26}" r="13" fill="${P.acc}" opacity=".3"/>` : ''}`;
};
DRAW.wyvern = function (r, P, g, o) {
  const m = `url(#${g}m)`, roar = o.pose === 'roar' || r() < .45, fly = o.pose === 'fly' || r() < .4;
  const wing = (dx, k, op) => `<g transform="translate(${100 + dx} 64) scale(${k})" opacity="${op}"><path d="M0 0 L-24 ${fly ? -62 : -50} L-46 ${fly ? -52 : -38} L-60 ${fly ? -28 : -16} L-56 10 Q-30 4 -4 14Z" fill="url(#${g}wm)" ${O(1.8)}/><path d="M0 0 L-24 ${fly ? -62 : -50} M0 3 L-46 ${fly ? -52 : -38} M0 6 L-60 ${fly ? -28 : -16}" stroke="${P.dark}" stroke-width="2.2"/><path d="M-24 ${fly ? -62 : -50} l-6 -4 4 7Z" fill="${P.light}" ${O(1)}/></g>`;
  return shadow(fly ? 30 : 40) + `<g transform="translate(0 ${fly ? -10 : 0})">${wing(-6, .85, .85)}<path d="M84 98 Q58 112 30 100 Q22 96 18 86 Q30 94 40 92 Q60 88 80 86Z" fill="${m}" ${O()}/><path d="M18 86 l-6 -12 12 6Z" fill="${P.light}" ${O(1)}/>
    ${tube([[92, 100], [86, 112], [92, 123]], 9, shade(P.main), null)}${fly ? '' : `<path d="M86 123 l-4 2 M92 123 l0 3 M98 122 l4 2" ${O(1.6)}/>`}
    <path d="M80 92 Q78 64 104 58 Q126 56 128 78 Q128 102 108 108 Q84 110 80 92Z" fill="${m}" ${O()}/><path d="M102 66 Q120 70 120 88 Q114 102 102 104 Q96 86 102 66Z" fill="url(#${g}b)" ${O(1.2)}/>
    ${tube([[112, 100], [122, 112], [116, 123]], 9, P.main, P.light)}${fly ? '' : `<path d="M110 123 l-3 2 M116 123 l0 3 M122 122 l3 2" ${O(1.6)}/>`}
    ${tube([[116, 66], [124, 48], [132, 36]], 13, P.main, null, true)}<g transform="translate(132 34) rotate(${roar ? -24 : -6})">${dHead(r, P, g, o, roar)}</g>
    ${wing(6, 1, 1)}${roar ? `<path d="M170 14 Q190 6 200 -4 Q198 12 190 18 Q200 18 204 14 Q194 32 172 26Z" fill="url(#${g}fx)" opacity=".95"/>` : ''}</g>`;
};
DRAW.babyDragon = function (r, P, g, o) {
  const m = `url(#${g}m)`;
  return shadow(30) + `<path d="M74 104 Q52 112 44 100 Q40 92 48 88 Q50 98 72 96Z" fill="${m}" ${O()}/><path d="M44 92 l-6 -6 8 0Z" fill="${P.light}" ${O(1)}/>
    ${[-1, 1].map(d => `<path d="M${100 + d * 12} 76 Q${100 + d * 40} 50 ${100 + d * 46} 60 Q${100 + d * 40} 70 ${100 + d * 44} 78 Q${100 + d * 30} 82 ${100 + d * 14} 86Z" fill="url(#${g}wm)" ${O(1.4)}/>`).join('')}
    <ellipse cx="100" cy="98" rx="24" ry="22" fill="${m}" ${O()}/><ellipse cx="100" cy="104" rx="14" ry="14" fill="url(#${g}b)" ${O(1)}/>
    <path d="M86 118 q-4 6 2 6 h8 q2 -4 -2 -6Z M114 118 q4 6 -2 6 h-8 q-2 -4 2 -6Z" fill="${m}" ${O(1.2)}/>
    <path d="M72 58 Q70 30 100 28 Q130 30 128 58 Q128 80 100 82 Q72 80 72 58Z" fill="${m}" ${O()}/>
    <path d="M82 34 Q76 18 82 10 Q86 22 92 30Z M118 34 Q124 18 118 10 Q114 22 108 30Z" fill="${P.light}" ${O(1.3)}/>
    ${eye(89, 56, 1.1, P.eye, { round: true })}${eye(111, 56, 1.1, P.eye, { round: true })}<path d="M94 70 Q100 74 106 70" ${O(1.2)} fill="none"/><path d="M98 72 l2 3 2 -3" fill="#fff" ${O(.6)}/>
    <ellipse cx="82" cy="66" rx="3.4" ry="1.6" fill="#ff8aa8" opacity=".6"/><ellipse cx="118" cy="66" rx="3.4" ry="1.6" fill="#ff8aa8" opacity=".6"/>
    ${o.flame !== false ? `<path d="M112 72 Q132 66 140 56 Q140 66 134 72 Q142 72 146 68 Q138 82 116 78Z" fill="url(#${g}fx)" opacity=".85"/>` : ''}`;
};
DRAW.hydra = function (r, P, g, o) {
  const m = `url(#${g}m)`;
  const necks = [[-30, -14], [0, -26], [30, -12]].map(([dx, dy], i) => tube([[100 + dx * .3, 76], [100 + dx * .9, 56 + dy * .3], [100 + dx * 1.3, 40 + dy]], 11, i === 1 ? P.main : shade(P.main), null, true) + `<g transform="translate(${f1(100 + dx * 1.3)} ${f1(38 + dy)}) rotate(${dx * .6 - 10}) scale(.78)">${dHead(r, P, g, o, i === 1)}</g>`).join('');
  return shadow(54) + `<path d="M74 102 Q44 116 24 104 Q14 98 12 88 Q24 96 34 94 Q50 90 68 90Z" fill="${m}" ${O()}/>${tube([[82, 100], [76, 112], [80, 123]], 10, shade(P.main))}${tube([[118, 100], [124, 112], [120, 123]], 10, P.main, P.light)}
    <path d="M70 96 Q70 68 100 66 Q130 68 130 96 Q126 114 100 114 Q74 114 70 96Z" fill="${m}" ${O()}/><path d="M86 76 Q100 72 114 76 Q114 104 100 108 Q86 104 86 76Z" fill="url(#${g}b)" ${O(1)}/>${necks}`;
};

// ---------------- UCCELLI: nuove forme ----------------
DRAW.birdPerch = function (r, P, g, o) {
  const m = `url(#${g}m)`;
  return `<path d="M30 124 Q100 110 170 124 L170 132 H30Z" fill="#5a3a2a" ${O(1.4)}/><path d="M40 122 Q100 112 160 122" stroke="#8a6a4a" stroke-width="2" fill="none"/>
    ${o.flame ? `<path d="M76 108 Q50 132 38 134 Q48 116 46 110 Q34 122 24 120 Q40 104 70 98Z" fill="url(#${g}fx)" ${O(1)}/>` : `<path d="M78 104 L40 130 L52 112 L34 118 L70 96Z" fill="url(#${g}d)" ${O(1.4)}/>`}
    <path d="M74 100 Q66 64 100 52 Q130 50 132 78 Q130 106 104 112 Q82 114 74 100Z" fill="${m}" ${O()}/><path d="M102 64 Q124 70 124 90 Q118 104 104 106 Q98 86 102 64Z" fill="url(#${g}b)" ${O(1)}/>
    <path d="M80 74 Q74 96 90 110 Q108 104 110 84 Q100 70 80 74Z" fill="url(#${g}wm)" ${O(1.4)}/>${[0, 1, 2].map(i => `<path d="M${86 + i * 6} ${80 + i * 4} q4 10 0 22" stroke="${P.dark}" stroke-width="1.2" fill="none"/>`).join('')}
    <circle cx="118" cy="46" r="15" fill="${m}" ${O()}/><path d="M128 42 L146 48 L130 54Z" fill="url(#${g}go)" ${O(1.3)}/><path d="M130 48 h12" ${O(.8)}/>${eye(120, 42, .7, P.eye, { angry: !o.cute })}
    ${o.crest !== false ? `<path d="M110 34 Q100 16 112 8 Q112 20 118 24 Q122 12 132 12 Q124 24 122 34Z" fill="${o.flame ? `url(#${g}fx)` : P.light}" ${O(1.3)}/>` : ''}
    <path d="M96 110 l-2 12 M96 122 l-5 2 M96 122 l5 2 M110 108 l2 14 M112 122 l-5 2 M112 122 l5 2" stroke="url(#${g}go)" stroke-width="2.2"/>`;
};
DRAW.birdSoar = function (r, P, g, o) {
  const m = `url(#${g}m)`, fe = (x, y, a, L, f) => `<path d="M${x} ${y} q${L * .5} ${-L * .18} ${L} ${L * .25} q${-L * .5} ${L * .1} ${-L} ${-L * .25}Z" fill="${f}" ${O(1.1)} transform="rotate(${a} ${x} ${y})"/>`;
  const wingBack = Array.from({ length: 6 }, (_, i) => fe(96 + i * 6, 64 - i * 2, -160 + i * 8, 40 - i * 3, i % 2 ? `url(#${g}wm)` : '#fffdf0')).join('');
  const wingFront = Array.from({ length: 7 }, (_, i) => fe(98 + i * 4, 76, -110 - i * 10, 52 - i * 2, i % 2 ? `url(#${g}wm)` : m)).join('');
  return shadow(24, 104) + `<g transform="rotate(-8 100 74)">${wingBack}${o.flame ? `<path d="M60 80 Q30 90 6 82 Q26 96 10 108 Q36 100 62 90Z" fill="url(#${g}fx)" ${O(1)}/>` : `<path d="M62 78 L22 70 L34 82 L18 90 L60 88Z" fill="url(#${g}d)" ${O(1.3)}/>`}
    <path d="M58 82 Q70 64 110 66 Q142 68 152 76 Q140 90 110 92 Q74 94 58 82Z" fill="${m}" ${O()}/><path d="M80 86 Q110 92 140 82 Q120 90 80 86Z" fill="url(#${g}b)"/>
    <circle cx="150" cy="72" r="11" fill="${m}" ${O()}/><path d="M158 70 L174 74 L158 78Z" fill="url(#${g}go)" ${O(1.2)}/>${eye(152, 69, .55, P.eye, { angry: true })}
    ${wingFront}<path d="M104 90 l6 12 M114 90 l4 12" stroke="url(#${g}go)" stroke-width="2.4"/></g>`;
};
DRAW.owl = function (r, P, g, o) {
  const m = `url(#${g}m)`;
  return shadow(36) + `<path d="M64 100 Q60 60 100 52 Q140 60 136 100 Q130 124 100 124 Q70 124 64 100Z" fill="${m}" ${O()}/><path d="M80 80 Q100 70 120 80 Q122 112 100 118 Q78 112 80 80Z" fill="url(#${g}b)" ${O(1)}/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${84 + (i % 3) * 12} ${86 + Math.floor(i / 3) * 9} q4 4 8 0" stroke="${P.main}" stroke-width="1.3" fill="none"/>`).join('')}
    <path d="M64 88 Q52 104 62 122 Q72 108 74 94Z M136 88 Q148 104 138 122 Q128 108 126 94Z" fill="url(#${g}wm)" ${O(1.4)}/>
    <path d="M68 44 Q66 14 100 12 Q134 14 132 44 Q132 66 100 68 Q68 66 68 44Z" fill="${m}" ${O()}/><path d="M70 22 L64 4 L82 16Z M130 22 L136 4 L118 16Z" fill="${m}" ${O(1.4)}/>
    <circle cx="86" cy="42" r="12" fill="#fffdf0" ${O(1.2)}/><circle cx="114" cy="42" r="12" fill="#fffdf0" ${O(1.2)}/>${eye(86, 42, 1.05, P.eye, { round: true })}${eye(114, 42, 1.05, P.eye, { round: true })}
    <path d="M96 50 L100 60 L104 50Z" fill="url(#${g}go)" ${O(1.1)}/>${o.glasses ? `<path d="M74 42 h-6 M126 42 h6 M98 42 h4" ${O(1.2)}/>` : ''}<path d="M90 122 v4 M96 122 v4 M104 122 v4 M110 122 v4" stroke="url(#${g}go)" stroke-width="2.2"/>`;
};

// ---------------- SPETTRI: nuove forme ----------------
DRAW.wraith = function (r, P, g, o) {
  const d = `url(#${g}d)`;
  const tatters = Array.from({ length: 7 }, (_, i) => `<path d="M${64 + i * 12} 108 l6 ${14 + (i % 3) * 6} l6 -${14 + (i % 2) * 6}" fill="${d}" ${O(1.2)}/>`).join('');
  return `<ellipse cx="100" cy="128" rx="28" ry="4" fill="#000" opacity=".3"/><path d="M64 110 Q56 60 72 40 Q84 18 100 16 Q118 18 128 40 Q144 60 136 110Z" fill="${d}" ${O()}/>${tatters}
    <path d="M78 46 Q80 28 100 26 Q120 28 122 46 Q122 66 100 70 Q78 66 78 46Z" fill="#05000f" ${O(1.2)}/>
    <ellipse cx="91" cy="48" rx="4.4" ry="2.6" fill="${P.eye}" transform="rotate(12 91 48)"/><ellipse cx="109" cy="48" rx="4.4" ry="2.6" fill="${P.eye}" transform="rotate(-12 109 48)"/><circle cx="91" cy="48" r="8" fill="${P.eye}" opacity=".25"/><circle cx="109" cy="48" r="8" fill="${P.eye}" opacity=".25"/>
    ${[-1, 1].map(s => `<path d="M${100 + s * 30} 64 Q${100 + s * 50} 76 ${100 + s * 56} 92" stroke="${OL}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M${100 + s * 30} 64 Q${100 + s * 50} 76 ${100 + s * 56} 92" stroke="${P.dark}" stroke-width="9" fill="none" stroke-linecap="round"/>${[0, 1, 2, 3].map(k => `<path d="M${100 + s * 56} 92 l${s * (k * 3 - 4)} ${10 + (k % 2) * 3}" stroke="#efe9dc" stroke-width="2" stroke-linecap="round"/>`).join('')}`).join('')}
    <path d="M78 30 Q90 20 104 20" stroke="${P.light}" stroke-width="2" fill="none" opacity=".5"/>${o.weapon === 'scythe' ? `<g transform="translate(156 94) rotate(18)">${hWeapon('scythe', P, g)}</g>` : o.lantern ? `<path d="M44 92 v10" ${O(1.2)}/><path d="M38 102 h12 l-2 16 h-8Z" fill="${P.acc}" ${O(1.4)}/><circle cx="44" cy="110" r="4" fill="#fff"/><circle cx="44" cy="110" r="14" fill="${P.acc}" opacity=".3"/>` : ''}`;
};
DRAW.wisp = function (r, P, g, o) {
  const fx = `url(#${g}fx)`;
  return `<circle cx="100" cy="76" r="44" fill="${P.acc}" opacity=".18"/><path d="M100 126 Q62 116 66 82 Q70 58 86 44 Q84 62 94 66 Q90 44 104 18 Q110 46 120 52 Q122 40 128 34 Q140 64 134 90 Q130 118 100 126Z" fill="${fx}" ${O(1.6)}/>
    <path d="M100 118 Q78 110 80 88 Q84 72 94 66 Q100 84 112 80 Q122 94 116 108 Q110 118 100 118Z" fill="#fff" opacity=".8"/>
    ${eye(92, 92, .8, P.eye, { round: true })}${eye(110, 92, .8, P.eye, { round: true })}<path d="M96 104 Q101 108 106 104" ${O(1.2)} fill="none"/>
    ${Array.from({ length: 7 }, () => `<circle cx="${f1(60 + r() * 80)}" cy="${f1(20 + r() * 100)}" r="${f1(1 + r() * 2.4)}" fill="${P.light}" opacity=".8"/>`).join('')}`;
};
DRAW.maskSpirit = function (r, P, g, o) {
  const d = `url(#${g}d)`;
  const ribbons = Array.from({ length: 5 }, (_, i) => { const x = 74 + i * 13; return `<path d="M${x} 72 Q${x - 10 + r() * 20} 100 ${x - 6 + r() * 12} 128" stroke="${OL}" stroke-width="7" fill="none"/><path d="M${x} 72 Q${x - 10 + r() * 20} 100 ${x - 6 + r() * 12} 128" stroke="${i % 2 ? P.acc : P.main}" stroke-width="4.5" fill="none"/>`; }).join('');
  return `<path d="M62 70 Q60 40 100 34 Q140 40 138 70 Q130 110 100 112 Q70 110 62 70Z" fill="${d}" opacity=".85" ${O()}/>${ribbons}
    <path d="M74 44 Q74 14 100 12 Q126 14 126 44 Q126 74 100 80 Q74 74 74 44Z" fill="#fffaf0" ${O()}/>
    <path d="M82 40 Q90 32 96 40 Q90 46 82 40Z M104 40 Q110 32 118 40 Q110 46 104 40Z" fill="${OL}"/><circle cx="89" cy="40" r="2" fill="${P.eye}"/><circle cx="111" cy="40" r="2" fill="${P.eye}"/>
    <path d="M86 58 Q100 70 114 58 Q100 64 86 58Z" fill="${OL}"/><path d="M80 24 Q90 22 96 30 M120 24 Q110 22 104 30" stroke="#d0224a" stroke-width="2.4" fill="none"/><path d="M100 16 v10" stroke="#d0224a" stroke-width="2"/>
    <circle cx="76" cy="54" r="3" fill="#d0224a" opacity=".6"/><circle cx="124" cy="54" r="3" fill="#d0224a" opacity=".6"/>${o.horns ? `<path d="M80 22 Q70 4 76 -6 Q82 8 90 16Z M120 22 Q130 4 124 -6 Q118 8 110 16Z" fill="${d}" ${O(1.4)}/>` : ''}`;
};
DRAW.ghostCat = function (r, P, g, o) {
  const m = `url(#${g}m)`;
  return `<ellipse cx="100" cy="126" rx="30" ry="4" fill="#000" opacity=".3"/>${[0, 1].map(i => `<path d="M76 96 Q${50 - i * 10} ${86 - i * 16} ${46 - i * 14} ${60 - i * 18} Q${52 - i * 6} ${54 - i * 20} ${58 - i * 8} ${62 - i * 18}" stroke="${OL}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M76 96 Q${50 - i * 10} ${86 - i * 16} ${46 - i * 14} ${60 - i * 18}" stroke="${P.main}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${46 - i * 14}" cy="${58 - i * 18}" r="5" fill="${P.acc}" opacity=".7"/>`).join('')}
    <path d="M72 100 Q70 72 100 70 Q130 72 128 100 Q130 120 140 124 H60 Q70 120 72 100Z" fill="${m}" ${O()}/><path d="M80 124 q4 -6 8 0 M112 124 q4 -6 8 0" ${O(1.2)} fill="none"/>
    <path d="M74 50 L72 22 L90 36Z M126 50 L128 22 L110 36Z" fill="${m}" ${O(1.4)}/><path d="M76 44 L75 28 L86 37Z" fill="#ffb3c6" opacity=".7"/>
    <path d="M70 56 Q70 32 100 32 Q130 32 130 56 Q130 78 100 80 Q70 78 70 56Z" fill="${m}" ${O()}/>${eye(88, 54, .95, P.eye, { slit: true, angry: true })}${eye(112, 54, .95, P.eye, { slit: true, angry: true })}
    <path d="M97 64 l3 3 3 -3Z" fill="#ffb3c6" ${O(.6)}/><path d="M94 70 Q100 74 106 70" ${O(1.1)} fill="none"/><path d="M106 66 l18 -3 M106 68 l18 3 M94 66 l-18 -3 M94 68 l-18 3" stroke="#fff" stroke-width=".8"/>
    <path d="M100 32 Q90 10 74 6 Q90 14 96 30" fill="${P.acc}" opacity=".5"/>`;
};

// ---------------- INSETTI: nuove forme ----------------
DRAW.spider = function (r, P, g, o) {
  const m = `url(#${g}m)`;
  const legs = [-1, 1].map(s => [0, 1, 2, 3].map(i => { const a = [96 + s * 6, 82 + i * 4], k = [100 + s * (30 + i * 6), 54 + i * 12], f = [100 + s * (46 + i * 4), 122 - (i === 0 ? 8 : 0)]; return tube([a, k, f], 4.6, i % 2 ? shade(P.dark) : P.dark, null); }).join('')).join('');
  return shadow(56) + `${o.web ? `<g stroke="#fff" stroke-width=".7" opacity=".45" fill="none">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M100 40 L${f1(100 + Math.cos(i) * 110)} ${f1(40 + Math.sin(i) * 110)}"/>`).join('')}<circle cx="100" cy="40" r="20"/><circle cx="100" cy="40" r="40"/></g>` : ''}${legs}
    <path d="M70 76 Q66 40 100 38 Q134 40 130 76 Q126 104 100 104 Q74 104 70 76Z" fill="${m}" ${O()}/><path d="M92 50 L100 44 L108 50 L104 64 L100 70 L96 64Z" fill="${P.acc}" ${O(1.1)}/>
    <path d="M78 98 Q78 84 100 82 Q122 84 122 98 Q120 112 100 112 Q80 112 78 98Z" fill="url(#${g}d)" ${O()}/>
    ${[[92, 94, .55], [108, 94, .55], [96, 102, .42], [104, 102, .42], [86, 100, .3], [114, 100, .3]].map(([x, y, k]) => eye(x, y, k, P.eye, { round: true })).join('')}
    <path d="M94 110 q-4 6 -2 10 M106 110 q4 6 2 10" stroke="url(#${g}me)" stroke-width="3" ${O(0)}/><path d="M94 110 q-4 6 -2 10 M106 110 q4 6 2 10" ${O(1)} fill="none"/>${o.armor ? `<path d="M76 62 Q100 48 124 62" stroke="url(#${g}me)" stroke-width="7" fill="none"/>` : ''}`;
};
DRAW.mantis = function (r, P, g, o) {
  const m = `url(#${g}m)`, strike = o.pose === 'action' || r() < .5;
  return shadow(44) + `${tube([[92, 96], [72, 104], [62, 123]], 4, P.dark)}${tube([[98, 98], [86, 110], [84, 123]], 4, P.dark)}${tube([[104, 96], [124, 106], [132, 123]], 4, P.dark)}
    <path d="M86 92 Q70 112 52 118 Q66 100 76 86Z" fill="#e8f8ff" opacity=".5" ${O(1)}/><path d="M80 98 Q58 108 40 104 Q56 96 74 86 Q84 84 96 90Z" fill="${m}" ${O()}/>${[0, 1, 2].map(i => `<path d="M${52 + i * 12} ${102 - i * 4} q2 -6 -2 -10" stroke="${P.dark}" stroke-width="1.3" fill="none"/>`).join('')}
    <path d="M92 92 Q94 70 106 54 Q112 50 114 58 Q106 76 102 94Z" fill="${m}" ${O()}/>
    ${tube(strike ? [[108, 62], [132, 40], [140, 64]] : [[108, 62], [128, 74], [122, 54]], 5.5, P.main, P.light)}<path d="${strike ? 'M140 64 L134 44 L146 60Z' : 'M122 54 L128 72 L118 60Z'}" fill="url(#${g}me)" ${O(1.2)}/>
    <path d="M106 56 Q98 40 110 30 Q124 28 128 38 Q126 50 114 56Z" fill="${m}" ${O()}/>${eye(108, 38, .7, P.eye, { round: true })}${eye(122, 36, .7, P.eye, { round: true })}
    <path d="M112 30 Q104 12 90 6 M118 30 Q124 12 138 6" ${O(1.3)} fill="none"/>${tube(strike ? [[104, 64], [84, 42], [98, 30]] : [[104, 64], [90, 72], [94, 54]], 5.5, shade(P.main))}<path d="${strike ? 'M98 30 L86 44 L102 36Z' : 'M94 54 L92 70 L100 60Z'}" fill="url(#${g}me)" ${O(1.2)}/>
    ${o.crown ? `<path d="M110 30 l2 -8 4 5 3 -8 3 8 4 -5 1 8Z" fill="url(#${g}go)" ${O(1)}/>` : ''}`;
};
DRAW.larva = function (r, P, g, o) {
  const m = `url(#${g}m)`;
  const segs = Array.from({ length: 6 }, (_, i) => { const x = 40 + i * 18, y = 106 - Math.sin(i / 5 * Math.PI) * 18; return `<ellipse cx="${x}" cy="${f1(y)}" rx="13" ry="14" fill="${m}" ${O()}/><circle cx="${x}" cy="${f1(y - 4)}" r="3" fill="${P.acc}" ${O(.8)}/><path d="M${x - 4} ${f1(y + 12)} v6 M${x + 4} ${f1(y + 12)} v6" ${O(2)}/>`; }).join('');
  return shadow(64) + segs + `<path d="M132 104 Q130 74 152 72 Q174 74 172 100 Q170 118 150 118 Q132 116 132 104Z" fill="${m}" ${O()}/>${eye(146, 92, .9, P.eye, { round: true })}${eye(162, 90, .9, P.eye, { round: true })}
    <path d="M148 106 Q155 110 162 104" ${O(1.2)} fill="none"/><path d="M146 74 Q140 56 132 52 M160 74 Q166 56 176 54" ${O(1.4)} fill="none"/><circle cx="132" cy="52" r="2.6" fill="${P.acc}" ${O(.8)}/><circle cx="176" cy="54" r="2.6" fill="${P.acc}" ${O(.8)}/>`;
};
DRAW.antSoldier = function (r, P, g, o) {
  const m = `url(#${g}m)`;
  return shadow(40) + `<path d="M70 90 Q56 76 64 64 Q80 62 88 78 Q90 92 78 98Z" fill="${m}" ${O()}/>${[0, 1, 2].map(i => `<path d="M${68 + i * 5} ${68 + i * 6} q6 4 12 2" stroke="${OL}" stroke-width="2.4" fill="none"/>`).join('')}
    ${tube([[96, 96], [90, 110], [86, 123]], 4.5, P.dark)}${tube([[104, 96], [112, 110], [116, 123]], 4.5, P.dark)}${tube([[92, 86], [76, 100], [70, 114]], 4, shade(P.dark))}
    <path d="M90 98 Q86 72 100 60 Q114 72 110 98 Q100 104 90 98Z" fill="${m}" ${O()}/>${tube([[106, 70], [124, 58], [130, 40]], 4.5, P.main, P.light)}<g transform="translate(130 40) rotate(20)">${hWeapon(o.leaf ? 'axe' : 'spear', P, g)}</g>
    ${o.leaf ? `<path d="M60 40 Q90 6 118 30 Q92 34 60 40Z" fill="#5ad16a" ${O(1.3)}/><path d="M64 38 Q90 22 116 30" stroke="#2a7a3a" stroke-width="1.2" fill="none"/>` : ''}
    <path d="M86 50 Q86 30 102 30 Q118 30 118 48 Q116 62 102 64 Q88 62 86 50Z" fill="${m}" ${O()}/>${eye(96, 46, .62, P.eye, { round: true })}${eye(109, 46, .62, P.eye, { round: true })}
    <path d="M92 60 L84 68 L94 64Z M112 60 L120 68 L110 64Z" fill="${P.light}" ${O(1)}/><path d="M94 32 Q84 14 72 12 M110 32 Q118 14 130 14" ${O(1.3)} fill="none"/>${o.helm ? `<path d="M86 42 Q86 26 102 26 Q118 26 118 42" fill="url(#${g}me)" ${O(1.3)}/>` : ''}`;
};

// ---------------- PIANTE: nuove forme ----------------
DRAW.flytrap = function (r, P, g, o) {
  const m = `url(#${g}m)`;
  const leaves = [[-1, 60], [1, 50], [-1, 36]].map(([s, a]) => `<path d="M100 122 Q${100 + s * 30} ${120 - a * .3} ${100 + s * a} ${110 - a * .4} Q${100 + s * 20} ${112} 100 122Z" fill="${m}" ${O(1.3)}/>`).join('');
  const jaw = (top) => `<path d="M${top ? 'M84 56 Q110 14 156 34 Q130 46 96 62Z' : 'M88 66 Q118 90 160 70 Q130 62 96 62Z'}" fill="${top ? m : `url(#${g}d)`}" ${O()}/>`;
  const teeth = Array.from({ length: 8 }, (_, i) => `<path d="M${100 + i * 7} ${f1(54 - i * 2.4)} l3 6 3 -6 M${102 + i * 7} ${f1(66 + i * .8)} l3 -6 3 6" stroke="#fff" stroke-width="1.4" fill="#fff"/>`).join('');
  return shadow(46) + leaves + `<path d="M98 122 Q90 96 96 66" stroke="${OL}" stroke-width="11" fill="none"/><path d="M98 122 Q90 96 96 66" stroke="${P.main}" stroke-width="8" fill="none"/>
    <path d="M84 56 Q110 14 156 34 Q130 46 96 62Z" fill="${m}" ${O()}/><path d="M88 66 Q118 90 160 70 Q130 62 96 62Z" fill="url(#${g}d)" ${O()}/><path d="M96 62 Q130 50 156 36 Q140 58 160 70 Q130 66 96 62Z" fill="#c8224a" ${O(1)}/>${teeth}
    ${eye(110, 36, .7, P.eye, { angry: true })}${eye(126, 32, .7, P.eye, { angry: true })}<path d="M156 34 Q168 28 172 18 M160 70 Q172 76 176 86" stroke="${P.acc}" stroke-width="2.4" fill="none"/>
    ${Array.from({ length: 4 }, (_, i) => `<path d="M${130 + i * 6} ${74 + i * 2} q1 6 -1 10" stroke="#d0ff8a" stroke-width="2" fill="none" opacity=".8"/>`).join('')}`;
};
DRAW.treant = function (r, P, g, o) {
  const pose = pick(r, ['raise', 'walk', 'stand']), bark = '#8a5a30';
  const leaf = (x, y, k, a) => `<path d="M${f1(x)} ${f1(y)} q${f1(k)} ${f1(-k * .8)} ${f1(k * 2)} 0 q${f1(-k)} ${f1(k * .8)} ${f1(-k * 2)} 0Z" fill="url(#${g}m)" ${O(1.2)} transform="rotate(${f1(a)} ${f1(x)} ${f1(y)})"/>`;
  const crownN = 16, crown = Array.from({ length: crownN }, (_, i) => { const a = i / crownN * Math.PI * 2; return leaf(100 + Math.cos(a) * 36, 34 + Math.sin(a) * 22, 11 + r() * 4, a * 57); }).join('');
  const armL = pose === 'raise' ? [[82, 64], [60, 44], [52, 20]] : [[82, 66], [62, 82], [56, 104]], armR = pose === 'raise' ? [[118, 64], [140, 44], [150, 22]] : pose === 'walk' ? [[118, 66], [146, 58], [164, 44]] : [[118, 66], [138, 82], [144, 104]];
  const twig = (p) => `<path d="M${f1(p[0])} ${f1(p[1])} l-8 -8 M${f1(p[0])} ${f1(p[1])} l2 -12 M${f1(p[0])} ${f1(p[1])} l10 -6" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M${f1(p[0])} ${f1(p[1])} l-8 -8 M${f1(p[0])} ${f1(p[1])} l2 -12 M${f1(p[0])} ${f1(p[1])} l10 -6" stroke="${bark}" stroke-width="2.6" stroke-linecap="round"/>${leaf(p[0] - 10, p[1] - 10, 6, -40)}`;
  const legL = pose === 'walk' ? [[90, 100], [78, 112], [70, 123]] : [[90, 100], [86, 112], [82, 123]], legR = pose === 'walk' ? [[110, 100], [118, 110], [128, 122]] : [[110, 100], [114, 112], [118, 123]];
  return shadow(52) + `${tube(legL, 12, '#6a4220')}${tube(legR, 12, bark)}<path d="M74 123 l-8 3 M82 124 l0 4 M124 123 l8 3" stroke="#6a4220" stroke-width="3" stroke-linecap="round"/>
    <path d="M80 104 Q76 76 84 56 Q100 48 116 56 Q124 76 120 104 Q100 110 80 104Z" fill="${bark}" ${O()}/>${[0, 1, 2, 3].map(i => `<path d="M${88 + i * 7} 60 q-2 22 1 42" stroke="#5a3418" stroke-width="1.4" fill="none"/>`).join('')}
    ${tube(armL, 9, '#6a4220')}${twig(armL[2])}${tube(armR, 9, bark)}${twig(armR[2])}
    <ellipse cx="100" cy="34" rx="40" ry="28" fill="url(#${g}d)" ${O()}/>${crown}
    ${o.flower ? [[86, 26], [114, 22], [100, 14], [74, 38], [126, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="${P.acc}" ${O(1)}/><circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('') : ''}
    <path d="M88 76 Q94 70 98 76 M104 76 Q108 70 114 76" stroke="${OL}" stroke-width="3" fill="none"/>${eye(93, 80, .7, P.eye, { angry: true })}${eye(108, 80, .7, P.eye, { angry: true })}
    <path d="M92 94 Q100 ${pose === 'raise' ? 102 : 98} 108 94 Q100 96 92 94Z" fill="#3a2010" ${O(1)}/>${o.beard ? `<path d="M88 92 Q90 112 100 116 Q110 112 112 92 Q100 100 88 92Z" fill="#5ad16a" ${O(1.2)}/>` : ''}`;
};

// ---------------- MACCHINE: nuove forme ----------------
DRAW.tank = function (r, P, g, o) {
  const me = `url(#${g}me)`, m = `url(#${g}m)`;
  return shadow(70) + `<path d="M34 102 h132 q12 0 12 11 q0 11 -12 11 h-132 q-12 0 -12 -11 q0 -11 12 -11Z" fill="${P.dark}" ${O()}/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${40 + i * 20}" cy="113" r="6.5" fill="${me}" ${O(1.2)}/><circle cx="${40 + i * 20}" cy="113" r="2" fill="${P.dark}"/>`).join('')}
    <path d="M30 102 L44 78 H156 L172 102Z" fill="${m}" ${O()}/><path d="M50 88 h100" stroke="${P.acc}" stroke-width="3"/><path d="M48 82 Q100 76 150 82" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>
    <path d="M70 78 Q70 54 100 52 Q130 54 130 78Z" fill="${me}" ${O()}/><path d="M118 62 L188 ${o.aimUp ? 30 : 50} L190 ${o.aimUp ? 38 : 58} L120 72Z" fill="${me}" ${O(1.4)}/><circle cx="${o.aimUp ? 192 : 192}" cy="${o.aimUp ? 34 : 54}" r="6" fill="${P.acc}" opacity=".8"/>
    <path d="M84 62 h20 v8 h-20Z" fill="${P.bg1}" ${O(1)}/><path d="M86 66 h16" stroke="${P.eye}" stroke-width="2.4"/>${o.snow ? `<path d="M70 56 Q100 46 130 56 Q120 52 100 52 Q80 52 70 56Z M44 80 Q100 72 156 80" fill="#fff" stroke="#fff" stroke-width="3" opacity=".85"/>` : ''}`;
};
DRAW.drone = function (r, P, g, o) {
  const me = `url(#${g}me)`, m = `url(#${g}m)`, big = o.big;
  const s = big ? 1.25 : .9;
  return `<ellipse cx="100" cy="128" rx="${30 * s}" ry="4" fill="#000" opacity=".3"/><path d="M100 96 L${100 - 20 * s} 128 H${100 + 20 * s}Z" fill="${P.acc}" opacity=".18"/><g transform="translate(100 64) scale(${s}) translate(-100 -64)">
    ${[-1, 1].map(d => `<path d="M${100 + d * 24} 62 L${100 + d * 54} 52" stroke="${OL}" stroke-width="6"/><path d="M${100 + d * 24} 62 L${100 + d * 54} 52" stroke="${P.dark}" stroke-width="3.4"/><ellipse cx="${100 + d * 56}" cy="48" rx="22" ry="4" fill="${P.light}" opacity=".55" ${O(1)}/><circle cx="${100 + d * 56}" cy="50" r="4" fill="${me}" ${O(1)}/>`).join('')}
    <path d="M64 66 Q64 40 100 38 Q136 40 136 66 Q130 86 100 88 Q70 86 64 66Z" fill="${m}" ${O()}/><path d="M72 62 h56" stroke="${P.acc}" stroke-width="3"/><path d="M74 52 Q90 42 108 44" stroke="#fff" stroke-width="2.2" fill="none" opacity=".7"/>
    <circle cx="100" cy="72" r="11" fill="${P.bg1}" ${O(1.4)}/><circle cx="100" cy="72" r="6" fill="${P.eye}"/><circle cx="98" cy="70" r="2" fill="#fff"/>
    ${big ? `<path d="M80 38 V22 h10 V38 M110 38 V18 h12 V38" fill="${me}" ${O(1.2)}/><path d="M84 86 v14 M116 86 v14" ${O(2.4)}/>` : `<path d="M90 88 l-6 10 M110 88 l6 10" ${O(2)}/>`}</g>`;
};
DRAW.sub = function (r, P, g, o) {
  const me = `url(#${g}me)`, m = `url(#${g}m)`;
  return shadow(70) + `${Array.from({ length: 6 }, () => `<circle cx="${f1(20 + r() * 40)}" cy="${f1(60 + r() * 40)}" r="${f1(1.5 + r() * 2.5)}" fill="none" stroke="#dff6ff" stroke-width="1" opacity=".7"/>`).join('')}
    <path d="M30 84 Q34 60 90 58 H150 Q182 60 184 84 Q182 106 150 108 H90 Q34 106 30 84Z" fill="${m}" ${O()}/><path d="M40 84 H178" stroke="${P.acc}" stroke-width="3"/><path d="M50 68 Q90 62 140 64" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6"/>
    <path d="M96 58 L102 36 H136 L140 58Z" fill="${me}" ${O()}/><path d="M118 36 V22 H128" ${O(2.2)} fill="none"/><circle cx="114" cy="46" r="4" fill="${P.bg1}" ${O(1)}/><circle cx="128" cy="46" r="4" fill="${P.bg1}" ${O(1)}/>
    <path d="M30 84 L14 70 L18 84 L14 98Z" fill="${me}" ${O(1.3)}/>${[0, 1, 2].map(i => `<circle cx="${70 + i * 26}" cy="94" r="4.6" fill="${P.eye}" ${O(1)}/>`).join('')}
    <path d="M184 84 L196 80 L196 88Z" fill="${P.acc}" ${O(1)}/>${o.jaws ? `<path d="M168 92 l4 -6 4 6 4 -6 4 6" stroke="#fff" stroke-width="1.6" fill="none"/>${eye(170, 74, .8, P.eye, { angry: true })}` : ''}`;
};
DRAW.mechBeast = DRAW.beast;

// ---------------- GOLEM: nuove forme ----------------
DRAW.crystalGolem = function (r, P, g, o) {
  const shard = (x, y, w, h, a) => `<path d="M${x} ${y + h} L${x - w * .5} ${y + h * .45} L${x} ${y} L${x + w * .5} ${y + h * .45}Z" fill="url(#${g}m)" ${O(1.3)} transform="rotate(${a} ${x} ${y + h})"/><path d="M${x} ${y + 4} L${x} ${y + h - 4}" stroke="#fff" stroke-width="1.2" opacity=".75" transform="rotate(${a} ${x} ${y + h})"/>`;
  const raise = r() < .5;
  return shadow(54) + `${shard(84, 98, 16, 26, -4)}${shard(116, 98, 16, 26, 4)}${shard(56, raise ? 26 : 62, 18, 38, raise ? -30 : 10)}${shard(144, raise ? 26 : 62, 18, 38, raise ? 30 : -10)}
    <path d="M70 100 L64 66 L84 46 H116 L136 66 L130 100 L100 110Z" fill="url(#${g}m)" ${O()}/><path d="M84 46 L100 76 L116 46 M64 66 L100 76 L136 66 M100 76 V110" stroke="#fff" stroke-width="1.2" opacity=".6"/>
    ${shard(80, 4, 10, 30, -18)}${shard(120, 4, 10, 30, 18)}${shard(100, -2, 12, 34, 0)}<path d="M84 46 L88 26 H112 L116 46Z" fill="url(#${g}d)" ${O(1.3)}/>
    ${eye(93, 36, .65, P.eye, { angry: true })}${eye(107, 36, .65, P.eye, { angry: true })}<circle cx="100" cy="80" r="7" fill="${P.acc}" ${O(1.2)}/><circle cx="100" cy="80" r="15" fill="${P.acc}" opacity=".3"/>${Array.from({ length: 5 }, () => sparkle(f1(50 + r() * 100), f1(20 + r() * 80), 3)).join('')}`;
};
DRAW.snowGolem = function (r, P, g, o) {
  return shadow(46) + `<circle cx="100" cy="100" r="26" fill="#f4f9ff" ${O()}/><circle cx="100" cy="66" r="20" fill="#f4f9ff" ${O()}/><circle cx="100" cy="36" r="16" fill="#f4f9ff" ${O()}/>
    <path d="M84 100 Q100 108 116 100 M86 66 Q100 72 114 66" stroke="#bcd6ee" stroke-width="2" fill="none"/><path d="M82 52 Q100 60 118 52 L122 62 L114 58 L112 72 L106 58 Q100 60 84 58Z" fill="${P.acc}" ${O(1.2)}/>
    ${tube([[82, 64], [62, 52], [50, 34]], 3.4, '#6a4220')}${tube([[118, 64], [140, 56], [150, 40]], 3.4, '#6a4220')}<path d="M50 34 l-6 -6 M50 34 l-2 -8 M150 40 l6 -6 M150 40 l2 -8" stroke="#6a4220" stroke-width="2.4"/>
    ${eye(94, 34, .6, P.eye, { round: true })}${eye(106, 34, .6, P.eye, { round: true })}<path d="M100 40 L114 44 L100 44Z" fill="#ff8a3a" ${O(1)}/><path d="M86 22 Q100 12 114 22 L110 26 H90Z" fill="${P.main}" ${O(1.2)}/>
    ${[0, 1, 2].map(i => `<circle cx="100" cy="${92 + i * 9}" r="2.4" fill="${P.dark}"/>`).join('')}${Array.from({ length: 8 }, () => `<circle cx="${f1(r() * 200)}" cy="${f1(r() * 110)}" r="1.4" fill="#fff"/>`).join('')}`;
};
DRAW.colossus = function (r, P, g, o) {
  const me = `url(#${g}me)`, m = `url(#${g}m)`, raise = r() < .5;
  return shadow(60) + `${tube([[88, 98], [84, 112], [82, 123]], 16, shade(P.main))}${tube([[112, 98], [116, 112], [118, 123]], 16, P.main, P.light)}
    <path d="M62 54 Q100 38 138 54 L132 100 Q100 110 68 100Z" fill="${me}" ${O()}/><path d="M72 62 Q100 52 128 62 L124 90 Q100 98 76 90Z" fill="${m}" ${O(1.3)}/><circle cx="100" cy="74" r="7" fill="${P.acc}" ${O(1.2)}/><circle cx="100" cy="74" r="15" fill="${P.acc}" opacity=".3"/>
    ${tube([[66, 58], [50, 78], [48, 100]], 15, shade(P.main))}<circle cx="48" cy="104" r="10" fill="${me}" ${O(1.3)}/>
    ${tube(raise ? [[134, 58], [154, 40], [158, 16]] : [[134, 58], [150, 80], [152, 102]], 15, P.main, P.light)}<circle cx="${raise ? 158 : 152}" cy="${raise ? 12 : 106}" r="10" fill="${me}" ${O(1.3)}/>
    <path d="M54 48 Q56 34 76 38 L80 54 Q66 56 54 48Z M146 48 Q144 34 124 38 L120 54 Q134 56 146 48Z" fill="${m}" ${O(1.3)}/>
    <path d="M84 46 L84 24 Q100 14 116 24 L116 46 Q100 52 84 46Z" fill="${me}" ${O()}/><path d="M86 32 H114 L112 38 H88Z" fill="${P.bg1}" ${O(1)}/><path d="M89 35 H111" stroke="${P.eye}" stroke-width="2.6"/><path d="M100 18 L100 4 L106 14Z" fill="${P.acc}" ${O(1)}/>`;
};

// ---------------- MARE: nuove forme ----------------
DRAW.ray = function (r, P, g, o) {
  const m = `url(#${g}m)`;
  return `<ellipse cx="100" cy="128" rx="40" ry="4" fill="#000" opacity=".25"/><path d="M100 40 Q130 46 190 ${70 + r() * 10} Q150 82 120 96 Q110 104 100 104 Q90 104 80 96 Q50 82 10 ${70 + r() * 10} Q70 46 100 40Z" fill="${m}" ${O()}/>
    <path d="M100 104 Q104 120 120 136" stroke="${OL}" stroke-width="5" fill="none"/><path d="M100 104 Q104 120 120 136" stroke="${P.main}" stroke-width="2.6" fill="none"/>
    <path d="M60 64 Q100 54 140 64" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>${Array.from({ length: 8 }, (_, i) => `<circle cx="${70 + i * 9}" cy="${78 + (i % 2) * 6}" r="2" fill="${P.light}" opacity=".8"/>`).join('')}
    <path d="M86 42 Q84 30 92 28 M114 42 Q116 30 108 28" ${O(1.6)} fill="${m}"/>${eye(90, 52, .7, P.eye, { round: true })}${eye(110, 52, .7, P.eye, { round: true })}<path d="M94 62 Q100 66 106 62" ${O(1.1)} fill="none"/>`;
};
DRAW.whale = function (r, P, g, o) {
  const m = `url(#${g}m)`;
  return shadow(80) + `<path d="M16 58 Q30 74 44 82 Q24 92 10 108 Q36 104 52 92Z" fill="url(#${g}d)" ${O()}/><path d="M40 86 Q46 50 110 46 Q170 46 186 80 Q186 112 140 116 H80 Q42 114 40 86Z" fill="${m}" ${O()}/>
    <path d="M80 112 Q140 120 184 88 Q170 110 140 114 Q110 118 80 112Z" fill="url(#${g}b)" ${O(1)}/>${Array.from({ length: 6 }, (_, i) => `<path d="M${104 + i * 12} ${104 - i * 2} v12" stroke="${P.main}" stroke-width="1.3"/>`).join('')}
    <path d="M110 108 Q100 130 120 132 Q124 118 126 110Z" fill="url(#${g}d)" ${O(1.3)}/>${eye(160, 84, .75, P.eye, { round: true })}<path d="M150 98 Q166 100 180 92" ${O(1.4)} fill="none"/>
    <path d="M118 46 Q114 20 102 14 M118 46 Q120 18 132 12 M118 46 Q118 22 118 8" stroke="#dff6ff" stroke-width="3" fill="none" opacity=".85"/>${o.storm ? `<path d="M60 4 L52 28 L60 28 L48 50" stroke="#fff36b" stroke-width="3" fill="none"/>` : ''}<path d="M70 62 Q100 50 140 54" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6"/>`;
};
DRAW.jelly = function (r, P, g, o) {
  const tent = Array.from({ length: 7 }, (_, i) => { const x = 74 + i * 9; return `<path d="M${x} 74 Q${x - 8 + r() * 16} 98 ${x - 4 + r() * 8} 112 T${x - 6 + r() * 12} 136" stroke="${i % 2 ? P.acc : P.light}" stroke-width="2.4" fill="none" opacity=".85"/>`; }).join('');
  return `${tent}<path d="M60 74 Q58 26 100 22 Q142 26 140 74 Q128 80 120 74 Q110 82 100 74 Q90 82 80 74 Q70 80 60 74Z" fill="url(#${g}m)" opacity=".85" ${O()}/><path d="M66 70 Q64 34 100 30 Q136 34 134 70" fill="#fff" opacity=".2"/>
    <path d="M76 44 Q84 32 100 30" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>${eye(88, 54, .8, P.eye, { round: true })}${eye(112, 54, .8, P.eye, { round: true })}<path d="M95 64 Q100 68 105 64" ${O(1)} fill="none"/>
    <circle cx="100" cy="50" r="44" fill="${P.acc}" opacity=".12"/>${Array.from({ length: 5 }, () => sparkle(f1(50 + r() * 100), f1(20 + r() * 100), 2.4)).join('')}`;
};
DRAW.shark = function (r, P, g, o) {
  const m = `url(#${g}m)`, ham = o.hammer;
  return shadow(70) + `<path d="M30 76 L6 50 L14 78 L4 106Z" fill="url(#${g}d)" ${O()}/><path d="M24 78 Q60 56 120 54 Q164 56 182 76 Q170 96 120 100 Q60 100 24 78Z" fill="${m}" ${O()}/>
    <path d="M40 84 Q100 98 176 80 Q156 94 120 96 Q70 96 40 84Z" fill="url(#${g}b)"/><path d="M98 56 L112 22 L128 58Z" fill="url(#${g}d)" ${O(1.5)}/><path d="M110 96 L100 120 L126 98Z" fill="url(#${g}d)" ${O(1.4)}/>
    ${[0, 1, 2, 3].map(i => `<path d="M${136 + i * 5} 70 q-3 8 0 16" stroke="${P.dark}" stroke-width="1.5" fill="none"/>`).join('')}
    ${ham ? `<path d="M168 58 Q176 54 186 40 Q198 40 196 50 L186 76 L194 102 Q196 110 186 108 Q176 96 168 92Z" fill="${m}" ${O()}/>${eye(190, 46, .55, P.eye, { angry: true })}${eye(190, 104, .55, P.eye, { angry: true })}`
      : `${eye(164, 70, .8, P.eye, { angry: true })}`}<path d="M160 84 L182 82 L176 88 L184 88 L178 92 L162 90Z" fill="#fff" ${O(1.1)}/>
    <path d="M60 64 Q100 54 140 58" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6"/>${o.scar ? `<path d="M120 62 l10 14" stroke="#fff" stroke-width="1.6"/>` : ''}`;
};
DRAW.school = function (r, P, g, o) {
  const fish = (x, y, k, fl) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(k * fl)} ${f1(k)})"><path d="M12 0 L22 -8 L20 0 L22 8Z" fill="url(#${g}d)" ${O(1.2)}/><path d="M-14 0 Q-6 -10 8 -8 Q16 -4 14 0 Q16 4 8 8 Q-6 10 -14 0Z" fill="url(#${g}m)" ${O(1.2)}/><circle cx="-7" cy="-2" r="2.2" fill="#fff" ${O(.6)}/><circle cx="-7" cy="-2" r="1" fill="${OL}"/></g>`;
  return Array.from({ length: 13 }, (_, i) => { const a = i * 2.4, rr = 14 + i * 4.4; return fish(100 + Math.cos(a) * rr * 1.5, 72 + Math.sin(a) * rr * .8, .9 - i * .03, 1); }).join('') + `<circle cx="100" cy="72" r="10" fill="${P.acc}" opacity=".35"/>`;
};

// ---------------- scelta della forma e della posa per ogni carta ----------------
const FEM_W = ['guerriera', 'paladina', 'regina', 'strega', 'sacerdotessa', 'imperatrice', 'arcangela', 'monaca', 'valchiria', 'signora', 'vampira', 'sirena', 'fata', 'fatina', 'ninfa', 'driade', 'ammiraglia', 'evocatrice', 'madre', 'vergine', 'dea '];
const MASC_W = ['cavaliere', 'imperatore', 'paladino', 'conte', 'principe', 'capitano', 'ammiraglio', 'nostromo', 'generale', 'sciamano', 'berserker', 'arcangelo', 'sacerdote', 'profeta', 'dio ', 'corsaro', 'marinaio', 'samurai', 'ninja', 'assassino', 'mozzo', 'serafino', 're '];
function artSpec2(def) {
  const n = def.name.toLowerCase() + ' ', f = (def.family || '').toLowerCase(), has = (...w) => w.some(x => n.includes(x));
  const rv = seeded(def.id + 'body');
  let [kind, opt] = artSpec(def); opt = Object.assign({}, opt);
  if (['sigil', 'place', 'item'].includes(kind) || f === 'zodiaco') return [kind, opt];
  if ((f === 'guerriero' || f === 'pirata') && kind !== 'humanoid') {
    kind = 'humanoid';
    opt = f === 'pirata' ? { hat: 'pirate', weapon: 'sword', angry: true, hair: '#3a2a1a' } : { hat: has('regina') ? 'crown' : pick(rv, ['horned', 'helm']), weapon: has('sciamano') ? 'staff' : pick(rv, ['lance', 'sword']), armor: !has('sciamano'), robe: has('sciamano'), angry: true, pet: 'dragon' };
    if (has('squalo')) opt.pet = 'shark';
  }
  // forme dedicate per nome
  if (has('granchiett')) return ['sea', { kind: 'crab' }];
  if (has('passero')) return ['birdPerch', { cute: true }];
  if (has('scoiattol')) return ['beast', { species: 'fox', pose: 'sit' }];
  if (has('ragno')) return ['spider', { web: has('tessitore', 'tombe'), armor: has('corazzat') }];
  if (has('mantide')) return ['mantis', { crown: has('imperatrice'), pose: rv() < .6 ? 'action' : 'stand' }];
  if (has('bruco', 'larva')) return ['larva', {}];
  if (has('formica')) return ['antSoldier', { leaf: has('tagliafoglie') }];
  if (n.startsWith('razza')) return ['ray', {}];
  if (has('balena')) return ['whale', { storm: has('tonante') }];
  if (has('medusa')) return ['jelly', {}];
  if (has('banco')) return ['school', {}];
  if (has('squalo') && kind === 'sea') return ['shark', { hammer: has('martello'), scar: has('duellante') }];
  if (has('testuggine', 'tartaruga')) return ['turtle', { moss: has('muschio') }];
  if (has('fiore carnivoro')) return ['flytrap', {}];
  if (has('treant', 'albero', 'madre bosco')) return ['treant', { flower: has('primo', 'madre'), beard: has('antico', 'primo') }];
  if (has('gorilla')) return ['ape', { armor: has('giada') && false, moss: has('giada') }];
  if (has('tricheco')) return ['beast', { species: 'seal', tusk: true }];
  if (has('foca')) return ['beast', { species: 'seal' }];
  if (has('cucciolo di drago', 'draghetto')) return ['babyDragon', {}];
  if (has('gatto nero')) return ['ghostCat', {}];
  if (has('fuoco fatuo', 'fiamma fatua')) return ['wisp', {}];
  if (has('grifone') && f !== 'guerriero') return ['beast', { species: 'griffin', flame: has('lanciafiamme', 'vapore'), wingCol: has('sole', 'alba', 'reale') ? null : null }];
  if (has('leone alato', 'leone fulmineo')) return ['beast', { species: 'lion', wings: true }];
  if (has('pegaso')) return ['beast', { species: 'horse', wings: true, pose: has('guerriero') ? 'rear' : null, armor: has('guerriero') }];
  if (has('unicorno')) return ['beast', { species: 'horse', unicorn: true }];
  if (has('lepre', 'coniglio')) return ['beast', { species: 'hare', pose: has('vento') ? 'run' : null }];
  if (has('carro', 'fortezza mobile')) return ['tank', { snow: has('polare', 'glacis'), aimUp: has('assalto') }];
  if (has('drone', 'fortezza volante', 'officina celeste')) return ['drone', { big: has('fortezza', 'officina') }];
  if (has('sottomarino', 'corazzata degli abissi')) return ['sub', { jaws: has('corazzata') }];
  if (has('golem di neve')) return ['snowGolem', {}];
  if (has('cristallo') && (f === 'golem')) return ['crystalGolem', {}];
  if (has('titano', 'gigante meccanico')) return ['colossus', {}];
  if (has('lich', 'mietitore')) return ['wraith', { weapon: has('mietitore') ? 'scythe' : null, lantern: has('lich') }];
  if (has('lanterna infestata')) return ['wraith', { lantern: true }];
  if (has('spettro') && kind === 'ghost' && rv() < .5) return ['wraith', {}];
  if (kind === 'ghost' && (has('fantasma mutaforma', 'principe demone', 'demone duellante', 'diavoletto') || rv() < .25)) return ['maskSpirit', { horns: f === 'demone' }];
  // umanoidi: genere, accessori, armi coerenti col nome
  if (kind === 'humanoid') {
    if (has(...FEM_W)) opt.fem = true; else if (has(...MASC_W)) opt.masc = true;
    if (has('arciere')) opt.weapon = 'bow';
    if (has('lanciere', 'lancia')) opt.weapon = 'spear';
    if (has('berserker')) { opt.weapon = 'axe'; opt.hstyle = 'wild'; opt.pose = rv() < .5 ? 'action' : 'leap'; }
    if (has('duellant')) opt.weapon = pick(rv, ['sword', 'dagger', 'katana']);
    if (has('incendiar', 'fiammante', 'braci') && opt.weapon !== 'sword') opt.weapon = 'flame';
    if (has('sciamano', 'evocatrice', 'profeta', 'sacerdot', 'monaca')) opt.weapon = pick(rv, ['staff', 'book', 'orb']);
    if (has('ninja')) { opt.mask = true; opt.hat = 'band'; opt.weapon = 'dagger'; }
    if (has('samurai') && !opt.robot) { opt.hat = 'kabuto'; opt.weapon = 'katana'; }
    if (has('nostromo', 'barbagrigia', 'sommo', 'lich')) opt.beard = true;
    if (has('capitano', 'ammiragli') && f === 'pirata') { opt.patch = rv() < .5; opt.weapon = rv() < .5 ? 'sword' : 'dagger'; opt.cape = true; }
    if (has('tritone', 'sirena')) opt.tail = has('ghiacci') ? '#9adfff' : '#3ad1b0';
    if (f === 'fata' && !opt.tail) { opt.fairy = true; opt.wings = false; opt.pose = opt.pose || pick(rv, ['float', 'cast', 'float']); opt.ears = 'elf'; }
    if (has('driade', 'ninfa')) { opt.ears = 'elf'; opt.fairy = false; }
    if (has('folletto')) { opt.ears = 'elf'; opt.fem = false; opt.hstyle = 'spiky'; }
    if (f === 'demone' || has('caduto', 'demone')) { opt.horns = true; if (opt.wings) opt.wingCol = '#2a1a3a'; }
    if (has('caduto')) opt.wingCol = '#3a2a4a';
    if (has('vampir')) opt.cape = true;
    if (has('sacerdotessa', 'monaca') && !opt.hat) opt.hat = 'veil';
    if (has('principessa', 'regina') && !opt.hat) opt.hat = 'tiara';
    if (f === 'gigante') { opt.beard = has('re ', 'signore', 'ariete') ? P_BEARD(def) : opt.beard; opt.weapon = has('signore', 're ') ? 'trident' : has('ariete') ? 'hammer' : pick(rv, ['hammer', 'fist', 'trident']); if (has('ariete')) opt.hat = 'horned'; }
    if (has('valchiria') && !opt.hat) opt.hat = 'horned';
    if (has('guardian', 'scudo', 'custode', 'paladin') && !['staff', 'bow'].includes(opt.weapon)) opt.shield = rv() < .7;
    if (has('generale', 'comandante')) opt.pose = opt.pose || 'point';
    if (has('assassino')) { opt.hat = opt.hat || 'hood'; opt.weapon = 'dagger'; opt.mask = true; }
    if (has('zombie')) opt.pose = opt.pose || 'stand';
    return [kind, opt];
  }
  // draghi: forme diverse
  if (kind === 'dragon') {
    if (has('marino', 'vapore', 'giada', 'celeste', 'paludi', 'radici', 'serpente')) return ['dragonSerpent', { pose: opt.pose }];
    if (has('viverna', 'picchiatore', 'stormo', 'assaltatore')) return ['wyvern', { pose: opt.pose }];
    if (has('gemello', 'gemino', 'madre')) return ['hydra', {}];
    if (f === 'rettile') return ['dragon', Object.assign(opt, { wingless: true })];
    const form = pick(rv, ['classic', 'classic', 'classic', 'serpent', 'wyvern']);
    if (form === 'serpent' && !opt.armored) return ['dragonSerpent', { pose: opt.pose }];
    if (form === 'wyvern') return ['wyvern', { pose: opt.pose }];
    return [kind, opt];
  }
  if (kind === 'bird') {
    if (opt.bat) return [kind, opt];
    if (has('gufo')) return ['owl', { glasses: has('saggezza') }];
    const form = has('aquila', 'falco') ? pick(rv, ['soar', 'perch', 'classic']) : has('corvo') ? pick(rv, ['perch', 'soar']) : opt.cute ? pick(rv, ['classic', 'perch']) : pick(rv, ['classic', 'soar', 'perch', 'classic']);
    if (form === 'soar') return ['birdSoar', opt];
    if (form === 'perch') return ['birdPerch', opt];
    return [kind, opt];
  }
  if (kind === 'beast') {
    if (has('volpe')) opt.species = 'fox';
    if (has('lince')) opt.species = 'lynx';
    if (has('pantera')) opt.species = 'cat';
    if (has('iena')) opt.species = 'hyena';
    if (has('alce', 'cervo')) { opt.species = 'deer'; if (has('dorato')) opt.antlerCol = '#ffd34d'; }
    if (has('toro', 'ariete') && !opt.species) opt.species = has('toro') ? 'bull' : 'ram';
    if (has('rinoceronte ariete')) opt.species = 'rhino';
    if (has('lava', 'fiamm', 'magma', 'vulcan', 'cenere')) opt.flame = true;
    if (has('corazzat', 'totem', 'custode')) opt.armor = true;
    if (has('gemell')) opt.tails = 2;
    if (has('lupacchiotto')) opt.pose = 'sit';
    if (has('alla carica', 'carica')) opt.pose = 'run';
    if (has('re ', 'capobranco', 'alfa')) opt.pose = opt.pose || 'roar';
    if (!opt.species) opt.species = pick(rv, ['wolf', 'cat', 'fox', 'tiger', 'bear']);
    return [kind, opt];
  }
  if (kind === 'ghost' && f === 'demone' && has('rovi', 'catene')) return [kind, opt];
  if (kind === 'insect') {
    if (!opt.wings && !opt.shell && rv() < .4) return ['mantis', {}];
    return [kind, opt];
  }
  if (kind === 'machine') {
    if (opt.round && rv() < .5) return ['drone', {}];
    return [kind, opt];
  }
  if (kind === 'golem') {
    if (has('ghiaccio', 'neve')) return [rv() < .5 ? 'crystalGolem' : 'snowGolem', {}];
    return [pick(rv, ['golem', 'crystalGolem', 'colossus']), {}];
  }
  if (kind === 'sea' && opt.kind === 'fish' && !has('lanterna', 'pesciolino', 'volante')) return [pick(rv, ['sea', 'shark']), opt];
  return [kind, opt];
}
function P_BEARD(def) { return { blue: '#bfefff', white: '#f4f9ff', green: '#8ad16a', red: '#ff8a3a', yellow: '#fff0b0', purple: '#c8b0ff' }[def.color] || true; }

const ART_CACHE = {}; let ART_N = 0;

// =====================================================================
// v24.3 · carte più uniche: tavolozza per carta, elementi dal nome, occhi e segni sul viso, proporzioni,
// scene lontane e meteo, magie/Nexus/Brave in più composizioni; due stili (A pulito, B ricco)
// =====================================================================
const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgb2hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mixC = (a, b, t) => /^#[0-9a-f]{6}$/i.test(a) && /^#[0-9a-f]{6}$/i.test(b) ? rgb2hex(hex2rgb(a).map((v, i) => v + (hex2rgb(b)[i] - v) * t)) : a;
function hueC(h, deg, sat = 1, lig = 0) {
  if (!/^#[0-9a-f]{6}$/i.test(h)) return h;
  let [r, g, b] = hex2rgb(h).map(v => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let H = 0, S = 0, L = (mx + mn) / 2;
  if (mx !== mn) { const d = mx - mn; S = L > .5 ? d / (2 - mx - mn) : d / (mx + mn); H = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; H /= 6; }
  H = (H + deg / 360 + 1) % 1; S = Math.max(0, Math.min(1, S * sat)); L = Math.max(0, Math.min(1, L + lig));
  const q = L < .5 ? L * (1 + S) : L + S - L * S, p = 2 * L - q, f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return rgb2hex(S ? [f(H + 1 / 3), f(H), f(H - 1 / 3)].map(v => v * 255) : [L * 255, L * 255, L * 255]);
}
// elementi riconosciuti dal nome
const ELEM_W = {
  fire: ['fiamm', 'brace', 'fuoco', 'ardent', 'ignis', 'pyr', 'cener', 'lava', 'magma', 'vulcan', 'fornace', 'rovent', 'incend', 'tizzon', 'scintill', 'infern'],
  ice: ['ghiacc', 'glacial', 'neve', 'polar', 'gelo', 'brina', 'frost', 'inverno', 'glacis'],
  shadow: ['ombra', 'ombre', 'notte', 'oscur', 'crepusc', 'tenebr', 'nyx', 'nocturn', 'eclis', 'nebbia', 'buio'],
  gold: ['oro ', 'd\'oro', 'dorat', 'aure', 'solar', 'sole', 'alba', 'luce', 'lucent', 'radios'],
  metal: ['acciaio', 'ferro', 'argent', 'metall', 'mecc', 'ingranagg', 'bronz', 'corazz', 'cromat'],
  jade: ['giada', 'smerald', 'muschi', 'foglie', 'fronde', 'radic', 'liana', 'germogl', 'bosco', 'silv', 'foresta', 'pini'],
  crystal: ['cristall', 'quarz', 'gemma', 'diamant', 'prism', 'specchi', 'riflett'],
  storm: ['tempest', 'tuono', 'tonante', 'fulmin', 'elettric', 'saett', 'lampo'],
  blood: ['sangue', 'cremisi', 'rubin', 'vampir', 'scarlatt'],
  deep: ['abiss', 'maree', 'marea', 'onda ', 'onde ', 'corall', 'sommers', 'correnti', 'profond', 'secche', 'scoglio'],
  cosmic: ['stell', 'astra', 'celest', 'cometa', 'meteor', 'cosm', 'galass', 'luna', 'lunare', 'zodiac'],
  ancient: ['antic', 'primo ', 'primordial', 'ancestr', 'vecch', 'rune', 'sepolcr', 'tomb', 'eterno', 'millenar'],
  royal: ['regina', 'imperat', 'sovran', 'signor', 'principe', 'principessa', 're ', 'reale ', 'trono'],
  poison: ['veleno', 'velenos', 'tossic', 'palude', 'paludi', 'spore', 'marcio', 'putrid'],
  wind: ['vento', 'tornado', 'vortic', 'gorgo', 'turbin', 'brezza', 'raffica', 'ali ', 'alato'],
};
function elemsOf(def) {
  const n = def.name.toLowerCase() + ' ';
  const hit = w => w.endsWith(' ') ? new RegExp('(^|[^a-zà-ù])' + w.trim() + '([^a-zà-ù]|$)').test(n) : n.includes(w);
  return Object.keys(ELEM_W).filter(k => ELEM_W[k].some(hit)).slice(0, 2);
}
const ELEM_TINT = {
  fire: { main: ['#ff5a2a', .35], acc: '#ffb020', eye: '#ffe94a', fx: '#ff8a2a' }, ice: { main: ['#bfefff', .45], light: '#f4fdff', acc: '#7ae8ff', eye: '#3fd8ff', fx: '#dff6ff' },
  shadow: { main: ['#2a1a40', .35], dark: ['#0a0614', .4], eye: '#ff3a6a', acc: '#b47bff' }, gold: { main: ['#ffd34d', .3], acc: '#ffd34d', light: '#fff2b0', eye: '#ff9a2a' },
  metal: { main: ['#b8c4d6', .45], dark: ['#4a5466', .35], acc: '#7ae8ff', eye: '#5af0ff' }, jade: { main: ['#3ad1a0', .35], acc: '#c6f58a', eye: '#ffe14a' },
  crystal: { main: ['#e8f4ff', .35], light: '#ffffff', acc: '#ff9ad0', eye: '#ffffff', fx: '#e8f4ff' }, storm: { main: ['#5a6aff', .2], acc: '#fff36b', eye: '#fff36b', fx: '#bfe6ff' },
  blood: { main: ['#c0102a', .4], acc: '#ff4a6a', eye: '#ff2a4a' }, deep: { main: ['#1a4aa0', .3], bg1: ['#020818', .5], acc: '#5af0ff', eye: '#7affd0' },
  cosmic: { main: ['#5a3ad0', .25], bg1: ['#06041a', .6], acc: '#c8b0ff', eye: '#fffbe0' }, ancient: { main: ['#a89878', .3], acc: '#d8c08a', eye: '#ffd27a' },
  royal: { acc: '#ffd34d', light: '#fff6c8' }, poison: { main: ['#6ad13a', .3], acc: '#b6ff3a', eye: '#b6ff3a', fx: '#c6ff7a' }, wind: { main: ['#cfefff', .2], acc: '#ffffff', fx: '#e6fbff' },
};
const EYE_HUES = ['#ffe94a', '#3fd8ff', '#ff4a7a', '#7affd0', '#ff9a2a', '#c47bff', '#5af0a0', '#ffffff', '#ff5a3a', '#6ab4ff'];
// tavolozza della carta: colore base + variazione propria + elemento dal nome
function cardPal(def) {
  const base = PAL[def.color], r = seeded(def.id + 'pal'), P = Object.assign({}, base);
  const hue = (r() - .5) * 28, sat = .9 + r() * .3, lig = (r() - .5) * .08;
  for (const k of ['main', 'dark', 'light', 'bg2']) P[k] = hueC(P[k], hue, sat, k === 'light' ? lig / 2 : lig);
  P.eye = r() < .45 ? pick(r, EYE_HUES) : P.eye;
  if (r() < .35) P.acc = hueC(P.acc, (r() - .5) * 90);
  for (const e of elemsOf(def)) { const T = ELEM_TINT[e]; for (const k in T) P[k] = Array.isArray(T[k]) ? mixC(P[k], T[k][0], T[k][1]) : T[k]; }
  return P;
}
// occhi: stile per carta (impostato da cardArtBase, null nei ritratti)
let EYE_ST = null;
const EYE_TYPES = { dragon: ['slit', 'sharp', 'glow', 'slit', 'ring'], beast: ['sharp', 'anime', 'slit', 'ring', 'heavy'], humanoid: ['anime', 'ring', 'heavy', 'cute', 'star', 'sharp', 'anime'],
  ghost: ['glow', 'glow', 'ring', 'cute'], machine: ['glow', 'glow', 'ring'], golem: ['glow', 'glow', 'sharp'], insect: ['glow', 'ring', 'cute'], bird: ['anime', 'sharp', 'ring', 'cute'], sea: ['cute', 'anime', 'ring', 'glow'], plant: ['cute', 'anime', 'heavy', 'glow'] };
const FACE_MARKS = ['', '', 'paint', 'brow', 'scar', 'lash', 'tear', 'trail', 'paint2', 'gem'];
const eyeBase = eye;
eye = function (x, y, s, col, o = {}) {
  const E = EYE_ST; if (!E) return eyeBase(x, y, s, col, o);
  const n = E.n++, c = n % 2 && E.col2 ? E.col2 : col, w = 5.5 * s, h = (o.round ? 5.5 : 3.6) * s, ang = o.angry ? -14 : 0, t = o.slit && E.type !== 'glow' ? 'slit' : E.type;
  let out;
  if (t === 'glow') out = `<ellipse cx="${x}" cy="${y}" rx="${w * 1.5}" ry="${h * 1.3}" fill="${c}" opacity=".3"/><path d="M${x - w} ${y} Q${x} ${y - h * 1.4} ${x + w} ${y - h * .3} Q${x} ${y + h} ${x - w} ${y}Z" class="keep" fill="${c}" ${O(1.1)}/><path d="M${x - w * .5} ${y - h * .25} Q${x} ${y - h * .8} ${x + w * .5} ${y - h * .4}" stroke="#fff" stroke-width="${(.7 * s).toFixed(2)}" fill="none" opacity=".9"/>`;
  else if (t === 'slit') out = `<path d="M${x - w} ${y} Q${x} ${y - h * 1.5} ${x + w} ${y - h * .3} Q${x} ${y + h * 1.2} ${x - w} ${y}Z" class="keep" fill="${c}" ${O(1.2)}/><ellipse cx="${x + w * .1}" cy="${y - h * .2}" rx="${w * .13}" ry="${h * 1.05}" fill="${OL}"/><circle cx="${x + w * .45}" cy="${y - h * .6}" r="${w * .17}" fill="#fff"/>`;
  else if (t === 'sharp') out = `<path d="M${x - w * 1.1} ${y + h * .2} Q${x} ${y - h} ${x + w * 1.1} ${y - h * .5} Q${x} ${y + h * .6} ${x - w * 1.1} ${y + h * .2}Z" class="keep" fill="#fff" ${O(1.2)}/><circle cx="${x + w * .15}" cy="${y - h * .15}" r="${h * .62}" fill="${c}"/><circle cx="${x + w * .15}" cy="${y - h * .15}" r="${h * .28}" fill="${OL}"/><circle cx="${x + w * .35}" cy="${y - h * .4}" r="${w * .13}" fill="#fff"/>`;
  else if (t === 'ring') out = eyeBase(x, y, s, c, o) + `<ellipse cx="${x + w * .15}" cy="${y - h * .2}" rx="${w * .42}" ry="${h * .75}" fill="none" stroke="#fff" stroke-width="${(.45 * s).toFixed(2)}" opacity=".7" transform="rotate(${ang} ${x} ${y})"/>`;
  else if (t === 'cute') out = eyeBase(x, y, s * 1.12, c, Object.assign({}, o, { round: true, angry: false })) + `<circle cx="${x - w * .25}" cy="${y - h * .05}" r="${w * .18}" fill="#fff"/>`;
  else if (t === 'star') out = eyeBase(x, y, s, c, o) + `<g transform="translate(${x + w * .15} ${y - h * .15}) rotate(${ang})">${sparkle(0, 0, h * .55, '#fff')}</g>`;
  else if (t === 'heavy') out = eyeBase(x, y, s, c, o) + `<path d="M${x - w * 1.05} ${y - h * .15} Q${x} ${y - h * 1.35} ${x + w * 1.05} ${y - h * .45} L${x + w} ${y - h * 1.1} Q${x} ${y - h * 2} ${x - w} ${y - h * .9}Z" fill="${E.lid || OL}" opacity=".9" transform="rotate(${ang} ${x} ${y})"/>`;
  else out = eyeBase(x, y, s, c, o);
  // segni sul viso
  const m = E.mark, side = n % 2 ? 1 : -1;
  if (m === 'paint') out += `<path d="M${x - w * .6} ${y + h * 1.6} l${w * .4} ${h * 1.6} M${x} ${y + h * 1.6} l${w * .4} ${h * 1.6}" stroke="${E.mc}" stroke-width="${(1.1 * s).toFixed(2)}" stroke-linecap="round"/>`;
  if (m === 'paint2') out += `<path d="M${x - w * 1.1} ${y + h * 1.5} Q${x} ${y + h * 2.3} ${x + w * 1.1} ${y + h * 1.5}" stroke="${E.mc}" stroke-width="${(1.3 * s).toFixed(2)}" fill="none" stroke-linecap="round"/>`;
  if (m === 'brow') out += `<path d="M${x - w * 1.1} ${y - h * 1.9 + (o.angry ? side * -h * .5 : 0)} L${x + w * 1.1} ${y - h * 2.2 - (o.angry ? side * -h * .5 : 0)}" stroke="${OL}" stroke-width="${(1.6 * s).toFixed(2)}" stroke-linecap="round"/>`;
  if (m === 'scar' && n === 0) out += `<path d="M${x - w * .3} ${y - h * 2.4} L${x + w * .5} ${y + h * 2.2}" stroke="#c84a5a" stroke-width="${(1 * s).toFixed(2)}" stroke-linecap="round"/><path d="M${x - w * .2} ${y - h * 1.2} l${w * .4} -${h * .2} M${x + w * .1} ${y + h * .9} l${w * .4} -${h * .2}" stroke="#c84a5a" stroke-width="${(.6 * s).toFixed(2)}"/>`;
  if (m === 'lash') out += `<path d="M${x + side * w} ${y - h * .4} l${side * w * .45} -${h * .6} M${x + side * w * .6} ${y - h * 1} l${side * w * .3} -${h * .7}" stroke="${OL}" stroke-width="${(.8 * s).toFixed(2)}" stroke-linecap="round"/>`;
  if (m === 'tear') out += `<circle cx="${x + side * w * .7}" cy="${y + h * 1.9}" r="${(.9 * s).toFixed(2)}" fill="${E.mc}"/>`;
  if (m === 'trail') out += `<path d="M${x + w} ${y - h * .3} q${w * 1.4} -${h * .4} ${w * 2.6} ${h * .6}" stroke="${c}" stroke-width="${(1.1 * s).toFixed(2)}" fill="none" opacity=".75" stroke-linecap="round"/>`;
  if (m === 'gem' && n === 0) out += `<path d="M${x + w * 1.6} ${y - h * 3} l${1.6 * s} ${2 * s} -${1.6 * s} ${2 * s} -${1.6 * s} -${2 * s}Z" fill="${E.mc}" ${O(.6)}/>`;
  return out;
};
// effetti dell'elemento attorno alla creatura (dietro e davanti)
function elemFX(el, P, r, g) {
  const R = (a, b) => a + r() * (b - a), out = { back: '', front: '' };
  switch (el) {
    case 'fire': out.back = Array.from({ length: 6 }, () => { const x = R(30, 170), h = R(30, 70); return `<path d="M${f1(x - 10)} 128 Q${f1(x - 16)} ${f1(128 - h * .6)} ${f1(x)} ${f1(128 - h)} Q${f1(x + 4)} ${f1(128 - h * .5)} ${f1(x + 12)} ${f1(128 - h * .7)} Q${f1(x + 16)} ${f1(128 - h * .3)} ${f1(x + 10)} 128Z" fill="url(#${g}fx)" opacity=".55"/>`; }).join('');
      out.front = Array.from({ length: 10 }, () => `<circle cx="${f1(R(10, 190))}" cy="${f1(R(10, 120))}" r="${f1(R(.6, 1.8))}" fill="${pick(r, ['#ffd23f', '#ff8a2a', '#fff'])}" opacity=".85"/>`).join(''); break;
    case 'ice': out.back = Array.from({ length: 5 }, () => { const x = R(20, 180), h = R(18, 44), w = R(6, 12); return `<path d="M${f1(x - w)} 130 L${f1(x)} ${f1(130 - h)} L${f1(x + w)} 130Z" fill="#dff6ff" opacity=".7" ${O(1)}/><path d="M${f1(x)} ${f1(130 - h + 4)} L${f1(x - w * .3)} 126" stroke="#fff" stroke-width="1"/>`; }).join('');
      out.front = Array.from({ length: 4 }, () => { const x = R(14, 186), y = R(10, 70), k = R(3, 6); return `<path d="M${f1(x - k)} ${f1(y)}h${f1(k * 2)}M${f1(x)} ${f1(y - k)}v${f1(k * 2)}M${f1(x - k * .7)} ${f1(y - k * .7)}l${f1(k * 1.4)} ${f1(k * 1.4)}M${f1(x + k * .7)} ${f1(y - k * .7)}l-${f1(k * 1.4)} ${f1(k * 1.4)}" stroke="#fff" stroke-width="1.1" opacity=".9"/>`; }).join(''); break;
    case 'shadow': out.back = Array.from({ length: 5 }, () => { const x = R(20, 180), y = R(60, 120); return `<path d="M${f1(x)} ${f1(y)} q${f1(R(-20, 20))} -${f1(R(20, 40))} ${f1(R(-10, 10))} -${f1(R(40, 70))}" stroke="#0a0614" stroke-width="${f1(R(8, 16))}" fill="none" opacity=".45" stroke-linecap="round"/>`; }).join('') + `<ellipse cx="100" cy="122" rx="70" ry="12" fill="${P.acc}" opacity=".18"/>`; break;
    case 'gold': out.back = `<g opacity=".5">${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<path d="M100 70 L${f1(100 + Math.cos(a) * 120)} ${f1(70 + Math.sin(a) * 120)} L${f1(100 + Math.cos(a + .1) * 120)} ${f1(70 + Math.sin(a + .1) * 120)}Z" fill="#fff2b0"/>`; }).join('')}</g>`;
      out.front = Array.from({ length: 3 }, () => { const x = r() < .5 ? R(8, 36) : R(164, 192), y = R(12, 120); return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="6" ry="2.4" fill="none" stroke="url(#${g}go)" stroke-width="1.6"/>`; }).join(''); break;
    case 'metal': out.front = Array.from({ length: 3 }, () => { const x = R(16, 184), y = R(14, 60), k = R(4, 8); return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(R(0, 60))})">${Array.from({ length: 8 }, (_, i) => `<rect x="${f1(-k * .2)}" y="${f1(-k * 1.25)}" width="${f1(k * .4)}" height="${f1(k * .5)}" fill="url(#${g}me)" transform="rotate(${i * 45})" ${O(.5)}/>`).join('')}<circle r="${f1(k)}" fill="url(#${g}me)" ${O(.8)}/><circle r="${f1(k * .4)}" fill="${P.bg1}"/></g>`; }).join(''); break;
    case 'jade': out.back = Array.from({ length: 4 }, (_, i) => { const x = i < 2 ? R(0, 40) : R(160, 200); return `<path d="M${f1(x)} 140 Q${f1(x + R(-20, 20))} 90 ${f1(x + R(-10, 10))} ${f1(R(30, 60))}" stroke="#2a7a3a" stroke-width="3.4" fill="none" ${O(0)}/>` + Array.from({ length: 3 }, (_, k) => `<path d="M${f1(x + R(-8, 8))} ${f1(110 - k * 22)} q6 -7 12 0 q-6 7 -12 0Z" fill="${P.acc}" ${O(.6)}/>`).join(''); }).join(''); break;
    case 'crystal': out.back = Array.from({ length: 4 }, () => { const x = R(14, 186), h = R(20, 46), w = R(5, 9), a = R(-20, 20); return `<g transform="rotate(${f1(a)} ${f1(x)} 130)"><path d="M${f1(x - w)} 130 L${f1(x - w)} ${f1(130 - h * .7)} L${f1(x)} ${f1(130 - h)} L${f1(x + w)} ${f1(130 - h * .7)} L${f1(x + w)} 130Z" fill="${P.acc}" opacity=".75" ${O(1)}/><path d="M${f1(x)} ${f1(130 - h)} V128" stroke="#fff" stroke-width="1" opacity=".8"/></g>`; }).join('');
      out.front = Array.from({ length: 5 }, () => sparkle(f1(R(10, 190)), f1(R(10, 110)), R(2, 4))).join(''); break;
    case 'storm': out.front = Array.from({ length: 2 }, () => { let x = R(20, 180), y = 0, d = `M${f1(x)} 0`; for (let i = 0; i < 5; i++) { x += R(-12, 12); y += R(10, 18); d += ` L${f1(x)} ${f1(y)}`; } return `<path d="${d}" stroke="#fff36b" stroke-width="2.6" fill="none" opacity=".9"/><path d="${d}" stroke="#fff" stroke-width="1" fill="none"/>`; }).join('');
      out.back = `<path d="M0 0 H200 V40 H0Z" fill="#1a1a3a" opacity=".35"/>`; break;
    case 'blood': out.back = `<circle cx="${pick(r, [36, 164])}" cy="28" r="16" fill="#c0102a" opacity=".8"/><circle cx="${pick(r, [36, 164])}" cy="28" r="22" fill="#ff2a4a" opacity=".2"/>`; break;
    case 'deep': out.back = `<g opacity=".35">${Array.from({ length: 5 }, (_, i) => `<path d="M${f1(R(-20, 60))} ${f1(i * 30)} q50 10 100 0 t100 0" stroke="#bfefff" stroke-width="1.4" fill="none"/>`).join('')}</g>`;
      out.front = Array.from({ length: 8 }, () => `<circle cx="${f1(R(10, 190))}" cy="${f1(R(10, 120))}" r="${f1(R(1.2, 3.4))}" fill="none" stroke="#dff6ff" stroke-width="1" opacity=".8"/>`).join(''); break;
    case 'cosmic': { const pts = Array.from({ length: 5 }, () => [R(14, 186), R(8, 56)]); out.back = `<path d="M${pts.map(pt).join(' L')}" stroke="#c8b0ff" stroke-width=".8" fill="none" opacity=".7"/>` + pts.map(p => sparkle(f1(p[0]), f1(p[1]), 2.6, '#fffbe0')).join('') + `<circle cx="${f1(R(30, 170))}" cy="${f1(R(10, 30))}" r="${f1(R(6, 12))}" fill="${P.acc}" opacity=".5"/>`; break; }
    case 'ancient': out.back = `<g opacity=".7"><ellipse cx="100" cy="124" rx="64" ry="11" fill="none" stroke="${P.acc}" stroke-width="2"/><ellipse cx="100" cy="124" rx="52" ry="8" fill="none" stroke="${P.acc}" stroke-width="1" stroke-dasharray="2 5"/>${Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<path d="M${f1(100 + Math.cos(a) * 58)} ${f1(124 + Math.sin(a) * 9.5)} l2 -3 2 3" stroke="${P.acc}" stroke-width="1" fill="none"/>`; }).join('')}</g>`
      + `<path d="M${f1(R(10, 40))} 128 v-30 h8 v30 M${f1(R(160, 182))} 128 v-22 h8 v22" fill="#8a8070" ${O(1)} opacity=".8"/>`; break;
    case 'royal': out.front = `<g transform="translate(${pick(r, [22, 178])} 20)"><path d="M-10 6 l2 -10 4 6 4 -9 4 9 4 -6 2 10Z" fill="url(#${g}go)" ${O(1)}/></g>`; out.back = `<path d="M${pick(r, [12, 170])} 10 v60 l9 -8 9 8 v-60Z" fill="${P.dark}" opacity=".7" ${O(1)}/>`; break;
    case 'poison': out.back = `<path d="M0 120 Q50 108 100 120 T200 118 V140 H0Z" fill="#6ad13a" opacity=".35"/>`; out.front = Array.from({ length: 6 }, () => `<circle cx="${f1(R(10, 190))}" cy="${f1(R(70, 130))}" r="${f1(R(1.5, 4))}" fill="#b6ff3a" opacity=".55" ${O(.5)}/>`).join(''); break;
    case 'wind': out.front = Array.from({ length: 3 }, () => { const y = R(20, 110), x = R(-20, 80); return `<path d="M${f1(x)} ${f1(y)} q30 -14 60 0 t50 -6 q10 -2 8 -10" stroke="#fff" stroke-width="2" fill="none" opacity=".55" stroke-linecap="round"/>`; }).join(''); break;
  }
  return out;
}
// scene lontane: paesaggio sullo sfondo e meteo
function farScene(def, P, r) {
  const R = (a, b) => a + r() * (b - a), n = def.name.toLowerCase();
  const kinds = ['', 'mountains', 'ruins', 'castle', 'islands', 'spires', 'planet', 'tree', 'falls', 'city'];
  const k = n.includes('tempio') || n.includes('sacerd') ? 'ruins' : n.includes('re ') || n.includes('regin') ? 'castle' : pick(r, kinds);
  const c = P.bg1, o = .55;
  let s = '';
  if (k === 'mountains') s = `<path d="M0 100 L${f1(R(20, 40))} ${f1(R(50, 70))} L${f1(R(60, 80))} 92 L${f1(R(100, 120))} ${f1(R(40, 60))} L${f1(R(140, 160))} 90 L${f1(R(170, 190))} ${f1(R(55, 75))} L200 96 V140 H0Z" fill="${c}" opacity=".45"/>`;
  if (k === 'ruins') s = Array.from({ length: 4 }, (_, i) => { const x = 14 + i * 50 + R(-6, 6), h = R(26, 50); return `<path d="M${f1(x)} 104 v-${f1(h)} h9 v${f1(h * .6)} l3 -4 v${f1(h * .4 + 4)}Z" fill="${c}" opacity="${o}"/>`; }).join('');
  if (k === 'castle') { const x = R(20, 150); s = `<path d="M${f1(x)} 100 v-34 h6 v-6 h4 v6 h6 v-14 l6 -8 6 8 v14 h6 v-6 h4 v6 h6 v34Z" fill="${c}" opacity="${o}"/>`; }
  if (k === 'islands') s = Array.from({ length: 3 }, () => { const x = R(10, 190), y = R(18, 50), w = R(10, 22); return `<path d="M${f1(x - w)} ${f1(y)} h${f1(w * 2)} l-${f1(w * .6)} ${f1(w * .7)} h-${f1(w * .8)}Z" fill="${c}" opacity="${o}"/><path d="M${f1(x - w * .6)} ${f1(y)} q${f1(w * .3)} -6 ${f1(w * .6)} 0" fill="${P.main}" opacity=".5"/>`; }).join('');
  if (k === 'spires') s = Array.from({ length: 5 }, () => { const x = R(0, 200), h = R(30, 70); return `<path d="M${f1(x - 5)} 104 L${f1(x)} ${f1(104 - h)} L${f1(x + 5)} 104Z" fill="${c}" opacity="${o}"/>`; }).join('');
  if (k === 'planet') { const x = R(24, 176), y = R(16, 34), rr = R(10, 18); s = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="${P.light}" opacity=".45"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rr * 1.7)}" ry="${f1(rr * .35)}" fill="none" stroke="${P.light}" stroke-width="1.4" opacity=".5" transform="rotate(-16 ${f1(x)} ${f1(y)})"/>`; }
  if (k === 'tree') { const x = R(14, 186); s = `<path d="M${f1(x - 3)} 104 V60 h6 V104Z" fill="${c}" opacity="${o}"/><ellipse cx="${f1(x)}" cy="54" rx="22" ry="16" fill="${c}" opacity="${o}"/>`; }
  if (k === 'falls') { const x = R(20, 170); s = `<path d="M${f1(x)} 30 h14 V104 h-14Z" fill="#dff6ff" opacity=".3"/><path d="M${f1(x - 10)} 30 h34 v-8 h-34Z" fill="${c}" opacity="${o}"/>`; }
  if (k === 'city') s = Array.from({ length: 7 }, (_, i) => { const x = i * 30 + R(0, 10), h = R(16, 40); return `<rect x="${f1(x)}" y="${f1(104 - h)}" width="${f1(R(10, 20))}" height="${f1(h)}" fill="${c}" opacity="${o}"/>`; }).join('');
  // meteo
  const wk = pick(r, ['', '', '', 'rain', 'snow', 'aurora', 'fog', 'petals', 'fireflies']);
  let w = '';
  if (wk === 'rain') w = Array.from({ length: 22 }, () => { const x = R(0, 210), y = R(0, 130); return `<path d="M${f1(x)} ${f1(y)} l-3 9" stroke="#bfe6ff" stroke-width=".8" opacity=".45"/>`; }).join('');
  if (wk === 'snow') w = Array.from({ length: 20 }, () => `<circle cx="${f1(R(0, 200))}" cy="${f1(R(0, 130))}" r="${f1(R(.6, 1.6))}" fill="#fff" opacity=".8"/>`).join('');
  if (wk === 'aurora') w = `<path d="M0 30 Q50 10 100 28 T200 20 V44 Q150 30 100 46 T0 50Z" fill="#7affd0" opacity=".22"/><path d="M0 40 Q60 22 110 40 T200 34" stroke="#c47bff" stroke-width="4" fill="none" opacity=".22"/>`;
  if (wk === 'fog') w = Array.from({ length: 3 }, (_, i) => `<ellipse cx="${f1(R(20, 180))}" cy="${f1(96 + i * 10)}" rx="${f1(R(50, 90))}" ry="7" fill="#fff" opacity=".14"/>`).join('');
  if (wk === 'petals') w = Array.from({ length: 10 }, () => { const x = R(0, 200), y = R(0, 120); return `<path d="M${f1(x)} ${f1(y)} q2 -3 4 0 q-2 3 -4 0Z" fill="#ffc0dc" opacity=".85" transform="rotate(${f1(R(0, 180))} ${f1(x)} ${f1(y)})"/>`; }).join('');
  if (wk === 'fireflies') w = Array.from({ length: 10 }, () => { const x = R(0, 200), y = R(20, 120); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="3" fill="#fff6a0" opacity=".25"/><circle cx="${f1(x)}" cy="${f1(y)}" r="1" fill="#fffbe0"/>`; }).join('');
  return { far: s, weather: w };
}
// stile B «ricco»: luce da una direzione, ombra morbida, bagliori, texture e grana
function richLayer(P, r, g, creature) {
  const lx = r() < .5 ? 0 : 1, gid = g + 'rl';
  return `<defs><linearGradient id="${gid}a" x1="${lx}" y1="0" x2="${1 - lx}" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
    <radialGradient id="${gid}b" cx="${lx ? .82 : .18}" cy=".12" r=".55"><stop offset="0" stop-color="${P.light}" stop-opacity=".55"/><stop offset="1" stop-color="${P.light}" stop-opacity="0"/></radialGradient>
    <linearGradient id="${gid}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.dark}" stop-opacity="0"/><stop offset="1" stop-color="${hueC(P.dark, -30, 1.2, -.1)}" stop-opacity=".65"/></linearGradient>
    <pattern id="${gid}h" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0 V4" stroke="#000" stroke-width=".7" opacity=".22"/></pattern>
    <pattern id="${gid}n" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="1" cy="2" r=".4" fill="#fff" opacity=".18"/><circle cx="5" cy="5" r=".35" fill="#000" opacity=".2"/></pattern></defs>
    <rect width="200" height="140" fill="url(#${gid}a)" style="mix-blend-mode:soft-light"/>
    <rect width="200" height="140" fill="url(#${gid}a)" style="mix-blend-mode:overlay" opacity=".55"/>
    <rect y="80" width="200" height="60" fill="url(#${gid}c)" style="mix-blend-mode:multiply"/>
    <rect width="200" height="140" fill="url(#${gid}b)" style="mix-blend-mode:screen"/>
    ${creature ? `<path d="M${lx ? 0 : 120} 140 L${lx ? 80 : 200} 140 L${lx ? 0 : 200} 60Z" fill="url(#${gid}h)"/>` : ''}
    <rect width="200" height="140" fill="url(#${gid}n)"/>`;
}
// la sfocatura dello sfondo (profondità) nello stile B
const RICH_BLUR = g => `<filter id="${g}bl" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.1"/></filter><filter id="${g}gw" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2"/></filter>
  <linearGradient id="${g}st" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#ffcf8a"/><stop offset=".5" stop-color="#808080"/><stop offset="1" stop-color="#3a5aff"/></linearGradient>`;
// stile attivo: 'A' pulito (predefinito), 'B' ricco
let ART_STYLE = (typeof window !== 'undefined' && window.ART_STYLE) || 'A';
function setArtStyle(s) { if (s === ART_STYLE) return; ART_STYLE = s; for (const k in ART_CACHE) delete ART_CACHE[k]; }

function cardArtBase(def) {
  if (ART_CACHE[def.id]) return ART_CACHE[def.id].replaceAll('__G__', 'g' + (++ART_N));
  const P = cardPal(def), r = seeded(def.id), g = '__G__', B = ART_STYLE === 'B';
  let [kind, opt] = artSpec2(def);
  // occhi e segni sul viso propri della carta
  { const re = seeded(def.id + 'eye'), fam = { dragonSerpent: 'dragon', wyvern: 'dragon', hydra: 'dragon', babyDragon: 'dragon', turtle: 'beast', ape: 'beast', birdPerch: 'bird', birdSoar: 'bird', owl: 'bird', wraith: 'ghost', wisp: 'ghost', maskSpirit: 'ghost', ghostCat: 'ghost', spider: 'insect', mantis: 'insect', larva: 'insect', antSoldier: 'insect', flytrap: 'plant', treant: 'plant', tank: 'machine', drone: 'machine', sub: 'machine', crystalGolem: 'golem', snowGolem: 'golem', colossus: 'golem', ray: 'sea', whale: 'sea', jelly: 'sea', shark: 'sea', school: 'sea' }[kind] || kind;
    EYE_ST = { n: 0, type: pick(re, EYE_TYPES[fam] || EYE_TYPES.beast), mark: pick(re, FACE_MARKS), mc: pick(re, [P.acc, '#ff4a6a', '#fff', P.eye, '#5af0ff']), col2: re() < .12 ? pick(re, EYE_HUES) : null, lid: re() < .5 ? P.dark : OL }; }
  const X = def.rarity === 'X' || def.rarity === 'K' ? (XSPEC[def.id] || {}) : def.rarity === 'Z' ? { aura: 'stars' } : null;
  if (X) opt = Object.assign({}, opt, X.pose ? { pose: X.pose } : {});
  const twin = /gemell|gemin|gemello|gemelle/i.test(def.name) && !['sigil', 'place', 'item'].includes(kind);
  const body0 = (twin ? `<g transform="translate(-34 -8) scale(.78) translate(28 34)" opacity=".75">${DRAW[kind](seeded(def.id + 'tw'), P, g, opt)}</g>` : '') + DRAW[kind](r, P, g, opt) + markings(def, P, r, kind);
  const action = opt.pose === 'action' || opt.pose === 'pounce' || opt.pose === 'dive' || opt.pose === 'roar';
  const rc = seeded(def.id + 'cam');
  // inquadratura: figura intera, primo piano, dal basso o di lato
  const cam = X ? 'full' : pick(rc, ['full', 'full', 'close', 'low', 'side']);
  const camT = cam === 'close' ? 'translate(100 118) scale(1.28) translate(-100 -92)' : cam === 'low' ? 'translate(0 8) translate(100 124) scale(1.12) translate(-100 -124)' : cam === 'side' ? `translate(${rc() < .5 ? -22 : 22} 0)` : '';
  EYE_ST = null;
  // v24.3: colori già propri della carta (niente filtri CSS, più leggero); proporzioni diverse in larghezza e altezza
  const vary = ['sigil', 'place', 'item'].includes(kind) ? null : { sc: X ? 1.04 : .92 + r() * .12, sx: .92 + seeded(def.id + 'prop')() * .16, sy: .92 + seeded(def.id + 'prop2')() * .16, flip: r() < .5 ? -1 : 1 };
  // v24.4: corpo tutto unito — un solo contorno esterno (sagoma scura dietro) e niente linee tra le parti
  const OLF = `<defs><filter id="${g}ol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feComponentTransfer in="SourceAlpha" result="a"><feFuncA type="discrete" tableValues="0 0 0 0 0 0 0 0 0 1"/></feComponentTransfer><feMorphology in="a" operator="dilate" radius="1.5" result="d"/><feFlood flood-color="${OL}"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  // v25: contorno unito anche per Brave (item) e Nexus (place)
  const uni = (vary || kind === 'item' || kind === 'place') ? OLF + `<g class="uni" filter="url(#${g}ol)">${body0}</g>` : body0;
  const body = vary ? `<g transform="${camT}"><g transform="translate(100 124) scale(${(vary.sc * vary.sx * vary.flip).toFixed(3)} ${(vary.sc * vary.sy).toFixed(3)}) translate(-100 -124)">${uni}</g></g>` : uni;
  const COL_EL = { red: ['fire', 'blood', 'storm', 'fire'], purple: ['shadow', 'cosmic', 'poison', 'shadow'], green: ['jade', 'poison', 'wind', 'jade'], white: ['ice', 'metal', 'crystal', 'wind'], yellow: ['gold', 'storm', 'crystal', 'gold'], blue: ['deep', 'ice', 'storm', 'deep'] };
  let els = elemsOf(def); if (!els.length) { const re2 = seeded(def.id + 'ce'); if (re2() < .55) els = [pick(re2, COL_EL[def.color] || ['wind'])]; }
  const efx = els.map((e, i) => elemFX(e, P, seeded(def.id + 'el' + i), g)), eb = efx.map(x => x.back).join(''), ef = efx.map(x => x.front).join('');
  const fs = farScene(def, P, seeded(def.id + 'far'));
  const deco = nameDeco(def, P, seeded(def.id + 'deco'), g);
  const crown = X && X.crown ? `<g transform="translate(0 -4)">${''}</g>` : '';
  const xfx = X ? xAura(X.aura, P, g, r) : '';
  const zframe = def.rarity === 'Z' ? `<g opacity=".85">${Array.from({ length: 9 }, () => `<circle cx="${(8 + r() * 184).toFixed(1)}" cy="${(6 + r() * 60).toFixed(1)}" r="${(.6 + r() * 1.2).toFixed(1)}" fill="#fff"/>`).join('')}</g><rect x="3" y="3" width="194" height="134" rx="6" fill="none" stroke="#cfe0ff" stroke-width="2.5"/><rect x="6" y="6" width="188" height="128" rx="5" fill="none" stroke="#8a6aff" stroke-width="1" stroke-dasharray="2 4"/><text x="186" y="24" text-anchor="end" font-size="20" fill="#e8eeff" opacity=".9" style="filter:drop-shadow(0 0 4px #8ab4ff)">${def.glyph || ''}</text>` : '';
  const frame = def.rarity === 'Z' ? zframe : def.rarity === 'K' ? `<defs><linearGradient id="${g}rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a7a"/><stop offset=".25" stop-color="#ffd34d"/><stop offset=".5" stop-color="#5af0a0"/><stop offset=".75" stop-color="#5ab4ff"/><stop offset="1" stop-color="#c47bff"/></linearGradient></defs><rect x="3" y="3" width="194" height="134" rx="6" fill="none" stroke="url(#${g}rb)" stroke-width="4"/>${sparkle(14, 14, 7)}${sparkle(186, 126, 7)}${sparkle(186, 14, 5)}${sparkle(14, 126, 5)}`
    : X ? `<rect x="3" y="3" width="194" height="134" rx="6" fill="none" stroke="url(#${g}go)" stroke-width="3"/>${sparkle(14, 14, 6)}${sparkle(186, 126, 6)}` : '';
  // v23.7: paesaggio, ora del giorno, simbolo dietro la creatura, particelle; magie, Nexus e Brave illustrati
  const rb = seeded(def.id + 'bio'), bi = Math.floor(rb() * 4), biome = bi && BIOME[def.color] && BIOME[def.color][bi] ? BIOME[def.color][bi](P, rb) : '';
  const tod = TINT[Math.floor(seeded(def.id + 'tod')() * TINT.length)], tint = tod ? `<rect width="200" height="140" fill="${tod[0]}" opacity="${tod[1]}"/>` : '';
  const rbd = seeded(def.id + 'bd'), creature = !['sigil', 'place', 'item'].includes(kind);
  const bd = creature && !X ? backdrop(action ? pick(rbd, ['speed', 'burst', 'speed']) : pick(rbd, BACKDROPS), P, rbd, g) : '';
  const rp = seeded(def.id + 'pt'), pk = pick(rp, PARTS[def.color] || ['mote']), parts = particles(pk, P, rp, 6 + Math.floor(rp() * 9));
  let main = body;
  if (kind === 'sigil') { const mv = Math.floor(seeded(def.id + 'mv')() * 4), rc2 = seeded(def.id + 'mc');
    const circle = `<g opacity=".55"><circle cx="100" cy="74" r="${f1(44 + rc2() * 14)}" fill="none" stroke="${P.acc}" stroke-width="1.6" stroke-dasharray="${pick(rc2, ['2 4', '6 3', '1 3', '10 4'])}"/><circle cx="100" cy="74" r="${f1(30 + rc2() * 8)}" fill="none" stroke="${P.light}" stroke-width="1"/>${Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2 + rc2(); return `<circle cx="${f1(100 + Math.cos(a) * 50)}" cy="${f1(74 + Math.sin(a) * 50)}" r="2.4" fill="${P.acc}"/>`; }).join('')}</g>`;
    const T = ['', 'translate(200 0) scale(-1 1)', 'translate(100 74) scale(1.16) rotate(-6) translate(-100 -74)', 'translate(100 74) scale(.9) rotate(5) translate(-100 -74)'][mv];
    main = (mv >= 2 ? circle : '') + `${OLF}<g filter="url(#${g}ol)" class="uni"><g transform="${T}">${magicScene(opt.act, P, seeded(def.id + 'mg'), g)}</g></g>` + `<g transform="translate(6 6) scale(.3)" opacity=".95">${DRAW.sigil(r, P, g, opt)}</g>`; }
  else if (kind === 'place') main = nexusSky(P, seeded(def.id + 'sky')) + body;
  else if (kind === 'item') { const sv = Math.floor(seeded(def.id + 'sv')() * 4);
    main = sv === 0 ? braveStage(P, seeded(def.id + 'st'), g) + `<g transform="translate(100 66) scale(.82) translate(-100 -70)">${body}</g>`
      : sv === 1 ? `<g transform="translate(100 74) rotate(${f1(-14 + seeded(def.id + 'sr')() * 28)}) scale(.78) translate(-100 -70)">${body}</g><path d="M40 136 Q52 104 82 108 Q100 96 120 108 Q150 102 162 136Z" fill="#6a6058" ${O(1.6)}/><path d="M70 116 l8 -6 M120 114 l10 4 M98 108 l2 -6" stroke="#4a4038" stroke-width="1.6"/>`
      : sv === 2 ? `<path d="M100 8 L148 40 L148 104 L100 134 L52 104 L52 40Z" fill="${P.light}" opacity=".18" ${O(1.4)}/><path d="M100 8 L100 134 M52 40 L148 104 M148 40 L52 104" stroke="#fff" stroke-width=".8" opacity=".35"/><g transform="translate(100 70) scale(.68) translate(-100 -70)">${body}</g>`
      : `<g opacity=".8">${[-1, 1].map(d => `<path d="M${100 + d * 70} 140 Q${100 + d * 50} 100 ${100 + d * 26} 96 Q${100 + d * 14} 94 ${100 + d * 12} 104" stroke="${P.light}" stroke-width="9" fill="none" ${O(0)} stroke-linecap="round" opacity=".55"/>`).join('')}</g><circle cx="100" cy="74" r="50" fill="url(#${g}gl)"/><g transform="translate(100 66) scale(.8) translate(-100 -70)">${body}</g>`; }
  const bgLayers = `${background(def, P, r, g, { speed: action, noScene: !!biome })}${kind === 'sigil' ? '' : fs.far}${biome || (kind === 'sigil' ? '' : sceneLayer(def, P, seeded(def.id + 'sl'), g))}${tint}`;
  ART_CACHE[def.id] = `<svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrazione di ${def.name.replace(/"/g, '')}">${defs(g, P)}${B ? `<defs>${RICH_BLUR(g)}</defs><g filter="url(#${g}bl)">${bgLayers}</g>` : bgLayers}${fs.weather}${bd}${xfx}${eb}${deco.back}${B ? `<g filter="url(#${g}gw)" opacity=".6">${main}</g>` : ''}${main}${deco.front}${ef}${parts}${crown}${B ? richLayer(P, seeded(def.id + 'rich'), g, creature) + `<rect width="200" height="140" fill="url(#${g}st)" opacity=".28" style="mix-blend-mode:overlay"/>` : ''}<rect width="200" height="140" fill="url(#${g}vg)"/>${frame}</svg>`;
  return ART_CACHE[def.id].replaceAll('__G__', 'g' + (++ART_N));
}

// ---------- ritratti dei personaggi della storia (originali, stile anime) ----------
function portrait(ch) {
  const P = PAL[ch.color] || PAL.white, id = 'pt' + (++ART_N);
  const hair = ch.hair || P.dark, skin = ch.ghost ? '#d8ccff' : ch.skin || '#f6d2b4', outfit = ch.outfit || P.main, angry = ch.mood === 'angry';
  const st = ch.hairStyle || 'short';
  const back = st === 'long' ? `<path d="M24 44 Q20 12 50 10 Q80 12 76 44 L80 92 Q66 86 62 66 L38 66 Q34 86 20 92Z" fill="${hair}" ${O(1.6)}/>`
    : st === 'hood' ? `<path d="M16 96 Q12 14 50 8 Q88 14 84 96Z" fill="${P.dark}" ${O(1.6)}/><path d="M24 90 Q22 22 50 16 Q78 22 76 90" fill="${P.bg1}"/>` : '';
  const front = st === 'spiky' ? `<path d="M26 44 L18 22 L32 28 L30 8 L42 22 L50 2 L58 20 L70 6 L70 26 L84 20 L76 42 L70 30 L62 36 L56 26 L50 36 L42 26 L36 36 L30 30Z" fill="${hair}" ${O(1.6)}/>`
    : st === 'long' ? `<path d="M27 42 Q26 14 50 12 Q74 14 73 42 L68 30 L60 36 L54 24 L46 34 L38 26 L32 36Z" fill="${hair}" ${O(1.6)}/>`
    : st === 'hood' ? `<path d="M30 30 Q50 18 70 30 L66 24 Q50 16 34 24Z" fill="${hair}" opacity=".9"/>`
    : `<path d="M27 42 Q26 14 50 12 Q74 14 73 42 L70 32 L62 36 L58 26 L50 34 L42 26 L36 36 L30 32Z" fill="${hair}" ${O(1.6)}/>`;
  const acc = ch.acc === 'scar' ? `<path d="M62 36 l7 12" stroke="#b5504a" stroke-width="2"/>`
    : ch.acc === 'glasses' ? `<circle cx="41" cy="46" r="7" fill="#bfe6ff" fill-opacity=".25" ${O(1.6)}/><circle cx="59" cy="46" r="7" fill="#bfe6ff" fill-opacity=".25" ${O(1.6)}/><path d="M48 46h4" ${O(1.6)}/>`
    : ch.acc === 'crown' ? `<path d="M34 20 l4 -12 6 7 6 -10 6 10 6 -7 4 12Z" fill="url(#${id}go)" ${O(1.4)}/><circle cx="50" cy="12" r="2" fill="${P.eye}"/>`
    : ch.acc === 'mask' ? `<path d="M28 40 Q50 34 72 40 L70 50 Q50 46 30 50Z" fill="#1a1a2a" ${O(1.2)}/><circle cx="41" cy="45" r="2.4" fill="${P.eye}"/><circle cx="59" cy="45" r="2.4" fill="${P.eye}"/>`
    : ch.acc === 'band' ? `<path d="M26 30 Q50 24 74 30 L74 36 Q50 30 26 36Z" fill="${P.main}" ${O(1.2)}/><path d="M74 32 l12 -4 -4 8Z" fill="${P.main}" ${O(1)}/>` : '';
  const eyes = ch.acc === 'mask' ? '' : `${eye(41, 46, .95, ch.eyeCol || P.eye === '#ffe94a' ? '#c8501a' : P.eye, { round: !angry, angry })}${eye(59, 46, .95, ch.eyeCol || P.eye === '#ffe94a' ? '#c8501a' : P.eye, { round: !angry, angry })}`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.bg2}"/><stop offset="1" stop-color="${P.bg1}"/></linearGradient>
    <linearGradient id="${id}go" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c0"/><stop offset=".55" stop-color="#ffd34d"/><stop offset=".55" stop-color="#b8860b"/></linearGradient>
    <linearGradient id="${id}sk" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${skin}"/><stop offset=".62" stop-color="${skin}"/><stop offset=".62" stop-color="#d89a7c" stop-opacity=".9"/></linearGradient></defs>
    <rect width="100" height="100" rx="14" fill="url(#${id}bg)"/>${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<path d="M50 50 L${50 + Math.cos(a) * 90} ${50 + Math.sin(a) * 90} L${50 + Math.cos(a + .12) * 90} ${50 + Math.sin(a + .12) * 90}Z" fill="#fff" opacity=".06"/>`; }).join('')}
    ${back}<path d="M10 100 Q12 74 50 70 Q88 74 90 100Z" fill="${outfit}" ${O(1.6)}/><path d="M38 72 L50 88 L62 72" fill="#fff" ${O(1.2)}/><path d="M22 86 Q30 78 36 84" stroke="#fff" stroke-width="1.4" fill="none" opacity=".5"/>
    <path d="M44 58 h12 v14 h-12Z" fill="url(#${id}sk)" ${O(1.2)}/>
    <path d="M28 42 Q28 18 50 18 Q72 18 72 42 Q72 58 50 66 Q28 58 28 42Z" fill="url(#${id}sk)" ${O(1.6)}/>
    ${eyes}<path d="M34 ${angry ? 36 : 37} l12 ${angry ? 3 : -1} M66 ${angry ? 36 : 37} l-12 ${angry ? 3 : -1}" ${O(1.6)}/>
    <path d="M45 ${ch.mood === 'sad' ? 58 : 56} Q50 ${ch.mood === 'sad' ? 55 : angry ? 56 : 60} 55 ${ch.mood === 'sad' ? 58 : 56}" ${O(1.4)} fill="none"/><path d="M36 52 q3 2 6 0 M58 52 q3 2 6 0" stroke="#ff9a9a" stroke-width="1.4" fill="none" opacity="${angry ? 0 : .7}"/>
    ${front}${acc}</svg>`;
}


function cardArt(def) { return cardArtBase(def); }
