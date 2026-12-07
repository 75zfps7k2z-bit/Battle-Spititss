// ===== Set originale "Arena degli Spiriti" — 500 carte: 80 per colore più 20 carte chiave =====
// Nomi, testi e illustrazioni sono originali. Il testo degli effetti è generato dalla logica.
const L = (...pairs) => pairs.map(([core, bp]) => ({ core, bp }));
const E = (trigger, actions, extra = {}) => ({ trigger, actions, ...extra });
const NEX = (lv2 = 2) => [{ core: 0, bp: null }, { core: lv2, bp: null }];
const PREFIX = { r: 'red', p: 'purple', g: 'green', w: 'white', y: 'yellow', b: 'blue' };
const CARDS = {};
// spirito / brave
function S(id, name, rarity, family, cost, levels, effects = [], extra = {}) {
  const color = PREFIX[id[0]];
  CARDS[id] = { id, name, rarity, family, type: extra.brave ? 'brave' : 'spirit', color, cost,
    reduction: { [color]: rarity === 'X' ? 4 : Math.max(1, Math.round(cost * 0.6)) },
    symbols: { [color]: rarity === 'X' ? 2 : 1 }, levels, effects, ...extra };
}
function M(id, name, rarity, cost, effects) {
  const color = PREFIX[id[0]];
  CARDS[id] = { id, name, rarity, type: 'magic', color, cost, reduction: { [color]: Math.max(1, Math.round(cost * 0.6)) }, effects };
}
function N(id, name, rarity, cost, levels, effects, extra = {}) {
  const color = PREFIX[id[0]];
  CARDS[id] = { id, name, rarity, family: 'Luogo', type: 'nexus', color, cost, reduction: { [color]: Math.max(1, Math.round(cost * 0.6)) }, symbols: { [color]: 1 }, levels, effects, ...extra };
}
const destroy = maxBP => ({ do: 'destroy', maxBP }), destroyC = maxCost => ({ do: 'destroy', maxCost });
const shoot = n => ({ do: 'coreShoot', n }), exhaust = n => ({ do: 'exhaust', n }), bounce = maxCost => ({ do: 'bounce', maxCost });
const boostSelf = bp => ({ do: 'boost', target: 'self', bp }), boost = bp => ({ do: 'boost', bp }), weaken = bp => ({ do: 'weaken', bp });
const refresh = { do: 'refresh' }, charge = n => ({ do: 'coreCharge', n }), heal = n => ({ do: 'heal', n }), draw = n => ({ do: 'draw', n }), mill = n => ({ do: 'mill', n });

// ROSSO — Draghi e bestie di fuoco: distruzione in base ai BP
S('r01', 'Draghetto Tizzone', 'C', 'Drago', 1, L([1, 1000], [3, 3000]));
S('r02', 'Salamandra Cinerina', 'C', 'Rettile', 1, L([1, 1000], [2, 2000]), [E('destroyed', [draw(1)])]);
S('r03', 'Viverna Rossofiamma', 'C', 'Drago', 2, L([1, 2000], [3, 4000]), [E('attack', [boostSelf(2000)], { level: 2 })]);
S('r04', 'Lupo di Lava', 'C', 'Bestia', 2, L([1, 3000], [3, 5000]));
S('r05', 'Grifone Lanciafiamme', 'C', 'Bestia alata', 3, L([1, 3000], [3, 5000]), [E('summon', [destroy(2000)])]);
S('r06', 'Drago Picchiatore', 'C', 'Drago', 3, L([1, 2000], [3, 5000]), [E('attack', [destroy(2000)], { level: 2 })]);
S('r07', 'Fenice di Brace', 'R', 'Bestia alata', 4, L([1, 4000], [3, 6000]), [E('destroyed', [draw(2)])]);
S('r08', 'Drago Gemello Ignis', 'R', 'Drago', 4, L([1, 4000], [4, 7000]), [E('attack', [refresh], { level: 2 })]);
S('r09', 'Drago Corazzato Vulkar', 'R', 'Drago', 5, L([1, 5000], [3, 7000], [5, 10000]), [E('attack', [destroy(4000)], { level: 2 })]);
S('r10', 'Cavaliere Drago Pyros', 'R', 'Guerriero', 6, L([1, 6000], [3, 8000]), [E('summon', [destroy(4000)])]);
S('r11', 'Imperatore Drago Solarion', 'X', 'Drago', 7, L([1, 7000], [3, 10000], [5, 13000]), [E('attack', [destroy(6000)]), E('attack', [refresh], { level: 2, soul: true })]);
S('r12', 'Drago Stellare Astrafiamma', 'X', 'Drago', 7, L([1, 8000], [4, 12000]), [E('summon', [destroy(5000)]), E('attack', [destroy(5000)], { level: 2 })]);
M('r13', 'Lingua di Fuoco', 'C', 3, [E('flash', [destroy(3000)])]);
M('r14', 'Tempesta di Braci', 'C', 4, [E('main', [destroy(5000)])]);
M('r15', 'Ruggito del Drago', 'R', 2, [E('flash', [boost(3000)])]);
M('r16', 'Pioggia di Meteore', 'R', 6, [E('main', [destroy(3000), destroy(3000)])]);
S('r19', 'Lama Ardente Brasa', 'R', 'Arma', 4, L([1, 3000], [3, 5000]), [], { brave: { minCost: 4, bp: 3000, effects: [E('attack', [destroy(3000)])] } });
S('r20', 'Artiglio Cremisi', 'C', 'Arma', 2, L([1, 1000], [2, 2000]), [], { brave: { minCost: 2, bp: 2000, effects: [E('attack', [destroy(1000)])] } });

// VIOLA — Spettri, non morti e demoni: rimozione dei core
S('p01', 'Fuoco Fatuo', 'C', 'Spettro', 1, L([1, 1000], [2, 2000]));
S('p02', "Pipistrello d'Ombra", 'C', 'Demone', 2, L([1, 1000], [4, 2000]), [E('attack', [shoot(1)], { level: 2 })]);
S('p03', 'Cavaliere Scheletro', 'C', 'Non morto', 2, L([1, 2000], [3, 3000]), [E('attack', [shoot(1)], { level: 2 })]);
S('p04', 'Gatto Nero Fantasma', 'C', 'Spettro', 2, L([1, 1000], [2, 3000]), [E('destroyed', [draw(1)])]);
S('p05', 'Strega del Crepuscolo', 'C', 'Spettro', 3, L([1, 2000], [3, 4000]), [E('summon', [shoot(1)], { level: 2 })]);
S('p06', 'Bambola Maledetta', 'C', 'Demone', 3, L([1, 3000], [3, 4000]), [E('block', [boostSelf(1000)])]);
S('p07', 'Demone delle Catene', 'R', 'Demone', 4, L([1, 3000], [3, 5000]), [E('summon', [shoot(1)]), E('attack', [shoot(1)], { level: 2 })]);
S('p08', 'Mietitore Silente', 'R', 'Non morto', 4, L([1, 4000], [4, 6000]), [E('destroyed', [shoot(2)])]);
S('p09', 'Samurai Spettrale Kagero', 'R', 'Spettro', 5, L([1, 4000], [3, 6000]), [E('attack', [shoot(1)]), E('attack', [shoot(1)], { soul: true })]);
S('p10', 'Regina dei Lamenti', 'R', 'Spettro', 6, L([1, 5000], [3, 8000]), [E('summon', [shoot(2)])]);
S('p11', 'Sovrano delle Tombe Morvath', 'X', 'Non morto', 7, L([1, 6000], [4, 10000]), [E('summon', [shoot(2)]), E('attack', [shoot(2)], { level: 2 })]);
S('p12', 'Drago Scheletrico Necrath', 'X', 'Non morto', 7, L([1, 7000], [3, 10000]), [E('attack', [shoot(2)]), E('destroyed', [shoot(3)])]);
M('p13', 'Maledizione Notturna', 'C', 2, [E('flash', [shoot(1)])]);
M('p14', "Furto d'Anima", 'C', 5, [E('main', [shoot(2)])]);
M('p15', 'Patto Oscuro', 'R', 3, [E('main', [draw(2)]), E('flash', [shoot(1)])]);
M('p16', 'Notte Eterna', 'R', 6, [E('main', [shoot(2), shoot(2)])]);
S('p19', 'Falce delle Anime', 'R', 'Arma', 4, L([1, 3000], [3, 4000]), [], { brave: { minCost: 3, bp: 3000, effects: [E('attack', [shoot(1)])] } });
S('p20', 'Mantello Spettrale', 'C', 'Armatura', 2, L([1, 1000]), [], { brave: { minCost: 1, bp: 2000, effects: [E('block', [boostSelf(2000)])] } });

// VERDE — Bestie, insetti e piante: core extra, spiriti avversari esauriti
S('g01', 'Cucciolo di Lince', 'C', 'Bestia', 1, L([1, 1000]), [E('destroyed', [charge(1)])]);
S('g02', 'Coccinella Guerriera', 'C', 'Insetto', 1, L([1, 1000], [3, 3000]));
S('g03', 'Mantide Smeraldo', 'C', 'Insetto', 2, L([1, 2000], [3, 4000]), [E('attack', [exhaust(1)], { level: 2 })]);
S('g04', 'Cinghiale di Muschio', 'C', 'Bestia', 2, L([1, 3000], [3, 4000]));
S('g05', 'Cervo delle Fronde', 'C', 'Bestia', 3, L([1, 3000], [3, 5000]), [E('attack', [exhaust(1)])]);
S('g06', 'Formica Tagliafoglie', 'C', 'Insetto', 3, L([1, 2000], [3, 4000]), [E('summon', [charge(1)]), E('attack', [charge(1)], { level: 2 })]);
S('g07', 'Orso dei Pini', 'R', 'Bestia', 4, L([1, 4000], [3, 7000]), [E('block', [boostSelf(2000)], { level: 2 })]);
S('g08', 'Vespa Regina Vespira', 'R', 'Insetto', 4, L([1, 3000], [3, 5000]), [E('attack', [exhaust(1)]), E('attack', [exhaust(1)], { level: 2 })]);
S('g09', 'Scarabeo Corazzato Ironhorn', 'R', 'Insetto', 5, L([1, 5000], [4, 8000]), [E('summon', [charge(1)]), E('attack', [exhaust(1)], { level: 2 })]);
S('g10', 'Albero Guardiano Silvano', 'R', 'Pianta', 6, L([1, 6000], [3, 9000]), [E('summon', [charge(2)])]);
S('g11', 'Re Leone Gaiaros', 'X', 'Bestia', 7, L([1, 7000], [3, 10000]), [E('attack', [exhaust(1)]), E('attack', [refresh], { soul: true })]);
S('g12', 'Drago Germoglio Verdaron', 'X', 'Pianta', 7, L([1, 6000], [4, 11000]), [E('summon', [charge(3)]), E('attack', [exhaust(1)], { level: 2 })]);
M('g13', 'Vento di Foglie', 'C', 2, [E('main', [charge(2)]), E('flash', [exhaust(1)])]);
M('g14', 'Radici Avvolgenti', 'C', 3, [E('flash', [exhaust(2)])]);
M('g15', 'Pioggia Fertile', 'R', 4, [E('main', [charge(3)])]);
M('g16', 'Ruggito della Giungla', 'R', 3, [E('flash', [boost(3000)])]);
S('g19', 'Corno della Bestia', 'R', 'Arma', 3, L([1, 2000], [3, 3000]), [], { brave: { minCost: 3, bp: 3000, effects: [E('attack', [exhaust(1)])] } });
S('g20', 'Zanne di Liana', 'C', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 2, bp: 1000, effects: [E('attack', [charge(1)])] } });

// BIANCO — Macchine, golem e ghiaccio: difesa e ritorno in mano
S('w01', 'Droide Sentinella', 'C', 'Macchina', 1, L([1, 1000], [2, 3000]));
S('w02', 'Pinguino Corazzato', 'C', 'Bestia', 1, L([1, 2000]), [E('block', [boostSelf(1000)])]);
S('w03', 'Golem di Neve', 'C', 'Golem', 2, L([1, 3000], [3, 4000]));
S('w04', 'Drone Riparatore', 'C', 'Macchina', 2, L([1, 1000], [3, 3000]), [E('block', [refresh], { level: 2 })]);
S('w05', 'Mecha Lanciere', 'C', 'Macchina', 3, L([1, 3000], [3, 5000]), [E('summon', [bounce(3)])]);
S('w06', 'Soldato di Cristallo', 'C', 'Golem', 3, L([1, 4000], [3, 5000]));
S('w07', 'Robo Scudo Aegis', 'R', 'Macchina', 4, L([1, 4000], [3, 6000]), [E('block', [boostSelf(3000)])]);
S('w08', "Lupo d'Acciaio Fenrix", 'R', 'Macchina', 4, L([1, 4000], [4, 7000]), [E('attack', [bounce(2)], { level: 2 })]);
S('w09', 'Fortezza Mobile Glacis', 'R', 'Macchina', 5, L([1, 5000], [3, 8000]), [E('block', [refresh], { level: 2 })]);
S('w10', 'Valchiria Meccanica', 'R', 'Macchina', 6, L([1, 6000], [3, 9000]), [E('summon', [bounce(4)])]);
S('w11', "Titano d'Argento Valkor", 'X', 'Golem', 7, L([1, 7000], [4, 11000]), [E('summon', [bounce(5)]), E('block', [refresh], { soul: true })]);
S('w12', 'Drago Glaciale Frostheim', 'X', 'Drago', 7, L([1, 7000], [3, 10000]), [E('attack', [bounce(4)]), E('block', [refresh], { level: 2 })]);
M('w13', 'Barriera Bianca', 'C', 2, [E('flash', [boost(4000)])]);
M('w14', 'Bufera', 'C', 2, [E('main', [bounce(4)])]);
M('w15', 'Muro di Ghiaccio', 'R', 2, [E('flash', [exhaust(1)])]);
M('w16', 'Valanga', 'R', 5, [E('main', [bounce(5), bounce(3)])]);
S('w19', 'Armatura Polare', 'R', 'Armatura', 3, L([1, 2000]), [], { brave: { minCost: 3, bp: 4000, effects: [E('block', [refresh])] } });
S('w20', 'Cannone Criogenico', 'C', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 2, bp: 2000, effects: [E('attack', [bounce(2)])] } });

// GIALLO — Angeli, fate e uccelli sacri: pesca, potenziamenti, vite
S('y01', 'Fatina dei Petali', 'C', 'Fata', 1, L([1, 1000], [2, 3000]));
S('y02', 'Colomba Lucente', 'C', 'Uccello sacro', 1, L([1, 1000], [2, 2000]), [E('destroyed', [draw(1)])]);
S('y03', 'Angelo Messaggero', 'C', 'Angelo', 2, L([1, 2000], [3, 3000]), [E('summon', [draw(1)])]);
S('y04', 'Folletto Dorato', 'C', 'Fata', 2, L([1, 2000], [3, 4000]), [E('attack', [draw(1)], { level: 2 })]);
S('y05', 'Paladina della Luce', 'C', 'Angelo', 3, L([1, 3000], [3, 5000]), [E('block', [boostSelf(3000)])]);
S('y06', 'Sacerdotessa del Sole', 'C', 'Angelo', 3, L([1, 2000], [3, 4000]), [E('summon', [draw(1)]), E('attack', [boostSelf(2000)], { level: 2 })]);
S('y07', 'Unicorno Celeste', 'R', 'Bestia sacra', 4, L([1, 4000], [3, 6000]), [E('attack', [draw(1)])]);
S('y08', 'Fata Regina Aurelia', 'R', 'Fata', 4, L([1, 3000], [3, 5000]), [E('summon', [draw(2)])]);
S('y09', 'Arcangela Seraphine', 'R', 'Angelo', 5, L([1, 4000], [3, 7000]), [E('summon', [heal(1)])]);
S('y10', 'Grifone Sacro', 'R', 'Bestia sacra', 5, L([1, 6000], [3, 9000]), [E('attack', [boostSelf(3000)]), E('block', [boostSelf(3000)], { level: 2 })]);
S('y11', "Dea dell'Aurora Lumeria", 'X', 'Angelo', 7, L([1, 6000], [3, 10000]), [E('summon', [draw(2)]), E('attack', [boostSelf(3000)], { level: 2 }), E('attack', [heal(1)], { soul: true })]);
S('y12', 'Fenice Dorata Solenne', 'X', 'Uccello sacro', 7, L([1, 7000], [4, 11000]), [E('attack', [draw(1)]), E('destroyed', [heal(1)])]);
M('y13', 'Scudo di Luce', 'C', 2, [E('main', [draw(2)]), E('flash', [boost(3000)])]);
M('y14', 'Benedizione', 'C', 1, [E('flash', [boost(3000)])]);
M('y15', 'Preghiera', 'R', 3, [E('main', [heal(1), draw(1)])]);
M('y16', 'Giudizio Celeste', 'R', 5, [E('main', [destroyC(4)])]);
S('y19', 'Ali Celesti', 'R', 'Ali', 2, L([1, 1000]), [], { brave: { minCost: 1, bp: 2000, effects: [E('attack', [draw(1)])] } });
S('y20', 'Aureola del Campione', 'C', 'Armatura', 3, L([1, 2000]), [], { brave: { minCost: 2, bp: 3000, effects: [E('block', [boostSelf(2000)])] } });

// BLU — Creature degli abissi, giganti e pirati: distruzione del mazzo, indebolimento
S('b01', 'Granchio Corazzato', 'C', 'Abissale', 1, L([1, 2000], [3, 3000]), [E('attack', [mill(1)])]);
S('b02', 'Pesce Lanterna', 'C', 'Abissale', 1, L([1, 1000], [2, 2000]), [E('destroyed', [weaken(2000)])]);
S('b03', 'Corsaro Squalo', 'C', 'Pirata', 2, L([1, 2000], [3, 4000]), [E('summon', [mill(2)])]);
S('b04', 'Mozzo Tritone', 'C', 'Pirata', 2, L([1, 3000], [3, 4000]), [E('attack', [mill(2)], { level: 2 })]);
S('b05', 'Gigante delle Maree', 'C', 'Gigante', 3, L([1, 4000], [2, 6000]), [E('attack', [mill(2)])]);
S('b06', 'Medusa Ipnotica', 'C', 'Abissale', 3, L([1, 3000], [3, 4000]), [E('summon', [weaken(3000)])]);
S('b07', 'Capitano Ancora Grigia', 'R', 'Pirata', 4, L([1, 4000], [3, 6000]), [E('summon', [mill(2), weaken(2000)])]);
S('b08', 'Serpente Marino Lymn', 'R', 'Abissale', 4, L([1, 4000], [4, 7000]), [E('attack', [weaken(2000)])]);
S('b09', 'Kraken Abissale', 'R', 'Abissale', 5, L([1, 5000], [3, 8000]), [E('attack', [mill(3)]), E('attack', [weaken(3000)], { level: 2 })]);
S('b10', 'Gigante di Corallo', 'R', 'Gigante', 6, L([1, 7000], [3, 9000]), [E('summon', [mill(4)])]);
S('b11', 'Signore degli Abissi Thalassor', 'X', 'Gigante', 7, L([1, 7000], [4, 11000]), [E('attack', [mill(4)]), E('attack', [weaken(5000)], { soul: true })]);
S('b12', 'Leviatano Tempestoso', 'X', 'Abissale', 7, L([1, 7000], [3, 10000]), [E('summon', [weaken(4000)]), E('attack', [mill(5)], { level: 2 })]);
M('b13', 'Onda Anomala', 'C', 3, [E('flash', [weaken(3000)])]);
M('b14', 'Mareggiata', 'C', 2, [E('main', [mill(3), draw(1)])]);
M('b15', 'Vortice degli Abissi', 'R', 3, [E('main', [mill(2), draw(2)])]);
M('b16', 'Bonaccia', 'R', 1, [E('flash', [exhaust(1)])]);
S('b19', 'Tridente dei Mari', 'R', 'Arma', 4, L([1, 3000], [3, 5000]), [], { brave: { minCost: 3, bp: 3000, effects: [E('attack', [weaken(2000)])] } });
S('b20', 'Ancora Spezzata', 'C', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 1, bp: 2000, effects: [E('attack', [mill(1)])] } });

// ===== Espansione: 180 carte (30 per colore) =====
// ROSSO
S('r21', 'Cucciolo di Drago Favilla', 'C', 'Drago', 1, L([1, 1000], [2, 2000]), [E('attack', [boostSelf(1000)], { level: 2 })]);
S('r22', 'Geco Ardente', 'C', 'Rettile', 1, L([1, 2000]));
S('r23', 'Iena di Cenere', 'C', 'Bestia', 2, L([1, 2000], [3, 4000]), [E('destroyed', [draw(1)])]);
S('r24', 'Drago Scaglia Rossa', 'C', 'Drago', 2, L([1, 2000], [3, 4000]), [E('summon', [destroy(1000)])]);
S('r25', 'Rinoceronte Magmatico', 'C', 'Bestia', 3, L([1, 4000], [3, 5000]));
S('r26', 'Viverna da Guardia', 'C', 'Drago', 3, L([1, 3000], [3, 5000]), [E('block', [boostSelf(2000)])]);
S('r27', 'Aquila Solare', 'C', 'Bestia alata', 3, L([1, 2000], [3, 4000]), [E('attack', [destroy(2000)], { level: 2 })]);
S('r28', 'Guerriero delle Braci', 'C', 'Guerriero', 4, L([1, 4000], [3, 6000]), [E('attack', [boostSelf(2000)])]);
S('r29', 'Drago Cometa Rubra', 'R', 'Drago', 4, L([1, 4000], [3, 6000]), [E('summon', [destroy(3000)])]);
S('r30', 'Grifone Reale Ardor', 'R', 'Bestia alata', 5, L([1, 5000], [3, 7000]), [E('attack', [destroy(3000)])]);
S('r31', 'Drago Bicorno Tauros', 'R', 'Drago', 5, L([1, 5000], [4, 8000]), [E('attack', [refresh], { level: 2 })]);
S('r32', 'Cavaliere della Fornace', 'R', 'Guerriero', 5, L([1, 4000], [3, 7000]), [E('summon', [destroy(2000)]), E('attack', [destroy(3000)], { level: 2 })]);
S('r33', 'Drago Lanciere Pyrex', 'R', 'Drago', 6, L([1, 6000], [3, 9000]), [E('attack', [destroy(5000)])]);
S('r34', 'Salamandra Regina', 'R', 'Rettile', 3, L([1, 3000], [3, 5000]), [E('summon', [destroy(1000)]), E('destroyed', [draw(1)])]);
S('r35', 'Fenice Crepitante', 'R', 'Bestia alata', 4, L([1, 4000], [3, 6000]), [E('destroyed', [destroy(3000)])]);
S('r36', 'Drago Imperiale Fiammaregia', 'X', 'Drago', 7, L([1, 8000], [3, 11000], [5, 14000]), [E('summon', [destroy(4000)]), E('attack', [destroy(4000)], { level: 2 })]);
S('r37', 'Fenice Eterna Ignifera', 'X', 'Bestia alata', 6, L([1, 6000], [3, 9000]), [E('attack', [destroy(4000)]), E('destroyed', [draw(2)])]);
S('r38', 'Drago Supremo Vulkanor', 'X', 'Drago', 8, L([1, 9000], [4, 13000]), [E('attack', [destroy(7000)]), E('attack', [refresh], { soul: true })]);
S('r39', 'Spada Solare Helion', 'R', 'Arma', 4, L([1, 3000], [3, 5000]), [], { brave: { minCost: 4, bp: 4000, effects: [E('attack', [destroy(4000)])] } });
S('r40', 'Armatura del Drago', 'R', 'Armatura', 3, L([1, 2000]), [], { brave: { minCost: 3, bp: 3000, effects: [E('attack', [boostSelf(2000)])] } });
S('r41', 'Artiglio di Lava', 'C', 'Arma', 2, L([1, 1000], [2, 2000]), [], { brave: { minCost: 2, bp: 2000, effects: [E('attack', [destroy(1000)])] } });
S('r42', 'Lama Scintillante', 'C', 'Arma', 3, L([1, 2000]), [], { brave: { minCost: 2, bp: 2000, effects: [E('attack', [boostSelf(1000)])] } });
M('r43', 'Esplosione Stellare', 'R', 5, [E('main', [destroy(5000)])]);
M('r44', 'Furia del Drago', 'R', 3, [E('flash', [boost(4000)])]);
M('r45', 'Scintilla', 'C', 1, [E('flash', [destroy(1000)])]);
M('r46', 'Fiamme Gemelle', 'C', 4, [E('main', [destroy(2000), destroy(2000)])]);
M('r47', 'Colpo di Coda', 'C', 2, [E('flash', [destroy(2000)])]);
M('r48', 'Respiro Ardente', 'C', 3, [E('main', [destroy(3000)]), E('flash', [boost(2000)])]);

// VIOLA
S('p21', 'Ombra Strisciante', 'C', 'Spettro', 1, L([1, 1000], [3, 2000]), [E('destroyed', [shoot(1)])]);
S('p22', 'Corvo Sepolcrale', 'C', 'Demone', 1, L([1, 1000]));
S('p23', 'Zombie Errante', 'C', 'Non morto', 2, L([1, 2000], [3, 3000]));
S('p24', 'Spettro della Nebbia', 'C', 'Spettro', 2, L([1, 1000], [3, 3000]), [E('block', [shoot(1)])]);
S('p25', 'Diavoletto Ghignante', 'C', 'Demone', 3, L([1, 2000], [3, 4000]), [E('attack', [shoot(1)])]);
S('p26', 'Scheletro Arciere', 'C', 'Non morto', 3, L([1, 3000], [3, 4000]), [E('summon', [shoot(1)], { level: 2 })]);
S('p27', 'Lanterna Infestata', 'C', 'Spettro', 2, L([1, 1000], [2, 2000]), [E('destroyed', [draw(1)])]);
S('p28', 'Cavaliere Senza Testa', 'C', 'Non morto', 4, L([1, 4000], [3, 6000]), [E('attack', [shoot(1)], { level: 2 })]);
S('p29', 'Vampira Notturna', 'R', 'Demone', 4, L([1, 3000], [3, 5000]), [E('attack', [shoot(1)])]);
S('p30', 'Negromante Vesper', 'R', 'Non morto', 5, L([1, 4000], [3, 6000]), [E('summon', [shoot(1), draw(1)])]);
S('p31', 'Spettro Urlante', 'R', 'Spettro', 4, L([1, 3000], [4, 6000]), [E('summon', [shoot(1)]), E('block', [shoot(1)])]);
S('p32', 'Demone Cornuto Gorrak', 'R', 'Demone', 5, L([1, 5000], [3, 7000]), [E('attack', [shoot(2)], { level: 2 })]);
S('p33', 'Ragno delle Tombe', 'R', 'Insetto', 3, L([1, 2000], [3, 4000]), [E('attack', [shoot(1)])]);
S('p34', 'Ninja Ombra Kurogane', 'R', 'Spettro', 5, L([1, 4000], [3, 6000]), [E('attack', [shoot(1)]), E('attack', [refresh], { level: 2 })]);
S('p35', "Gufo dell'Oblio", 'R', 'Demone', 3, L([1, 2000], [3, 4000]), [E('summon', [draw(1)])]);
S('p36', 'Re Lich Mortevalle', 'X', 'Non morto', 7, L([1, 7000], [4, 11000]), [E('summon', [shoot(3)]), E('attack', [shoot(2)], { soul: true })]);
S('p37', "Dragone d'Ombra Umbrax", 'X', 'Demone', 7, L([1, 7000], [3, 10000]), [E('attack', [shoot(2)]), E('destroyed', [shoot(2)])]);
S('p38', 'Imperatrice Spettrale Noctis', 'X', 'Spettro', 6, L([1, 6000], [3, 9000]), [E('summon', [shoot(2)]), E('attack', [shoot(1)], { level: 2 })]);
S('p39', 'Falce del Crepuscolo', 'R', 'Arma', 4, L([1, 3000], [3, 4000]), [], { brave: { minCost: 3, bp: 3000, effects: [E('attack', [shoot(1)])] } });
S('p40', 'Mantello della Notte', 'R', 'Armatura', 3, L([1, 2000]), [], { brave: { minCost: 2, bp: 3000, effects: [E('block', [shoot(1)])] } });
S('p41', 'Artiglio Maledetto', 'C', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 3, bp: 1000, effects: [E('attack', [shoot(1)])] } });
S('p42', 'Catene Spettrali', 'C', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 1, bp: 2000, effects: [E('block', [boostSelf(1000)])] } });
M('p43', 'Eclissi', 'R', 5, [E('main', [shoot(3)])]);
M('p44', 'Sussurro Mortale', 'R', 3, [E('flash', [shoot(2)])]);
M('p45', 'Brivido', 'C', 2, [E('flash', [weaken(2000)])]);
M('p46', 'Rituale Oscuro', 'C', 3, [E('main', [shoot(1), draw(1)])]);
M('p47', 'Anime Perdute', 'C', 4, [E('main', [shoot(1), shoot(1)])]);
M('p48', 'Nebbia Velenosa', 'C', 2, [E('main', [draw(1)]), E('flash', [shoot(1)])]);

// VERDE
S('g21', 'Bruco Smeraldo', 'C', 'Insetto', 1, L([1, 1000], [3, 3000]));
S('g22', 'Coniglio Muschiato', 'C', 'Bestia', 1, L([1, 1000], [2, 2000]), [E('destroyed', [charge(1)])]);
S('g23', 'Lupo dei Boschi', 'C', 'Bestia', 2, L([1, 2000], [3, 4000]), [E('attack', [exhaust(1)], { level: 2 })]);
S('g24', 'Cavalletta Lama', 'C', 'Insetto', 2, L([1, 2000], [2, 3000]), [E('attack', [charge(1)], { level: 2 })]);
S('g25', 'Tartaruga di Muschio', 'C', 'Bestia', 3, L([1, 4000], [3, 6000]), [E('block', [boostSelf(1000)])]);
S('g26', 'Scarabeo Rinoceronte', 'C', 'Insetto', 3, L([1, 2000], [3, 5000]), [E('summon', [charge(1)])]);
S('g27', 'Fiore Carnivoro', 'C', 'Pianta', 2, L([1, 2000], [3, 3000]), [E('block', [exhaust(1)])]);
S('g28', 'Alce Ramificato', 'C', 'Bestia', 4, L([1, 4000], [3, 6000]), [E('attack', [exhaust(1)])]);
S('g29', 'Gorilla di Giada', 'R', 'Bestia', 5, L([1, 5000], [3, 8000]), [E('summon', [charge(1)]), E('attack', [exhaust(1)])]);
S('g30', 'Ragno Tessitore', 'R', 'Insetto', 4, L([1, 3000], [3, 5000]), [E('summon', [exhaust(2)])]);
S('g31', 'Treant Antico', 'R', 'Pianta', 5, L([1, 5000], [4, 8000]), [E('summon', [charge(2)])]);
S('g32', 'Pantera Smeraldo', 'R', 'Bestia', 4, L([1, 4000], [3, 6000]), [E('attack', [refresh], { level: 2 })]);
S('g33', 'Calabrone Corazzato', 'R', 'Insetto', 3, L([1, 2000], [3, 5000]), [E('attack', [exhaust(1)])]);
S('g34', 'Rinoceronte delle Felci', 'R', 'Bestia', 6, L([1, 6000], [3, 9000]), [E('attack', [exhaust(2)])]);
S('g35', 'Driade della Quercia', 'R', 'Fata', 3, L([1, 1000], [3, 4000]), [E('summon', [charge(1)])]);
S('g36', 'Re Cervo Sylvaros', 'X', 'Bestia', 7, L([1, 7000], [3, 10000]), [E('summon', [charge(1)]), E('attack', [exhaust(1)]), E('attack', [refresh], { level: 2 })]);
S('g37', 'Imperatrice Mantide Viridia', 'X', 'Insetto', 7, L([1, 7000], [4, 11000]), [E('attack', [exhaust(2), charge(2)])]);
S('g38', 'Albero Primo Arborea', 'X', 'Pianta', 8, L([1, 8000], [4, 12000]), [E('summon', [charge(3)]), E('attack', [exhaust(2)], { level: 2 })]);
S('g39', 'Zanne del Lupo Alfa', 'R', 'Arma', 3, L([1, 2000], [3, 3000]), [], { brave: { minCost: 3, bp: 3000, effects: [E('attack', [exhaust(1)])] } });
S('g40', 'Armatura di Corteccia', 'R', 'Armatura', 3, L([1, 2000]), [], { brave: { minCost: 2, bp: 3000, effects: [E('block', [boostSelf(2000)])] } });
S('g41', 'Corno di Cervo', 'C', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 3, bp: 1000, effects: [E('attack', [exhaust(1)])] } });
S('g42', 'Artiglio Selvatico', 'C', 'Arma', 2, L([1, 1000], [2, 2000]), [], { brave: { minCost: 2, bp: 1000, effects: [E('attack', [charge(1)])] } });
M('g43', 'Germogliare', 'R', 4, [E('main', [charge(3)])]);
M('g44', 'Rovi Spinosi', 'R', 3, [E('flash', [boost(4000)])]);
M('g45', 'Linfa Vitale', 'C', 2, [E('main', [charge(1), draw(1)])]);
M('g46', 'Morso della Bestia', 'C', 2, [E('flash', [boost(2000)])]);
M('g47', 'Liane Intrecciate', 'C', 2, [E('flash', [exhaust(1)])]);
M('g48', 'Raccolto', 'C', 4, [E('main', [charge(2), draw(1)])]);

// BIANCO
S('w21', 'Robottino Bullone', 'C', 'Macchina', 1, L([1, 1000], [3, 3000]));
S('w22', "Foca d'Argento", 'C', 'Bestia', 1, L([1, 2000]), [E('block', [boostSelf(1000)])]);
S('w23', 'Sentinella di Ghiaccio', 'C', 'Golem', 2, L([1, 3000], [3, 4000]));
S('w24', 'Drone Esploratore', 'C', 'Macchina', 2, L([1, 1000], [3, 3000]), [E('summon', [bounce(1)])]);
S('w25', 'Cavaliere Glaciale', 'C', 'Guerriero', 3, L([1, 3000], [3, 5000]), [E('block', [refresh], { level: 2 })]);
S('w26', 'Gru Meccanica', 'C', 'Macchina', 3, L([1, 3000], [3, 5000]), [E('summon', [bounce(2)])]);
S('w27', 'Orso Polare Corazzato', 'C', 'Bestia', 3, L([1, 4000], [3, 5000]), [E('block', [boostSelf(1000)])]);
S('w28', 'Mecha Scudiero', 'C', 'Macchina', 4, L([1, 4000], [3, 6000]), [E('block', [boostSelf(2000)])]);
S('w29', 'Robo Samurai Tetsuo', 'R', 'Macchina', 5, L([1, 5000], [3, 7000]), [E('attack', [bounce(3)])]);
S('w30', 'Golem di Cristallo', 'R', 'Golem', 4, L([1, 5000], [3, 7000]), [E('block', [refresh], { level: 2 })]);
S('w31', 'Lupo Cibernetico', 'R', 'Macchina', 4, L([1, 4000], [3, 6000]), [E('attack', [bounce(3)], { level: 2 })]);
S('w32', "Valchiria d'Acciaio", 'R', 'Macchina', 5, L([1, 5000], [3, 7000]), [E('summon', [bounce(3)])]);
S('w33', 'Carro Armato Polare', 'R', 'Macchina', 6, L([1, 6000], [3, 9000]), [E('attack', [bounce(4)])]);
S('w34', 'Fortezza Volante', 'R', 'Macchina', 6, L([1, 6000], [4, 9000]), [E('block', [refresh]), E('block', [boostSelf(2000)], { level: 2 })]);
S('w35', 'Tricheco Guardiano', 'R', 'Bestia', 3, L([1, 4000], [3, 5000]), [E('block', [boostSelf(2000)])]);
S('w36', 'Gigante Meccanico Colossus', 'X', 'Macchina', 7, L([1, 8000], [4, 12000]), [E('summon', [bounce(4)]), E('attack', [bounce(4)], { level: 2 })]);
S('w37', 'Drago Cristallino Prisma', 'X', 'Drago', 7, L([1, 7000], [3, 10000]), [E('block', [refresh]), E('attack', [bounce(5)], { level: 2 })]);
S('w38', 'Imperatore di Ghiaccio Hiemvald', 'X', 'Guerriero', 6, L([1, 8000], [3, 11000]), [E('summon', [bounce(5)]), E('block', [refresh], { soul: true })]);
S('w39', 'Scudo del Bastione', 'R', 'Armatura', 3, L([1, 2000]), [], { brave: { minCost: 3, bp: 4000, effects: [E('block', [boostSelf(2000)])] } });
S('w40', 'Cannone Orbitale', 'R', 'Arma', 3, L([1, 3000], [3, 4000]), [], { brave: { minCost: 4, bp: 3000, effects: [E('attack', [bounce(3)])] } });
S('w41', 'Armatura di Brina', 'C', 'Armatura', 2, L([1, 1000]), [], { brave: { minCost: 3, bp: 2000, effects: [E('block', [refresh])] } });
S('w42', 'Lama di Cristallo', 'C', 'Arma', 2, L([1, 2000]), [], { brave: { minCost: 2, bp: 2000, effects: [E('attack', [bounce(1)])] } });
M('w43', 'Tempesta Polare', 'R', 4, [E('main', [bounce(4), exhaust(1)])]);
M('w44', 'Campo di Forza', 'R', 2, [E('flash', [boost(5000)])]);
M('w45', 'Gelo Improvviso', 'C', 1, [E('main', [draw(1)]), E('flash', [exhaust(1)])]);
M('w46', 'Riparazione', 'C', 2, [E('main', [draw(1)]), E('flash', [boost(2000)])]);
M('w47', 'Ritirata', 'C', 2, [E('main', [bounce(2)])]);
M('w48', 'Barriera di Ghiaccio', 'C', 1, [E('flash', [boost(3000)])]);

// GIALLO
S('y21', 'Pulcino Dorato', 'C', 'Uccello sacro', 1, L([1, 1000], [2, 2000]), [E('destroyed', [draw(1)])]);
S('y22', 'Fata Lucciola', 'C', 'Fata', 1, L([1, 1000], [2, 2000]));
S('y23', 'Cherubino', 'C', 'Angelo', 2, L([1, 1000], [3, 3000]), [E('destroyed', [draw(1)])]);
S('y24', 'Paladino Novizio', 'C', 'Guerriero', 2, L([1, 2000], [3, 4000]), [E('block', [boostSelf(2000)])]);
S('y25', 'Cervo Dorato', 'C', 'Bestia sacra', 3, L([1, 3000], [3, 5000]), [E('attack', [draw(1)], { level: 2 })]);
S('y26', 'Monaca della Luce', 'C', 'Angelo', 3, L([1, 2000], [3, 4000]), [E('summon', [draw(1)])]);
S('y27', 'Leone Alato Aurum', 'C', 'Bestia sacra', 3, L([1, 3000], [3, 5000]), [E('attack', [boostSelf(2000)])]);
S('y28', 'Cavaliere del Grifone', 'C', 'Guerriero', 4, L([1, 4000], [3, 6000]), [E('attack', [boostSelf(2000)])]);
S('y29', 'Angelo Custode', 'R', 'Angelo', 4, L([1, 3000], [3, 6000]), [E('summon', [draw(1)]), E('block', [boostSelf(3000)])]);
S('y30', 'Pegaso Celeste', 'R', 'Bestia sacra', 4, L([1, 4000], [3, 6000]), [E('attack', [draw(1)])]);
S('y31', 'Fata della Fortuna', 'R', 'Fata', 3, L([1, 2000], [3, 4000]), [E('summon', [draw(2)])]);
S('y32', 'Valchiria Solare', 'R', 'Angelo', 5, L([1, 5000], [3, 8000]), [E('attack', [boostSelf(3000)]), E('block', [boostSelf(3000)], { level: 2 })]);
S('y33', 'Aquila Imperiale', 'R', 'Uccello sacro', 5, L([1, 5000], [3, 7000]), [E('attack', [draw(1)])]);
S('y34', 'Sommo Sacerdote', 'R', 'Angelo', 6, L([1, 5000], [3, 8000]), [E('summon', [heal(1), draw(1)])]);
S('y35', 'Gufo della Saggezza', 'R', 'Uccello sacro', 2, L([1, 2000], [3, 3000]), [E('summon', [draw(1)])]);
S('y36', 'Serafino Supremo Elyon', 'X', 'Angelo', 7, L([1, 7000], [3, 10000]), [E('summon', [heal(1)]), E('attack', [boostSelf(3000)]), E('attack', [draw(2)], { soul: true })]);
S('y37', 'Drago Celeste Aurion', 'X', 'Drago', 7, L([1, 8000], [3, 11000]), [E('attack', [draw(1)]), E('attack', [destroyC(4)], { level: 2 })]);
S('y38', 'Regina delle Fate Primula', 'X', 'Fata', 6, L([1, 5000], [3, 9000]), [E('summon', [draw(3)]), E('block', [boostSelf(3000)], { level: 2 })]);
S('y39', 'Spada della Luce', 'R', 'Arma', 3, L([1, 2000], [3, 3000]), [], { brave: { minCost: 3, bp: 3000, effects: [E('attack', [draw(1)])] } });
S('y40', 'Ali del Serafino', 'R', 'Ali', 3, L([1, 2000]), [], { brave: { minCost: 2, bp: 3000, effects: [E('attack', [boostSelf(2000)])] } });
S('y41', 'Aureola Brillante', 'C', 'Armatura', 2, L([1, 1000]), [], { brave: { minCost: 1, bp: 2000, effects: [E('block', [boostSelf(1000)])] } });
S('y42', 'Scudo Dorato', 'C', 'Armatura', 2, L([1, 1000]), [], { brave: { minCost: 2, bp: 3000, effects: [] } });
M('y43', 'Miracolo', 'R', 4, [E('main', [heal(2), draw(1)])]);
M('y44', 'Luce Divina', 'R', 3, [E('flash', [boost(5000)])]);
M('y45', 'Raggio di Sole', 'C', 1, [E('main', [draw(1)])]);
M('y46', 'Cantico', 'C', 2, [E('main', [draw(2)])]);
M('y47', 'Scudo Sacro', 'C', 2, [E('flash', [boost(3000)])]);
M('y48', 'Sentenza', 'C', 4, [E('main', [destroyC(3)])]);

// BLU
S('b21', 'Pesciolino Pinnablu', 'C', 'Abissale', 1, L([1, 1000], [2, 2000]), [E('attack', [mill(1)])]);
S('b22', 'Polpo Inchiostro', 'C', 'Abissale', 1, L([1, 1000], [3, 2000]), [E('destroyed', [weaken(1000)])]);
S('b23', 'Marinaio Ribelle', 'C', 'Pirata', 2, L([1, 2000], [3, 4000]), [E('attack', [mill(1)])]);
S('b24', 'Anguilla Elettrica', 'C', 'Abissale', 2, L([1, 2000], [3, 3000]), [E('attack', [weaken(1000)])]);
S('b25', 'Gigante di Scoglio', 'C', 'Gigante', 3, L([1, 4000], [3, 5000]));
S('b26', 'Calamaro Gigante', 'C', 'Abissale', 3, L([1, 3000], [3, 5000]), [E('summon', [mill(2)])]);
S('b27', 'Nostromo Barbagrigia', 'C', 'Pirata', 3, L([1, 3000], [3, 4000]), [E('summon', [mill(2)])]);
S('b28', 'Razza Fluttuante', 'C', 'Abissale', 4, L([1, 4000], [3, 6000]), [E('attack', [weaken(2000)])]);
S('b29', 'Squalo Martello', 'R', 'Abissale', 4, L([1, 4000], [3, 6000]), [E('attack', [mill(2)]), E('attack', [weaken(2000)], { level: 2 })]);
S('b30', 'Ammiraglia Corsara Maren', 'R', 'Pirata', 5, L([1, 5000], [3, 7000]), [E('summon', [mill(4)])]);
S('b31', 'Murena Abissale', 'R', 'Abissale', 3, L([1, 3000], [3, 5000]), [E('attack', [weaken(2000)])]);
S('b32', 'Gigante dei Ghiacci Marini', 'R', 'Gigante', 6, L([1, 7000], [3, 9000]), [E('attack', [mill(2), weaken(2000)])]);
S('b33', 'Balena Tonante', 'R', 'Abissale', 5, L([1, 7000], [4, 9000]), [E('summon', [mill(3)])]);
S('b34', 'Sirena del Gorgo', 'R', 'Fata', 3, L([1, 2000], [3, 4000]), [E('summon', [weaken(2000)])]);
S('b35', 'Granchio Reale', 'R', 'Abissale', 4, L([1, 5000], [3, 7000]), [E('block', [boostSelf(2000)])]);
S('b36', 'Re dei Mari Nerevald', 'X', 'Gigante', 7, L([1, 7000], [4, 11000]), [E('attack', [mill(3), weaken(4000)])]);
S('b37', 'Kraken Primordiale Tethyx', 'X', 'Abissale', 7, L([1, 8000], [3, 12000]), [E('summon', [mill(5)]), E('attack', [weaken(5000)], { level: 2 })]);
S('b38', 'Drago Marino Abyssion', 'X', 'Drago', 7, L([1, 7000], [3, 10000]), [E('attack', [mill(3)]), E('attack', [refresh], { soul: true })]);
S('b39', 'Tridente Abissale', 'R', 'Arma', 4, L([1, 3000], [3, 4000]), [], { brave: { minCost: 4, bp: 3000, effects: [E('attack', [mill(3)])] } });
S('b40', 'Ancora del Leviatano', 'R', 'Arma', 3, L([1, 2000]), [], { brave: { minCost: 3, bp: 3000, effects: [E('attack', [weaken(2000)])] } });
S('b41', 'Arpione', 'C', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 1, bp: 2000, effects: [E('attack', [weaken(1000)])] } });
S('b42', 'Corazza di Conchiglia', 'C', 'Armatura', 2, L([1, 1000]), [], { brave: { minCost: 2, bp: 2000, effects: [E('block', [boostSelf(1000)])] } });
M('b43', 'Maremoto', 'R', 3, [E('main', [mill(3), weaken(4000)])]);
M('b44', 'Gorgo', 'R', 3, [E('flash', [weaken(4000)])]);
M('b45', 'Spruzzo', 'C', 1, [E('flash', [weaken(1000)])]);
M('b46', 'Marea Calante', 'C', 3, [E('main', [weaken(3000)])]);
M('b47', 'Nebbia Marina', 'C', 2, [E('main', [draw(1)]), E('flash', [exhaust(1)])]);
M('b48', 'Tesoro Sommerso', 'C', 2, [E('main', [draw(2)])]);

// ===== Set «Scontro»: 120 carte (20 per colore) con nuove meccaniche =====
const clash = (level) => ({ k: 'clash', level }), dbl = (level) => ({ k: 'double', level }), armor = (colors, level) => ({ k: 'armor', colors, level });
const aura = (color, bp, level) => ({ color, bp, level });
const grant = (...kw) => ({ do: 'grant', kw }), change = maxCost => ({ do: 'change', maxCost });
// spirito bicolore: colore principale dal codice, secondo colore indicato
function S2(id, name, rarity, family, cost, second, levels, effects = [], extra = {}) {
  S(id, name, rarity, family, cost, levels, effects, extra);
  const c = CARDS[id], p = c.color;
  c.colors = [p, second]; c.reduction = { [p]: rarity === 'X' ? 3 : Math.max(1, Math.round(cost * 0.45)), [second]: rarity === 'X' ? 2 : 1 };
}
const KW = (...k) => ({ kw: k });

// ROSSO
S('r51', 'Drago Assaltatore Krag', 'C', 'Drago', 2, L([1, 2000], [3, 4000]), [], KW(clash()));
S('r52', 'Lupo delle Fiamme Gemelle', 'C', 'Bestia', 3, L([1, 3000], [3, 5000]), [], KW(dbl(2)));
S('r53', 'Guerriera Fiammante', 'C', 'Guerriero', 2, L([1, 2000], [3, 3000]), [E('attack', [boostSelf(1000)])], KW(clash()));
S('r54', 'Drago Martello', 'C', 'Drago', 4, L([1, 4000], [3, 6000]), [], KW(clash(), dbl(2)));
S('r55', 'Salamandra Scudo', 'C', 'Rettile', 3, L([1, 3000], [3, 5000]), [], KW(armor(['purple'])));
S('r56', 'Viverna Araldo', 'C', 'Drago', 3, L([1, 2000], [3, 4000]), [], { aura: aura('red', 1000) });
S2('r57', "Drago d'Ossidiana", 'C', 'Drago', 3, 'purple', L([1, 3000], [3, 5000]), [E('summon', [shoot(1)])]);
S2('r58', 'Grifone del Vapore', 'R', 'Bestia alata', 4, 'blue', L([1, 4000], [3, 6000]), [E('attack', [destroy(3000)]), E('attack', [mill(2)], { level: 2 })]);
S2('r59', 'Paladino della Fiamma Sacra', 'R', 'Guerriero', 5, 'yellow', L([1, 5000], [3, 7000]), [E('attack', [destroy(3000)]), E('block', [boostSelf(2000)])]);
S('r60', 'Drago Berserker Rhagor', 'R', 'Drago', 5, L([1, 5000], [4, 8000]), [], KW(clash(), dbl(2)));
S('r61', 'Fenice Guardiana', 'R', 'Bestia alata', 4, L([1, 4000], [3, 6000]), [E('destroyed', [draw(1)])], { aura: aura('red', 1000, 2) });
S('r62', "Drago Corazza d'Acciaio", 'R', 'Drago', 6, L([1, 6000], [3, 9000]), [E('attack', [destroy(4000)])], KW(armor(['purple', 'blue'])));
S('r63', 'Imperatore Drago Ignivar', 'X', 'Drago', 7, L([1, 8000], [3, 11000], [5, 14000]), [E('attack', [destroy(5000)], { level: 2 })], KW(clash(), dbl()));
S2('r64', 'Drago Gemino Ardorax', 'X', 'Drago', 7, 'white', L([1, 7000], [4, 11000]), [E('attack', [destroy(6000)])], KW(armor(['purple', 'blue', 'green'])));
S('r65', 'Regina dei Draghi Pyrelle', 'X', 'Guerriero', 6, L([1, 6000], [3, 9000]), [E('attack', [destroy(4000)])], { aura: aura('red', 2000) });
S('r66', 'Elmo del Duellante', 'R', 'Armatura', 3, L([1, 2000]), [], { brave: { minCost: 3, bp: 3000, kw: [clash()], effects: [] } });
S('r67', 'Lama Gemella', 'C', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 2, bp: 2000, kw: [dbl()], effects: [] } });
M('r68', 'Cambio Fiammeggiante', 'C', 1, [E('flash', [change(5)])]);
M('r69', 'Grido di Battaglia', 'C', 2, [E('main', [grant('clash', 'double')])]);

// VIOLA
S('p51', 'Spettro Corazzato', 'C', 'Spettro', 2, L([1, 2000], [3, 3000]), [], KW(armor(['red'])));
S('p52', "Assassino d'Ombra", 'C', 'Spettro', 3, L([1, 2000], [3, 4000]), [], KW(dbl(2)));
S('p53', 'Scheletro Duellante', 'C', 'Non morto', 2, L([1, 2000], [3, 3000]), [], KW(clash()));
S('p54', 'Strega Velata', 'C', 'Spettro', 3, L([1, 2000], [3, 4000]), [], { aura: aura('purple', 1000, 2) });
S2('p55', 'Demone dei Rovi', 'C', 'Demone', 3, 'green', L([1, 3000], [3, 4000]), [E('attack', [exhaust(1)])]);
S('p56', 'Fantasma Mutaforma', 'C', 'Spettro', 2, L([1, 1000], [2, 2000]), [E('destroyed', [shoot(1)])], KW(armor(['white'])));
S('p57', 'Cavaliere Non Morto Gharm', 'C', 'Non morto', 4, L([1, 4000], [3, 6000]), [E('attack', [shoot(1)], { level: 2 })], KW(clash()));
S('p58', 'Signora dei Corvi Nerys', 'R', 'Demone', 4, L([1, 3000], [3, 5000]), [E('summon', [shoot(1)])], KW(armor(['yellow'])));
S2('p59', 'Lich degli Abissi', 'R', 'Non morto', 5, 'blue', L([1, 5000], [3, 7000]), [E('attack', [shoot(1), mill(2)])]);
S('p60', 'Demone Duellante Azrok', 'R', 'Demone', 5, L([1, 5000], [4, 8000]), [E('attack', [shoot(1)])], KW(clash()));
S('p61', 'Conte Vampiro Varnek', 'R', 'Demone', 4, L([1, 4000], [3, 6000]), [E('destroyed', [shoot(1)])], KW(dbl(2)));
S('p62', 'Spettro Sovrano', 'R', 'Spettro', 6, L([1, 5000], [3, 8000]), [], { aura: aura('purple', 1000), kw: [armor(['red', 'green'])] });
S('p63', 'Sovrano delle Ombre Nyxar', 'X', 'Non morto', 7, L([1, 7000], [4, 11000]), [E('summon', [shoot(2)])], KW(armor(['red', 'white', 'yellow'])));
S2('p64', 'Drago del Crepuscolo Vesperion', 'X', 'Drago', 7, 'red', L([1, 7000], [3, 10000]), [E('attack', [shoot(2)], { level: 2 })], KW(clash(), dbl(2)));
S('p65', 'Regina delle Anime Lysandra', 'X', 'Spettro', 6, L([1, 6000], [3, 9000]), [E('summon', [shoot(1)])], { aura: aura('purple', 2000) });
S('p66', 'Maschera Spettrale', 'R', 'Armatura', 3, L([1, 2000]), [], { brave: { minCost: 2, bp: 2000, kw: [armor(['red', 'white'])], effects: [] } });
S('p67', 'Pugnale Maledetto', 'C', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 2, bp: 1000, kw: [dbl()], effects: [] } });
M('p68', "Cambio d'Ombra", 'C', 1, [E('flash', [change(5)])]);
M('p69', 'Patto di Sangue', 'C', 3, [E('main', [grant('double'), draw(1)])]);

// VERDE
S('g51', 'Cinghiale alla Carica', 'C', 'Bestia', 2, L([1, 2000], [3, 4000]), [], KW(clash()));
S('g52', 'Lupo Gemello', 'C', 'Bestia', 3, L([1, 3000], [3, 5000]), [], KW(dbl(2)));
S('g53', 'Mantide Guardiana', 'C', 'Insetto', 3, L([1, 3000], [3, 5000]), [], KW(armor(['red'])));
S('g54', 'Orso Totem', 'C', 'Bestia', 4, L([1, 4000], [3, 6000]), [], { aura: aura('green', 1000, 2) });
S('g55', 'Ninfa del Muschio', 'C', 'Fata', 2, L([1, 1000], [3, 3000]), [E('summon', [charge(1)])]);
S2('g56', 'Scarabeo Solare', 'C', 'Insetto', 3, 'yellow', L([1, 3000], [3, 4000]), [E('summon', [draw(1)])]);
S('g57', 'Rinoceronte Ariete', 'C', 'Bestia', 4, L([1, 4000], [3, 6000]), [E('attack', [exhaust(1)], { level: 2 })], KW(clash()));
S('g58', 'Gorilla Spaccaroccia', 'R', 'Bestia', 5, L([1, 5000], [3, 7000]), [], KW(clash(), dbl(2)));
S2('g59', 'Ninfa delle Paludi', 'R', 'Fata', 4, 'blue', L([1, 3000], [3, 5000]), [E('summon', [charge(1)]), E('attack', [mill(2)])]);
S('g60', 'Ragno Corazzato', 'R', 'Insetto', 4, L([1, 4000], [3, 6000]), [E('attack', [exhaust(1)])], KW(armor(['purple', 'red'])));
S('g61', 'Cervo Antico Arboreo', 'R', 'Bestia', 5, L([1, 4000], [3, 7000]), [], { aura: aura('green', 1000) });
S('g62', 'Treant Guerriero', 'R', 'Pianta', 6, L([1, 6000], [3, 9000]), [E('summon', [charge(1)])], KW(clash()));
S('g63', 'Leone Re della Giungla Bravor', 'X', 'Bestia', 7, L([1, 7000], [3, 11000]), [E('attack', [exhaust(1)])], KW(clash(), dbl()));
S2('g64', 'Drago di Giada Smeral', 'X', 'Drago', 7, 'white', L([1, 7000], [4, 11000]), [E('summon', [charge(2)])], KW(armor(['purple', 'red'])));
S('g65', 'Madre Bosco Elderia', 'X', 'Pianta', 6, L([1, 6000], [3, 9000]), [E('summon', [charge(1)])], { aura: aura('green', 2000) });
S('g66', 'Zoccoli del Tuono', 'R', 'Arma', 3, L([1, 2000]), [], { brave: { minCost: 2, bp: 3000, kw: [clash()], effects: [] } });
S('g67', 'Artigli Gemelli', 'C', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 2, bp: 1000, kw: [dbl()], effects: [] } });
M('g68', 'Cambio Selvaggio', 'C', 1, [E('flash', [change(5)])]);
M('g69', 'Istinto Primordiale', 'C', 2, [E('main', [grant('clash', 'double')])]);

// BIANCO
S('w51', 'Sentinella Corazzata', 'C', 'Macchina', 2, L([1, 2000], [3, 4000]), [], KW(armor(['purple'])));
S('w52', 'Robot Duellante', 'C', 'Macchina', 3, L([1, 3000], [3, 5000]), [], KW(clash()));
S('w53', 'Lupo di Ghiaccio Gemello', 'C', 'Bestia', 3, L([1, 3000], [3, 5000]), [], KW(dbl(2)));
S('w54', 'Golem Scudo', 'C', 'Golem', 4, L([1, 4000], [3, 6000]), [], KW(armor(['red', 'purple'])));
S('w55', 'Comandante Meccanico', 'C', 'Macchina', 3, L([1, 2000], [3, 4000]), [], { aura: aura('white', 1000, 2) });
S2('w56', 'Mecha Sottomarino', 'C', 'Macchina', 3, 'blue', L([1, 3000], [3, 4000]), [E('summon', [mill(2)])]);
S('w57', 'Cavaliere di Cristallo', 'C', 'Guerriero', 4, L([1, 4000], [3, 5000]), [E('block', [boostSelf(1000)])], KW(clash()));
S('w58', 'Titano Corazzato', 'R', 'Golem', 5, L([1, 5000], [3, 8000]), [], KW(armor(['red', 'purple', 'green'])));
S2('w59', 'Mecha Vulcanico', 'R', 'Macchina', 5, 'red', L([1, 5000], [3, 7000]), [E('attack', [bounce(2), destroy(2000)])]);
S('w60', 'Valchiria Duellante', 'R', 'Macchina', 5, L([1, 6000], [4, 8000]), [], KW(clash(), dbl()));
S('w61', 'Fortezza di Comando', 'R', 'Macchina', 5, L([1, 5000], [3, 8000]), [E('block', [refresh], { level: 2 })], { aura: aura('white', 1000) });
S('w62', 'Drago Corazzato Glaciale', 'R', 'Drago', 6, L([1, 6000], [3, 9000]), [E('attack', [bounce(3)])], KW(armor(['purple', 'blue'])));
S('w63', 'Re Meccanico Omnion', 'X', 'Macchina', 7, L([1, 7000], [4, 11000]), [E('summon', [bounce(4)])], KW(armor(['red', 'purple', 'green', 'blue'])));
S2('w64', 'Valchiria Celeste Auralis', 'X', 'Macchina', 7, 'yellow', L([1, 7000], [3, 10000]), [E('block', [refresh])], KW(clash(), dbl()));
S('w65', 'Imperatrice dei Ghiacci Selvara', 'X', 'Guerriero', 6, L([1, 6000], [3, 9000]), [E('summon', [bounce(3)])], { aura: aura('white', 2000) });
S('w66', 'Scudo Riflettente', 'R', 'Armatura', 3, L([1, 2000]), [], { brave: { minCost: 2, bp: 3000, kw: [armor(['red', 'purple'])], effects: [] } });
S('w67', 'Lancia Gemella', 'C', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 1, bp: 2000, kw: [clash()], effects: [] } });
M('w68', 'Cambio Meccanico', 'C', 1, [E('flash', [change(5)])]);
M('w69', 'Protocollo Assalto', 'C', 1, [E('main', [grant('clash'), draw(1)])]);

// GIALLO
S('y51', 'Fata Duellante', 'C', 'Fata', 2, L([1, 2000], [3, 3000]), [], KW(clash()));
S('y52', 'Angelo Gemello', 'C', 'Angelo', 3, L([1, 3000], [3, 5000]), [], KW(dbl(2)));
S('y53', 'Guardiano di Luce', 'C', 'Guerriero', 3, L([1, 3000], [3, 5000]), [], KW(armor(['purple'])));
S('y54', 'Sacerdotessa del Coro', 'C', 'Angelo', 3, L([1, 2000], [3, 4000]), [], { aura: aura('yellow', 1000, 2) });
S2('y55', "Grifone dell'Alba", 'C', 'Bestia alata', 3, 'red', L([1, 3000], [3, 4000]), [E('attack', [draw(1)], { level: 2 })]);
S('y56', 'Unicorno Lucente', 'C', 'Bestia sacra', 4, L([1, 4000], [3, 6000]), [E('attack', [draw(1)], { level: 2 })], KW(clash()));
S2('y57', 'Folletto del Prato', 'C', 'Fata', 2, 'green', L([1, 1000], [3, 3000]), [E('summon', [draw(1)])]);
S('y58', 'Arcangelo Guerriero Zeriel', 'R', 'Angelo', 5, L([1, 5000], [3, 7000]), [], KW(clash(), dbl(2)));
S2('y59', 'Fenice Eclissata', 'R', 'Uccello sacro', 5, 'purple', L([1, 5000], [3, 7000]), [E('attack', [draw(1), shoot(1)])]);
S('y60', 'Paladina dello Scudo', 'R', 'Guerriero', 4, L([1, 4000], [3, 6000]), [E('block', [boostSelf(2000)])], KW(armor(['purple', 'blue'])));
S('y61', 'Profeta del Sole', 'R', 'Angelo', 5, L([1, 4000], [3, 7000]), [E('summon', [draw(1)])], { aura: aura('yellow', 1000) });
S('y62', 'Pegaso Guerriero', 'R', 'Bestia sacra', 6, L([1, 6000], [3, 8000]), [E('attack', [boostSelf(2000)])], KW(dbl()));
S('y63', 'Dio del Sole Solarius', 'X', 'Angelo', 7, L([1, 7000], [3, 10000]), [E('summon', [heal(1)])], { aura: aura('yellow', 2000) });
S2('y64', 'Drago Aureo Celestis', 'X', 'Drago', 7, 'white', L([1, 8000], [4, 11000]), [E('attack', [draw(1)])], KW(clash(), armor(['purple', 'blue', 'red'])));
S('y65', 'Valchiria Suprema Astrid', 'X', 'Angelo', 6, L([1, 6000], [3, 9000]), [E('attack', [boostSelf(3000)])], KW(clash(), dbl()));
S('y66', 'Ali del Campione', 'R', 'Ali', 3, L([1, 2000]), [], { brave: { minCost: 2, bp: 3000, kw: [dbl()], effects: [] } });
S('y67', 'Stendardo Luminoso', 'C', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 1, bp: 2000, kw: [clash()], effects: [] } });
M('y68', 'Cambio di Luce', 'C', 1, [E('flash', [change(5)])]);
M('y69', 'Benedizione del Guerriero', 'C', 2, [E('flash', [grant('double')])]);

// BLU
S('b51', 'Squalo Duellante', 'C', 'Abissale', 2, L([1, 2000], [3, 4000]), [], KW(clash()));
S('b52', 'Pirata Gemello', 'C', 'Pirata', 3, L([1, 3000], [3, 5000]), [], KW(dbl(2)));
S('b53', 'Testuggine Marina', 'C', 'Abissale', 3, L([1, 3000], [3, 5000]), [], KW(armor(['red'])));
S('b54', 'Capitano della Flotta', 'C', 'Pirata', 3, L([1, 2000], [3, 4000]), [], { aura: aura('blue', 1000, 2) });
S2('b55', 'Kraken delle Tenebre', 'C', 'Abissale', 4, 'purple', L([1, 4000], [3, 5000]), [E('summon', [shoot(1)])]);
S('b56', 'Gigante Ariete', 'C', 'Gigante', 4, L([1, 4000], [3, 6000]), [E('attack', [mill(1)])], KW(clash()));
S2('b57', 'Sirena dei Ghiacci', 'C', 'Fata', 2, 'white', L([1, 1000], [3, 3000]), [E('summon', [bounce(1)])]);
S('b58', 'Leviatano Duellante', 'R', 'Abissale', 5, L([1, 5000], [3, 7000]), [], KW(clash(), dbl(2)));
S2('b59', 'Corsaro delle Braci', 'R', 'Pirata', 4, 'red', L([1, 4000], [3, 6000]), [E('attack', [destroy(2000), mill(1)])]);
S('b60', 'Granchio Bastione', 'R', 'Abissale', 4, L([1, 5000], [3, 6000]), [E('block', [boostSelf(2000)])], KW(armor(['purple', 'green'])));
S('b61', 'Ammiraglio delle Maree', 'R', 'Pirata', 4, L([1, 4000], [3, 7000]), [E('summon', [mill(2)])], { aura: aura('blue', 1000) });
S('b62', 'Orca Assassina', 'R', 'Abissale', 6, L([1, 6000], [3, 9000]), [E('attack', [weaken(2000)])], KW(dbl()));
S('b63', 'Re degli Abissi Marevor', 'X', 'Gigante', 7, L([1, 7000], [3, 10000]), [E('attack', [mill(3)])], { aura: aura('blue', 2000) });
S2('b64', 'Drago delle Paludi Mireth', 'X', 'Drago', 7, 'green', L([1, 7000], [4, 11000]), [E('attack', [weaken(4000)])], KW(armor(['red', 'purple', 'white'])));
S('b65', 'Serpente Abissale Thalyx', 'X', 'Abissale', 6, L([1, 6000], [3, 9000]), [E('attack', [mill(2)])], KW(clash(), dbl()));
S('b66', 'Arpione Uncinato', 'R', 'Arma', 3, L([1, 2000]), [], { brave: { minCost: 2, bp: 3000, kw: [clash()], effects: [] } });
S('b67', 'Pinne Gemelle', 'C', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 2, bp: 2000, kw: [dbl()], effects: [] } });
M('b68', 'Cambio delle Maree', 'C', 1, [E('flash', [change(5)])]);
M('b69', 'Canto della Sirena', 'C', 2, [E('main', [grant('clash'), draw(1)])]);

// ===== Nexus (rifatti): ogni colore aiuta il proprio stile di gioco =====
// helper: effetti dei Nexus che reagiscono ai tuoi spiriti o alla perdita di vite
const NE = (trigger, actions, o = {}) => ({ trigger, actions, ...o });
const ally = bp => ({ do: 'boost', target: 'ally', bp }), allyRefresh = { do: 'refresh', target: 'ally' }, all = bp => ({ do: 'boost', target: 'all', bp });
const disc = (n, o = {}) => ({ discount: { n, ...o } });
// ROSSO — Draghi e attacco
N('r17', 'Fortezza del Drago', 'R', 3, NEX(2), [NE('allyAttack', [ally(2000)], { level: 2, who: { family: 'Drago' } })], disc(1, { family: 'Drago' }));
N('r18', 'Altare delle Fiamme', 'C', 1, NEX(3), [NE('allyAttack', [ally(1000)], { perTurn: 1 })]);
N('r49', 'Vulcano Rombante', 'C', 2, NEX(3), [NE('lifeLost', [destroy(3000)], { level: 2 })]);
N('r50', 'Altare del Drago', 'C', 2, NEX(2), [NE('allyAttack', [draw(1)], { level: 2, who: { family: 'Drago' }, perTurn: 1 })]);
N('r70', 'Arena del Fuoco', 'C', 2, NEX(3), [], { aura: aura('red', 2000, 2) });
N('r71', 'Campo di Battaglia Ardente', 'C', 2, NEX(3), [NE('allyAttack', [ally(2000)], { who: { maxCost: 3 } })]);
N('r72', 'Bastione di Lava', 'R', 3, NEX(3), [NE('allyBlock', [ally(3000)]), NE('turnStart', [destroy(3000)], { level: 2 })]);
N('r73', 'Nido dei Draghi', 'R', 3, NEX(2), [NE('allyDestroyed', [draw(1)], { level: 2, who: { family: 'Drago' } })], disc(1, { family: 'Drago' }));
N('r74', 'Cuore del Vulcano', 'X', 6, NEX(3), [NE('allyAttack', [destroy(4000)], { level: 2, perTurn: 1 })], disc(2, { color: 'red', minCost: 5 }));
// VIOLA — distruzioni che danno vantaggio, rimozione dei core
N('p17', 'Cimitero delle Lanterne', 'R', 3, NEX(2), [NE('allyDestroyed', [draw(1)]), NE('allyDestroyed', [shoot(1)], { level: 2 })]);
N('p18', 'Torre del Crepuscolo', 'C', 2, NEX(3), [NE('turnStart', [shoot(1)], { level: 2 })]);
N('p49', 'Cimitero dei Corvi', 'C', 2, NEX(3), [NE('allyDestroyed', [shoot(1)], { perTurn: 1 })]);
N('p50', 'Torre delle Anime', 'C', 3, NEX(3), [NE('lifeLost', [shoot(2)])]);
N('p70', 'Cripta del Silenzio', 'C', 3, NEX(3), [], { aura: aura('purple', 1500, 2) });
N('p71', 'Fossa delle Ossa', 'C', 2, NEX(3), [NE('allyAttack', [ally(1000)]), NE('allyAttack', [shoot(1)], { level: 2, perTurn: 1 })]);
N('p72', 'Mausoleo Velato', 'R', 3, NEX(3), [NE('turnStart', [shoot(1)]), NE('lifeLost', [shoot(2)], { level: 2 })]);
N('p73', 'Altare delle Anime', 'R', 3, NEX(2), [NE('allyDestroyed', [draw(1)], { level: 2 })], disc(1, { family: 'Spettro' }));
N('p74', 'Trono del Re dei Morti', 'X', 6, NEX(3), [NE('allyDestroyed', [shoot(2)], { level: 2 })], disc(2, { color: 'purple', minCost: 5 }));
// VERDE — core extra ed esaurimento
N('g17', 'Foresta Primordiale', 'R', 3, NEX(3), [NE('turnStart', [charge(1)], { level: 2 })], disc(1, { color: 'green', minCost: 4 }));
N('g18', 'Prato dei Germogli', 'C', 1, NEX(3), [NE('turnStart', [charge(1)], { level: 2 })]);
N('g49', 'Prato delle Lucciole', 'C', 2, NEX(3), [NE('allyAttack', [exhaust(1)], { who: { family: 'Insetto' }, perTurn: 1 })]);
N('g50', 'Foresta delle Spore', 'C', 3, NEX(3), [NE('allyDestroyed', [charge(1)])]);
N('g70', 'Bosco Sacro', 'C', 3, NEX(3), [], { aura: aura('green', 1500, 2) });
N('g71', 'Sentiero della Mandria', 'C', 2, NEX(3), [NE('allyAttack', [ally(2000)], { who: { family: 'Bestia' } })]);
N('g72', 'Rovi Intrecciati', 'R', 3, NEX(3), [NE('allyBlock', [exhaust(1)]), NE('lifeLost', [exhaust(2)], { level: 2 })]);
N('g73', 'Albero della Vita', 'R', 3, NEX(3), [NE('allyAttack', [charge(1)], { perTurn: 1 })], disc(1, { color: 'green', level: 2 }));
N('g74', 'Cuore della Foresta', 'X', 6, NEX(3), [NE('turnStart', [charge(2)]), NE('allyAttack', [exhaust(1)], { level: 2, perTurn: 1 })]);
// BIANCO — difesa, macchine e Brave
N('w17', 'Base Orbitale', 'R', 2, NEX(2), [NE('allyBlock', [ally(2000)], { level: 2 })], disc(1, { family: 'Macchina' }));
N('w18', 'Ghiacciaio Eterno', 'C', 2, NEX(3), [NE('turnStart', [exhaust(1)], { level: 2 })]);
N('w49', 'Hangar Segreto', 'C', 1, NEX(3), [NE('allyAttack', [ally(1000)], { level: 2, who: { family: 'Macchina' } })], disc(1, { type: 'brave' }));
N('w50', 'Ghiacciaio Lucente', 'C', 1, NEX(3), [NE('allyBlock', [allyRefresh], { level: 2, perTurn: 1 })]);
N('w70', 'Fabbrica dei Robot', 'C', 1, NEX(3), [], { aura: aura('white', 1000) });
N('w71', 'Pista di Lancio', 'C', 2, NEX(3), [NE('allyAttack', [ally(1500)])]);
N('w72', 'Muraglia di Ghiaccio', 'R', 3, NEX(3), [NE('allyBlock', [ally(3000)]), NE('allyBlock', [allyRefresh], { level: 2, perTurn: 1 })]);
N('w73', 'Laboratorio Quantico', 'R', 3, NEX(3), [NE('lifeLost', [bounce(4)], { level: 2 })], disc(1, { type: 'brave' }));
N('w74', 'Fortezza Celeste', 'X', 6, NEX(3), [NE('allyBlock', [ally(4000)]), NE('turnStart', [all(2000)], { level: 2 })]);
// GIALLO — magie, pesca e cure
N('y17', 'Santuario delle Nuvole', 'R', 2, NEX(3), [NE('turnStart', [draw(1)], { level: 2 })], disc(1, { type: 'magic' }));
N('y18', 'Campanile di Luce', 'C', 2, NEX(3), [NE('lifeLost', [heal(1)], { level: 2, perTurn: 1 })]);
N('y49', "Santuario dell'Alba", 'C', 2, NEX(3), [NE('allyAttack', [draw(1)], { who: { family: 'Angelo' }, perTurn: 1 })]);
N('y50', 'Torre della Luce', 'C', 3, NEX(3), [NE('lifeLost', [draw(1)])]);
N('y70', 'Cattedrale Dorata', 'C', 2, NEX(3), [], { aura: aura('yellow', 1500, 2) });
N('y71', 'Arena Celeste', 'C', 2, NEX(3), [NE('allyAttack', [ally(1500)])]);
N('y72', 'Chiostro della Preghiera', 'R', 3, NEX(3), [NE('allyBlock', [ally(2000)]), NE('lifeLost', [heal(1)], { level: 2, perTurn: 1 })]);
N('y73', 'Biblioteca Solare', 'R', 3, NEX(3), [NE('allyAttack', [draw(1)], { level: 2, perTurn: 1 })], disc(1, { type: 'magic' }));
N('y74', 'Città Sacra di Aurea', 'X', 6, NEX(3), [NE('lifeLost', [heal(1), draw(1)], { level: 2, perTurn: 1 })], { aura: aura('yellow', 2000) });
// BLU — indebolimento e mazzo avversario svuotato
N('b17', 'Porto dei Corsari', 'R', 1, NEX(2), [NE('allyAttack', [mill(2)], { level: 2, who: { family: 'Pirata' } })], disc(1, { family: 'Pirata' }));
N('b18', 'Faro degli Abissi', 'C', 1, NEX(3), [NE('turnStart', [mill(2)], { level: 2 })]);
N('b49', 'Faro delle Tempeste', 'C', 1, NEX(3), [NE('allyAttack', [mill(1)])]);
N('b50', 'Porto Sommerso', 'C', 1, NEX(3), [NE('lifeLost', [weaken(3000)])]);
N('b70', 'Città Sommersa', 'C', 1, NEX(3), [], { aura: aura('blue', 1500, 2) });
N('b71', 'Correnti Impetuose', 'C', 2, NEX(3), [NE('allyAttack', [ally(1500)]), NE('allyAttack', [weaken(2000)], { level: 2, perTurn: 1 })]);
N('b72', 'Barriera Corallina', 'R', 3, NEX(3), [NE('allyBlock', [ally(2000)]), NE('lifeLost', [weaken(4000)], { level: 2 })]);
N('b73', 'Fossa Abissale', 'R', 3, NEX(2), [NE('allyAttack', [mill(2)], { level: 2, perTurn: 1 })], disc(1, { family: 'Abissale' }));
N('b74', 'Trono del Leviatano', 'X', 6, NEX(3), [NE('allyAttack', [weaken(3000)], { level: 2, perTurn: 1 })], disc(2, { color: 'blue', minCost: 5 }));

// ===== Magie riviste (v16): un'identità per colore, niente doppioni, costi coerenti =====
const revive = maxCost => ({ do: 'revive', maxCost }), raise = maxCost => ({ do: 'raise', maxCost }), barrier = (n = 1) => ({ do: 'barrier', n });
const smashNexus = { do: 'smashNexus' }, rally = maxCost => ({ do: 'rally', maxCost }), discard = n => ({ do: 'discard', n });
const seek = (n, what = 'spirit') => ({ do: 'seek', n, what }), destroyAll = maxBP => ({ do: 'destroyAll', maxBP });
const boostAll = bp => ({ do: 'boost', target: 'all', bp }), weakenAll = bp => ({ do: 'weaken', target: 'all', bp }), steal = n => ({ do: 'coreShoot', n, toMe: true });
// ROSSO — distruzione in base ai BP, Nexus avversari, attacco
M('r13', 'Lingua di Fuoco', 'C', 2, [E('flash', [destroy(3000)])]);
M('r14', 'Tempesta di Braci', 'C', 4, [E('main', [destroy(5000)])]);
M('r15', 'Ruggito del Drago', 'R', 2, [E('flash', [boost(4000)])]);
M('r16', 'Pioggia di Meteore', 'R', 5, [E('main', [destroyAll(3000)])]);
M('r43', 'Esplosione Stellare', 'R', 4, [E('main', [destroy(6000)])]);
M('r44', 'Furia del Drago', 'R', 3, [E('flash', [boost(3000), rally(0)])]);
M('r45', 'Scintilla', 'C', 1, [E('flash', [destroy(2000)])]);
M('r46', 'Fiamme Gemelle', 'C', 4, [E('main', [destroy(3000), destroy(3000)])]);
M('r47', 'Colpo di Coda', 'C', 2, [E('main', [smashNexus, draw(1)])]);
M('r48', 'Respiro Ardente', 'C', 3, [E('main', [destroy(3000)]), E('flash', [boost(2000)])]);
M('r85', 'Carica Ardente', 'C', 2, [E('main', [boostAll(2000)])]);
M('r86', 'Eruzione', 'R', 3, [E('main', [smashNexus, destroy(3000)])]);
M('r87', 'Cuore Indomito', 'C', 1, [E('flash', [rally(4)])]);
M('r88', 'Sfida del Campione', 'C', 3, [E('main', [grant('clash'), boost(3000)])]);
M('r89', 'Ritorno del Drago', 'R', 3, [E('main', [revive(6), draw(1)])]);
M('r90', 'Apocalisse Infuocata', 'X', 7, [E('main', [destroyAll(6000)])]);
// VIOLA — core tolti o rubati, Cimitero
M('p13', 'Maledizione Notturna', 'C', 2, [E('flash', [shoot(1)])]);
M('p14', "Furto d'Anima", 'C', 4, [E('main', [steal(2)])]);
M('p15', 'Patto Oscuro', 'R', 3, [E('main', [draw(2)]), E('flash', [shoot(1)])]);
M('p16', 'Notte Eterna', 'R', 6, [E('main', [shoot(2), shoot(2)])]);
M('p43', 'Eclissi', 'R', 5, [E('main', [shoot(3)])]);
M('p44', 'Sussurro Mortale', 'R', 3, [E('flash', [shoot(2)])]);
M('p45', 'Brivido', 'C', 1, [E('flash', [weaken(2000)])]);
M('p46', 'Rituale Oscuro', 'C', 3, [E('main', [revive(5)])]);
M('p47', 'Anime Perdute', 'C', 4, [E('main', [shoot(1), shoot(1)])]);
M('p48', 'Nebbia Velenosa', 'C', 2, [E('main', [draw(1)]), E('flash', [shoot(1)])]);
M('p85', 'Risveglio dei Morti', 'R', 5, [E('main', [raise(5)])]);
M('p86', "Banchetto d'Anime", 'C', 3, [E('main', [steal(1), draw(1)])]);
M('p87', 'Velo Spettrale', 'C', 2, [E('flash', [barrier(1)])]);
M('p88', 'Tomba Aperta', 'C', 2, [E('main', [revive(4)])]);
M('p89', "Sigillo dell'Abisso", 'R', 4, [E('main', [smashNexus, shoot(1)])]);
M('p90', 'Regno dei Morti', 'X', 7, [E('main', [raise(8), revive(8)])]);
// VERDE — core extra, esaurimento, ricerca
M('g13', 'Vento di Foglie', 'C', 2, [E('main', [charge(1)]), E('flash', [exhaust(1)])]);
M('g14', 'Radici Avvolgenti', 'C', 3, [E('flash', [exhaust(3)])]);
M('g15', 'Pioggia Fertile', 'R', 3, [E('main', [charge(2)])]);
M('g16', 'Ruggito della Giungla', 'R', 3, [E('flash', [boost(5000)])]);
M('g43', 'Germogliare', 'R', 3, [E('main', [charge(1), seek(4)])]);
M('g44', 'Rovi Spinosi', 'R', 3, [E('flash', [boost(3000), exhaust(1)])]);
M('g45', 'Linfa Vitale', 'C', 3, [E('main', [charge(1), draw(1)])]);
M('g46', 'Morso della Bestia', 'C', 1, [E('flash', [boost(3000)])]);
M('g47', 'Liane Intrecciate', 'C', 2, [E('flash', [exhaust(2)])]);
M('g48', 'Raccolto', 'C', 4, [E('main', [charge(3)])]);
M('g85', 'Richiamo del Branco', 'C', 2, [E('main', [seek(4)])]);
M('g86', 'Terremoto', 'R', 4, [E('main', [smashNexus, exhaust(2)])]);
M('g87', 'Seconda Fioritura', 'C', 2, [E('flash', [rally(5)])]);
M('g88', 'Spore Paralizzanti', 'C', 3, [E('main', [exhaust(2), charge(1)])]);
M('g89', 'Linfa Antica', 'R', 4, [E('main', [boostAll(3000)])]);
M('g90', 'Risveglio della Foresta', 'X', 6, [E('main', [charge(3), draw(2)])]);
// BIANCO — barriere, ritorno in mano, difesa
M('w13', 'Barriera Bianca', 'C', 2, [E('flash', [barrier(1)])]);
M('w14', 'Bufera', 'C', 3, [E('main', [bounce(5)])]);
M('w15', 'Muro di Ghiaccio', 'R', 2, [E('flash', [boost(5000)])]);
M('w16', 'Valanga', 'R', 5, [E('main', [bounce(6), bounce(6)])]);
M('w43', 'Tempesta Polare', 'R', 4, [E('main', [bounce(5), exhaust(2)])]);
M('w44', 'Campo di Forza', 'R', 3, [E('flash', [boost(6000)])]);
M('w45', 'Gelo Improvviso', 'C', 1, [E('main', [draw(1)]), E('flash', [exhaust(1)])]);
M('w46', 'Riparazione', 'C', 1, [E('main', [draw(1)]), E('flash', [boost(2000)])]);
M('w47', 'Ritirata', 'C', 1, [E('main', [bounce(3)])]);
M('w48', 'Barriera di Ghiaccio', 'R', 3, [E('flash', [barrier(2)])]);
M('w85', 'Ritorno Strategico', 'C', 1, [E('flash', [rally(5)])]);
M('w86', 'Fortezza Mobile', 'C', 3, [E('flash', [boostAll(2000)])]);
M('w87', 'Ricalibrazione', 'C', 2, [E('main', [seek(4)])]);
M('w88', 'Disattivazione', 'R', 3, [E('main', [smashNexus, draw(1)])]);
M('w89', 'Glaciazione', 'R', 4, [E('flash', [exhaust(2), barrier(1)])]);
M('w90', 'Era Glaciale', 'X', 6, [E('main', [bounce(7), bounce(7), exhaust(2)])]);
// GIALLO — pesca, cure, distruzione in base al costo
M('y13', 'Scudo di Luce', 'C', 3, [E('main', [draw(2)]), E('flash', [boost(3000)])]);
M('y14', 'Benedizione', 'C', 2, [E('flash', [heal(1), boost(2000)])]);
M('y15', 'Preghiera', 'R', 3, [E('main', [heal(1), draw(1)])]);
M('y16', 'Giudizio Celeste', 'R', 4, [E('main', [destroyC(5)])]);
M('y43', 'Miracolo', 'R', 4, [E('main', [heal(2)])]);
M('y44', 'Luce Divina', 'R', 3, [E('flash', [boost(5000)])]);
M('y45', 'Raggio di Sole', 'C', 1, [E('main', [seek(3, 'magic')])]);
M('y46', 'Cantico', 'C', 2, [E('main', [draw(2)])]);
M('y47', 'Scudo Sacro', 'C', 2, [E('flash', [barrier(1)])]);
M('y48', 'Sentenza', 'C', 3, [E('main', [destroyC(3)])]);
M('y85', 'Rivelazione', 'C', 2, [E('main', [draw(3), discard(1)])]);
M('y86', 'Ali di Luce', 'C', 2, [E('flash', [rally(4)])]);
M('y87', 'Resurrezione Sacra', 'R', 4, [E('main', [revive(7), heal(1)])]);
M('y88', 'Sole Abbagliante', 'R', 4, [E('main', [destroyC(4), draw(1)])]);
M('y89', 'Coro degli Angeli', 'C', 3, [E('flash', [heal(1), barrier(1)])]);
M('y90', 'Apoteosi', 'X', 6, [E('main', [draw(3), heal(2)])]);
// BLU — indebolimento (anche di tutti), mazzo avversario, pesca e scarto
M('b13', 'Onda Anomala', 'C', 2, [E('flash', [weaken(4000)])]);
M('b14', 'Mareggiata', 'C', 2, [E('main', [mill(3), draw(1)])]);
M('b15', 'Vortice degli Abissi', 'R', 3, [E('main', [mill(2), draw(2)])]);
M('b16', 'Bonaccia', 'R', 3, [E('flash', [weakenAll(2000)])]);
M('b43', 'Maremoto', 'R', 4, [E('main', [mill(4), weaken(5000)])]);
M('b44', 'Gorgo', 'R', 3, [E('flash', [weaken(6000)])]);
M('b45', 'Spruzzo', 'C', 1, [E('flash', [weaken(2000)])]);
M('b46', 'Marea Calante', 'C', 3, [E('main', [weaken(5000)])]);
M('b47', 'Nebbia Marina', 'C', 2, [E('main', [draw(1)]), E('flash', [exhaust(1)])]);
M('b48', 'Tesoro Sommerso', 'C', 3, [E('main', [draw(2), mill(2)])]);
M('b85', 'Correnti di Marea', 'C', 1, [E('main', [draw(2), discard(1)])]);
M('b86', 'Abisso Senza Fondo', 'R', 4, [E('main', [mill(6)])]);
M('b87', 'Relitto Riemerso', 'C', 2, [E('main', [revive(5), mill(1)])]);
M('b88', 'Tempesta Oceanica', 'R', 4, [E('main', [weakenAll(3000)])]);
M('b89', 'Canto delle Profondità', 'C', 2, [E('main', [seek(4, 'magic'), mill(1)])]);
M('b90', 'Leviatano Risvegliato', 'X', 7, [E('main', [weakenAll(5000), mill(5)])]);

// ===== Carte chiave (rarità K): 2 per ogni personaggio importante della storia =====
function KEY(id, owner) { CARDS[id].rarity = 'K'; CARDS[id].owner = owner; }
S('r81', 'Drago della Soglia Aurelion', 'X', 'Drago', 6, L([1, 6000], [3, 9000], [5, 12000]), [E('attack', [destroy(5000)]), E('attack', [refresh], { soul: true })], KW(clash())); KEY('r81', 'leo');
S('r82', 'Spada del Viaggiatore', 'X', 'Arma', 3, L([1, 2000], [3, 4000]), [], { brave: { minCost: 3, bp: 3000, kw: [dbl()], effects: [E('attack', [destroy(3000)])] } }); KEY('r82', 'leo');
S('y81', 'Grifone Cartografo Atlas', 'X', 'Bestia alata', 5, L([1, 5000], [3, 8000]), [E('summon', [draw(2)]), E('attack', [boostSelf(3000)], { level: 2 })]); KEY('y81', 'mira');
M('y82', 'Bussola delle Stelle', 'X', 2, [E('main', [draw(2)]), E('flash', [boost(4000)])]); KEY('y82', 'mira');
S('g81', 'Cervo Custode di Vellum', 'X', 'Bestia', 6, L([1, 6000], [3, 10000]), [E('summon', [charge(2)]), E('attack', [exhaust(2)], { level: 2 })], KW(armor(['purple', 'red']))); KEY('g81', 'bram');
S('g82', 'Ascia del Guardaboschi', 'X', 'Arma', 3, L([1, 2000], [3, 3000]), [], { brave: { minCost: 3, bp: 2000, kw: [clash()], effects: [E('attack', [charge(1)])] } }); KEY('g82', 'bram');
S('b81', 'Leviatano Corsaro Salsedine', 'X', 'Abissale', 6, L([1, 6000], [3, 10000]), [E('attack', [mill(3), weaken(3000)])], KW(dbl())); KEY('b81', 'nerissa');
S('b82', 'Ancora della Capitana', 'X', 'Arma', 3, L([1, 2000]), [], { brave: { minCost: 2, bp: 2000, kw: [clash()], effects: [E('attack', [weaken(2000)])] } }); KEY('b82', 'nerissa');
S('w81', 'Mecha Prototipo K-12', 'X', 'Macchina', 6, L([1, 7000], [3, 10000]), [E('block', [refresh])], KW(armor(['red', 'purple', 'green']))); KEY('w81', 'kel');
M('w82', 'Calcolo Perfetto', 'X', 3, [E('main', [bounce(4)]), E('flash', [boost(5000)])]); KEY('w82', 'kel');
S('y83', 'Fenice del Santuario Aurea', 'X', 'Uccello sacro', 6, L([1, 6000], [3, 9000]), [E('summon', [heal(1)])], { aura: aura('yellow', 2000) }); KEY('y83', 'aurin');
M('y84', 'Raggio Purificatore', 'X', 4, [E('main', [destroyC(5)])]); KEY('y84', 'aurin');
S('p81', 'Corvo Spettrale Nocturne', 'X', 'Demone', 6, L([1, 6000], [3, 9000]), [E('summon', [shoot(2)]), E('attack', [shoot(1)])], KW(dbl(2))); KEY('p81', 'corvin');
N('p82', 'Lanterna di Corvin', 'X', 2, NEX(2), [E('turnStart', [shoot(1)], { level: 2 })]); CARDS.p82.aura = aura('purple', 1000); KEY('p82', 'corvin');
S('r83', 'Drago Madre Cineraria', 'X', 'Drago', 7, L([1, 8000], [3, 11000], [5, 14000]), [E('attack', [destroy(5000)])], { aura: aura('red', 2000) }); KEY('r83', 'varga');
S('r84', 'Frusta della Domadraghi', 'X', 'Arma', 2, L([1, 1000]), [], { brave: { minCost: 2, bp: 1000, kw: [clash()], effects: [E('attack', [destroy(2000)])] } }); KEY('r84', 'varga');
S2('p83', "Generale d'Ombra Grigia", 'X', 'Guerriero', 7, 'blue', L([1, 7000], [4, 11000]), [E('summon', [shoot(2)]), E('attack', [mill(3)])], KW(armor(['red', 'yellow', 'green']))); KEY('p83', 'sable');
M('p84', 'Stendardo del Grigio', 'X', 3, [E('main', [shoot(2), mill(2)])]); CARDS.p84.colors = ['purple', 'blue']; KEY('p84', 'sable');
S2('w83', 'Orrath Forma Senzacolore', 'X', 'Demone', 8, 'purple', L([1, 9000], [4, 13000]), [E('summon', [bounce(5)]), E('attack', [shoot(2)])], KW(armor(['red', 'green', 'yellow', 'blue']))); KEY('w83', 'orrath');
M('w84', 'Velo del Grigio', 'X', 4, [E('flash', [exhaust(2), weaken(3000)])]); CARDS.w84.colors = ['white', 'purple']; KEY('w84', 'orrath');

// ===== Regole globali: livello 3 per tutti gli spiriti e abilità distribuite tra i livelli =====
(function applyLevelRules() {
  const hash = id => { let h = 2166136261; for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return ((h >>> 0) % 10000) / 10000; };
  const isBody = d => (d.type === 'spirit' || d.type === 'brave') && d.levels && d.levels[0].bp != null;
  // 1) livello 3. Comuni: scala standard (LV2 a 2-3 core, LV3 a 4-5 core). X-Rare e chiave: LV3 costoso e potente (5-6 core, +5000 BP).
  //    Rare: metà con una scala e metà con l'altra.
  for (const d of Object.values(CARDS)) {
    if (!isBody(d) || d.levels.length >= 3) continue;
    const big = d.rarity === 'X' || d.rarity === 'K' || (d.rarity === 'R' && hash(d.id) < .5);
    const L = d.levels.map(l => ({ ...l }));
    if (L.length === 1) L.push({ core: d.cost <= 3 ? 2 : 3, bp: L[0].bp + 2000 });
    const c3 = big ? Math.max(L[1].core + 2, d.cost >= 5 ? 6 : 5) : Math.max(L[1].core + 1, d.cost <= 3 ? 4 : 5);
    L.push({ core: c3, bp: L[1].bp + (big ? 5000 : 3000) });
    d.levels = L;
  }
  // 2) abilità: per ogni colore il 20% delle carte con abilità le tiene al LV1, il 50% passa al LV2, il 30% al LV3 o al Soul Core.
  //    Le carte economiche tendono a restare al LV1, X-Rare e chiave a salire.
  const byColor = {};
  for (const d of Object.values(CARDS)) {
    if (!isBody(d)) continue;
    if (!(d.effects || []).length && !(d.kw || []).length && !d.aura) continue;
    (byColor[d.color] = byColor[d.color] || []).push(d);
  }
  for (const list of Object.values(byColor)) {
    const score = d => hash(d.id + 'tier') + (d.cost <= 2 ? -.6 : d.cost >= 6 ? .4 : 0) + (d.rarity === 'X' || d.rarity === 'K' ? .5 : 0);
    list.sort((a, b) => score(a) - score(b));
    const n1 = Math.round(list.length * .2), n2 = Math.round(list.length * .7);
    list.forEach((d, i) => {
      const tier = i < n1 ? 1 : i < n2 ? 2 : 3;
      d.tier = tier;
      if (tier === 1) return;
      const soulMode = tier === 3 && d.type === 'spirit' && hash(d.id + 'soul') < .5;
      for (const e of d.effects || []) {
        if (soulMode) { e.soul = true; e.level = Math.max(e.level || 1, 1) > 1 ? e.level : undefined; }
        else e.level = Math.max(e.level || 1, tier);
      }
      for (const k of d.kw || []) k.level = Math.max(k.level || 1, tier);
      if (d.aura) d.aura.level = Math.max(d.aura.level || 1, tier);
    });
  }
})();

// ===== Set «Famiglie e Alleanze» (v21): 24 carte di famiglia (91–94) e 30 bicolore (95–99), 2 per ogni coppia di colori =====
// Branco = BP in più per ogni altro spirito della famiglia · Famiglia = gli altri spiriti della famiglia ricevono BP · Richiamo = costa meno se hai uno spirito della famiglia
// · «Con un altro X in campo» = l'effetto si attiva solo se hai un altro spirito di quella famiglia.
const L3 = (a, b, c) => L(a, b, c);
const PACK = (family, bp = 1000, max = 3) => ({ pack: { family, bp, max } }), FAM = (family, bp = 1000) => ({ aura: { family, bp } }), KIN = (family, n = 1) => ({ kin: { family, n } });
const IF = (family, e) => Object.assign(e, { ifFam: family });
// ROSSO — Draghi
S('r91', 'Cucciolo di Drago Scintilla', 'C', 'Drago', 2, L3([1, 1000], [2, 3000], [4, 5000]), [], KIN('Drago'));
S('r92', 'Drago Alfa Pyrrak', 'R', 'Drago', 5, L3([1, 5000], [3, 7000], [5, 10000]), [IF('Drago', E('attack', [destroy(3000)]))], PACK('Drago'));
S('r93', 'Sciamano dei Draghi', 'C', 'Guerriero', 3, L3([1, 2000], [3, 4000], [5, 6000]), [], FAM('Drago'));
S('r94', 'Drago dello Stormo Ardente', 'R', 'Drago', 4, L3([1, 4000], [3, 6000], [5, 9000]), [IF('Drago', E('summon', [destroy(4000)]))], KIN('Drago'));
// VIOLA — Spettri, Non morti, Demoni
S('p91', 'Spettro Gemente', 'C', 'Spettro', 2, L3([1, 1000], [2, 3000], [4, 4000]), [], KIN('Spettro'));
S('p92', 'Legione dei Dannati', 'R', 'Non morto', 5, L3([1, 4000], [3, 7000], [5, 9000]), [IF('Non morto', E('attack', [shoot(1)]))], PACK('Non morto'));
S('p93', 'Evocatrice di Spettri', 'C', 'Spettro', 3, L3([1, 2000], [3, 4000], [5, 6000]), [], FAM('Spettro'));
S('p94', 'Principe Demone Vaal', 'R', 'Demone', 5, L3([1, 5000], [3, 7000], [5, 10000]), [IF('Demone', E('summon', [shoot(2)])), E('destroyed', [draw(1)])]);
// VERDE — Bestie e Insetti
S('g91', 'Lupacchiotto del Branco', 'C', 'Bestia', 2, L3([1, 2000], [2, 3000], [4, 5000]), [], PACK('Bestia', 1000, 2));
S('g92', 'Capobranco Fendivento', 'R', 'Bestia', 5, L3([1, 5000], [3, 7000], [5, 10000]), [IF('Bestia', E('attack', [exhaust(1)]))], FAM('Bestia'));
S('g93', 'Regina dello Sciame', 'R', 'Insetto', 4, L3([1, 3000], [3, 5000], [5, 8000]), [IF('Insetto', E('summon', [charge(1)]))], PACK('Insetto'));
S('g94', 'Larva Operaia', 'C', 'Insetto', 1, L3([1, 1000], [2, 2000], [3, 3000]), [], KIN('Insetto'));
// BIANCO — Macchine
S('w91', 'Ingranaggio Vivente', 'C', 'Macchina', 2, L3([1, 2000], [2, 3000], [4, 5000]), [], KIN('Macchina'));
S('w92', 'Fortezza Meccanica Atlas', 'R', 'Macchina', 6, L3([1, 6000], [3, 9000], [5, 12000]), [E('block', [boostSelf(2000)])], FAM('Macchina'));
S('w93', 'Automa Gemello', 'C', 'Macchina', 3, L3([1, 3000], [3, 5000], [5, 7000]), [], PACK('Macchina', 1000, 2));
S('w94', 'Officina Celeste', 'R', 'Macchina', 4, L3([1, 4000], [3, 6000], [5, 8000]), [IF('Macchina', E('summon', [bounce(3)]))], KIN('Macchina'));
// GIALLO — Angeli
S('y91', 'Cherubino Messaggero', 'C', 'Angelo', 2, L3([1, 1000], [2, 3000], [4, 4000]), [IF('Angelo', E('summon', [draw(1)]))]);
S('y92', 'Arcangelo del Coro', 'R', 'Angelo', 6, L3([1, 5000], [3, 8000], [5, 11000]), [E('summon', [heal(1)])], FAM('Angelo'));
S('y93', 'Schiera Alata', 'C', 'Angelo', 3, L3([1, 2000], [3, 4000], [5, 6000]), [], PACK('Angelo'));
S('y94', 'Fenice Sacra Lumen', 'R', 'Uccello sacro', 5, L3([1, 4000], [3, 7000], [5, 9000]), [E('attack', [draw(1)])], KIN('Angelo', 2));
// BLU — Pirati e Abissali
S('b91', 'Mozzo Pirata', 'C', 'Pirata', 2, L3([1, 2000], [2, 3000], [4, 4000]), [], KIN('Pirata'));
S('b92', 'Ammiraglio Rask', 'R', 'Pirata', 5, L3([1, 5000], [3, 7000], [5, 9000]), [IF('Pirata', E('attack', [mill(2)]))], FAM('Pirata'));
S('b93', 'Banco degli Abissi', 'C', 'Abissale', 3, L3([1, 2000], [3, 4000], [5, 6000]), [], PACK('Abissale'));
S('b94', 'Leviatano Richiamato', 'R', 'Abissale', 6, L3([1, 6000], [3, 9000], [5, 12000]), [IF('Abissale', E('summon', [weaken(3000)]))], KIN('Abissale', 2));
// BICOLORE — per ogni coppia una carta con il primo colore e una con il secondo
S2('r95', 'Drago Spettrale Cinereo', 'C', 'Drago', 3, 'purple', L3([1, 3000], [3, 5000], [5, 7000]), [E('summon', [shoot(1)])]);
S2('r96', 'Drago delle Radici', 'R', 'Drago', 5, 'green', L3([1, 5000], [3, 7000], [5, 10000]), [E('summon', [charge(1)]), E('attack', [destroy(4000)], { level: 2 })]);
S2('r97', 'Paladino Fiammeggiante', 'C', 'Guerriero', 3, 'white', L3([1, 3000], [3, 5000], [5, 7000]), [], KW(armor(['purple'])));
S2('r98', 'Drago Solare Helion', 'R', 'Drago', 5, 'yellow', L3([1, 5000], [3, 7000], [5, 10000]), [E('attack', [destroy(4000)]), E('destroyed', [draw(1)])]);
S2('r99', 'Drago del Vapore', 'C', 'Drago', 3, 'blue', L3([1, 3000], [3, 5000], [5, 7000]), [E('attack', [mill(1)], { level: 2 })]);
S2('p95', 'Demone Ardente', 'C', 'Demone', 3, 'red', L3([1, 3000], [3, 5000], [5, 7000]), [E('destroyed', [destroy(2000)])]);
S2('p96', 'Strega della Palude', 'R', 'Spettro', 4, 'green', L3([1, 4000], [3, 6000], [5, 8000]), [E('summon', [shoot(1)]), E('attack', [exhaust(1)], { level: 2 })]);
S2('p97', 'Cavaliere Caduto', 'C', 'Non morto', 3, 'white', L3([1, 3000], [3, 5000], [5, 7000]), [E('block', [boostSelf(2000)])]);
S2('p98', 'Angelo Caduto Nihel', 'R', 'Angelo', 5, 'yellow', L3([1, 4000], [3, 7000], [5, 9000]), [E('summon', [shoot(2)]), E('destroyed', [heal(1)])]);
S2('p99', 'Spettro degli Abissi', 'C', 'Spettro', 2, 'blue', L3([1, 2000], [2, 3000], [4, 5000]), [E('attack', [mill(1)])]);
S2('g95', 'Bestia Vulcanica', 'C', 'Bestia', 3, 'red', L3([1, 3000], [3, 5000], [5, 7000]), [E('attack', [boostSelf(2000)])]);
S2('g96', 'Mantide Velenosa', 'R', 'Insetto', 4, 'purple', L3([1, 4000], [3, 6000], [5, 8000]), [E('attack', [shoot(1)])], PACK('Insetto', 1000, 2));
S2('g97', 'Cervo Corazzato', 'C', 'Bestia', 3, 'white', L3([1, 3000], [3, 5000], [5, 7000]), [], KW(armor(['red'])));
S2('g98', 'Fata dei Germogli', 'R', 'Fata', 4, 'yellow', L3([1, 3000], [3, 5000], [5, 8000]), [E('summon', [charge(1)]), E('summon', [draw(1)], { level: 2 })]);
S2('g99', 'Tartaruga delle Maree', 'C', 'Bestia', 3, 'blue', L3([1, 3000], [3, 5000], [5, 7000]), [E('block', [exhaust(1)])]);
S2('w95', 'Automa Lanciafiamme', 'C', 'Macchina', 3, 'red', L3([1, 3000], [3, 5000], [5, 7000]), [E('summon', [destroy(2000)])]);
S2('w96', 'Golem Sepolcrale', 'R', 'Golem', 5, 'purple', L3([1, 5000], [3, 7000], [5, 10000]), [E('destroyed', [shoot(1)])], KW(armor(['red', 'green'])));
S2('w97', 'Macchina Silvestre', 'C', 'Macchina', 3, 'green', L3([1, 3000], [3, 5000], [5, 7000]), [E('attack', [exhaust(1)], { level: 2 })]);
S2('w98', 'Sentinella Radiante', 'R', 'Macchina', 5, 'yellow', L3([1, 5000], [3, 7000], [5, 10000]), [E('block', [boostSelf(3000)]), E('summon', [heal(1)])]);
S2('w99', "Sottomarino d'Acciaio", 'C', 'Macchina', 3, 'blue', L3([1, 3000], [3, 5000], [5, 7000]), [E('summon', [bounce(2)], { level: 2 })]);
S2('y95', 'Grifone del Sole', 'C', 'Bestia alata', 3, 'red', L3([1, 3000], [3, 5000], [5, 7000]), [E('attack', [destroy(2000)], { level: 2 })]);
S2('y96', 'Sacerdotessa Eclissata', 'R', 'Angelo', 4, 'purple', L3([1, 3000], [3, 6000], [5, 8000]), [E('summon', [draw(1)]), E('summon', [shoot(1)], { level: 2 })]);
S2('y97', 'Fata del Raccolto', 'C', 'Fata', 2, 'green', L3([1, 2000], [2, 3000], [4, 5000]), [E('summon', [draw(1)], { level: 2 })]);
S2('y98', 'Custode della Luce', 'R', 'Angelo', 5, 'white', L3([1, 5000], [3, 7000], [5, 10000]), [E('block', [boostSelf(2000)])], KW(armor(['purple', 'blue'])));
S2('y99', 'Stella Marina Celeste', 'C', 'Fata', 3, 'blue', L3([1, 3000], [3, 5000], [5, 7000]), [E('attack', [draw(1)], { level: 2 })]);
S2('b95', 'Pirata Incendiario', 'C', 'Pirata', 3, 'red', L3([1, 3000], [3, 5000], [5, 7000]), [E('attack', [destroy(2000)], { level: 2 })]);
S2('b96', 'Kraken degli Spettri', 'R', 'Abissale', 6, 'purple', L3([1, 6000], [3, 8000], [5, 11000]), [E('summon', [weaken(3000)]), E('attack', [shoot(1)])]);
S2('b97', 'Serpente delle Alghe', 'C', 'Abissale', 3, 'green', L3([1, 3000], [3, 5000], [5, 7000]), [E('summon', [exhaust(1)])]);
S2('b98', 'Corazzata degli Abissi', 'R', 'Macchina', 5, 'white', L3([1, 5000], [3, 7000], [5, 10000]), [E('attack', [mill(2)])], KW(armor(['red', 'green'])));
S2('b99', 'Medusa Luminosa', 'C', 'Abissale', 2, 'yellow', L3([1, 2000], [2, 3000], [4, 5000]), [E('summon', [draw(1)], { level: 2 })]);

// Set «Lampo» (75–77): Evocazione Lampo e carte che proteggono le vite, pensate per la modalità Classica a 5 vite
const swift = level => ({ k: 'swift', level });
S('r75', 'Falco di Brace', 'C', 'Bestia alata', 2, L([1, 2000], [3, 4000]), [E('summon', [boostSelf(1000)])], KW(swift()));
S('r76', 'Leone Fulmineo', 'R', 'Bestia alata', 4, L3([1, 4000], [3, 6000], [4, 8000]), [E('summon', [destroy(2000)])], KW(swift()));
M('r77', 'Muro di Fiamme', 'C', 3, [E('flash', [barrier()])]);
S('p75', 'Ombra Repentina', 'C', 'Spettro', 2, L([1, 2000], [3, 4000]), [E('summon', [shoot(1)])], KW(swift()));
S('p76', 'Mietitore Silente', 'R', 'Spettro', 4, L3([1, 4000], [3, 6000], [4, 8000]), [E('block', [shoot(1)])], KW(swift()));
M('p77', 'Patto delle Anime', 'R', 5, [E('main', [heal(1), shoot(1)])]);
S('g75', 'Lepre del Vento', 'C', 'Bestia', 2, L([1, 2000], [2, 4000]), [E('block', [boostSelf(1000)])], KW(swift()));
S('g76', 'Cervo Lesto', 'R', 'Bestia', 4, L3([1, 4000], [3, 6000], [5, 9000]), [E('block', [exhaust(1)])], KW(swift()));
M('g77', 'Linfa Vitale', 'C', 4, [E('main', [heal(1), charge(1)])]);
S('w75', 'Sentinella a Molla', 'C', 'Macchina', 2, L([1, 5000], [3, 7000]), [E('block', [boostSelf(2000)])], KW(swift()));
S('w76', 'Guardiano Meccanico', 'R', 'Macchina', 4, L3([1, 8000], [3, 10000], [5, 13000]), [E('block', [refresh])], KW(swift()));
M('w77', "Scudo d'Acciaio", 'C', 2, [E('flash', [barrier(), draw(1)])]);
S('y75', 'Fata Lampo', 'C', 'Fata', 2, L([1, 3000], [3, 5000]), [E('summon', [draw(1)])], KW(swift()));
S('y76', 'Angelo Custode', 'R', 'Angelo', 4, L3([1, 4000], [3, 6000], [4, 8000]), [E('summon', [heal(1)])], KW(swift()));
M('y77', 'Benedizione Solare', 'R', 5, [E('main', [heal(2)])]);
S('b75', 'Pesce Volante', 'C', 'Abissale', 2, L([1, 3000], [3, 5000]), [E('summon', [bounce(2)])], KW(swift()));
S('b76', 'Squalo Guardiano', 'R', 'Abissale', 4, L3([1, 7000], [3, 9000], [5, 12000]), [E('block', [bounce(3)])], KW(swift()));
M('b77', 'Marea Ristoratrice', 'C', 3, [E('flash', [heal(1), draw(1)])]);

// Set «Assalto» (78 e 80): [Assalto] paga 1 core e lo spirito si ripristina dopo aver attaccato (1/turno), meccanica dell'era Brave
const assault = level => ({ k: 'assault', level });
S('r78', 'Drago Assaltatore', 'C', 'Drago', 3, L([1, 3000], [3, 6000]), [], KW(assault()));
S('r80', 'Berserker di Brace', 'R', 'Guerriero', 5, L3([1, 5000], [3, 8000], [5, 11000]), [E('attack', [destroy(3000)])], KW(assault()));
S('p78', 'Spettro Predatore', 'C', 'Spettro', 3, L([1, 4000], [3, 7000]), [], KW(assault()));
S('p80', 'Cavaliere Dannato', 'R', 'Non morto', 5, L3([1, 6000], [3, 8000], [5, 11000]), [E('attack', [shoot(1)])], KW(assault()));
S('g78', 'Lupo delle Steppe', 'C', 'Bestia', 3, L([1, 4000], [3, 7000]), [], KW(assault()));
S('g80', 'Mantide Lama', 'R', 'Insetto', 4, L3([1, 5000], [3, 7000], [5, 10000]), [E('attack', [exhaust(1)])], KW(assault()));
S('w78', "Carro d'Assalto", 'C', 'Macchina', 2, L([1, 4000], [3, 7000]), [], KW(assault()));
S('w80', 'Valchiria Meccanica', 'R', 'Macchina', 4, L3([1, 7000], [3, 9000], [5, 12000]), [E('attack', [boostSelf(2000)])], KW(assault()));
S('y78', 'Paladino Alato', 'C', 'Angelo', 2, L([1, 5000], [3, 8000]), [], KW(assault()));
S('y80', 'Arcangelo Guerriero', 'R', 'Angelo', 4, L3([1, 6000], [3, 9000], [5, 12000]), [E('attack', [draw(1), boostSelf(2000)])], KW(assault()));
S('b78', 'Pirata Arrembante', 'C', 'Pirata', 3, L([1, 4000], [3, 7000]), [], KW(assault()));
S('b80', 'Capitano Squalo', 'R', 'Pirata', 5, L3([1, 6000], [3, 9000], [5, 12000]), [E('attack', [bounce(3)])], KW(assault()));

// ===== Zodiaco (rarità Z, sopra la X): 12 carte, 2 per colore, massimo 1 copia per mazzo =====
// [Con un altro Zodiaco]: l'effetto si attiva se hai in campo anche un'altra carta Zodiaco
function ZOD(id, sign, glyph) { const d = CARDS[id]; d.rarity = 'Z'; d.sign = sign; d.glyph = glyph; d.family = 'Zodiaco'; d.symbols = { [d.color]: 2 }; d.reduction = { [d.color]: 3 }; d.cost--; d.levels.forEach(l => l.bp += 1000); }
S('r101', 'Ariete Ardente Krion', 'X', 'Zodiaco', 5, L3([1, 6000], [3, 9000], [5, 12000]), [E('summon', [destroy(4000)]), IF('Zodiaco', E('attack', [destroy(5000)]))], KW(clash())); ZOD('r101', 'Ariete', '♈');
S('r102', 'Leone Solare Rhegal', 'X', 'Zodiaco', 7, L3([1, 8000], [3, 12000], [5, 15000]), [E('attack', [destroy(6000)]), IF('Zodiaco', E('attack', [boostSelf(3000)]))]); ZOD('r102', 'Leone', '♌');
S('p101', 'Scorpione Velenoso Skorr', 'X', 'Zodiaco', 5, L3([1, 5000], [3, 8000], [5, 11000]), [E('attack', [shoot(1)]), IF('Zodiaco', E('destroyed', [shoot(2)]))]); ZOD('p101', 'Scorpione', '♏');
S('p102', 'Capricorno degli Inferi Kaprax', 'X', 'Zodiaco', 6, L3([1, 6000], [3, 9000], [5, 12000]), [E('summon', [revive(4)]), IF('Zodiaco', E('attack', [shoot(1)]))]); ZOD('p102', 'Capricorno', '♑');
S('g101', 'Toro di Smeraldo Tauron', 'X', 'Zodiaco', 6, L3([1, 7000], [3, 10000], [5, 14000]), [E('summon', [charge(2)]), IF('Zodiaco', E('attack', [exhaust(2)]))]); ZOD('g101', 'Toro', '♉');
S('g102', 'Vergine dei Raccolti Virel', 'X', 'Zodiaco', 5, L3([1, 5000], [3, 7000], [5, 10000]), [E('summon', [heal(1), charge(1)]), IF('Zodiaco', E('turnStart', [charge(1)]))]); ZOD('g102', 'Vergine', '♍');
S('w101', "Bilancia d'Argento Libris", 'X', 'Zodiaco', 5, L3([1, 6000], [3, 9000], [5, 12000]), [E('block', [refresh]), IF('Zodiaco', E('block', [boostSelf(3000)]))], KW(armor(['red', 'purple', 'green', 'yellow', 'blue']))); ZOD('w101', 'Bilancia', '♎');
S('w102', 'Acquario dei Ghiacci Aquor', 'X', 'Zodiaco', 6, L3([1, 7000], [3, 10000], [5, 13000]), [E('attack', [exhaust(2)]), IF('Zodiaco', E('summon', [exhaust(1)]))]); ZOD('w102', 'Acquario', '♒');
S('y101', 'Sagittario Celeste Saghir', 'X', 'Zodiaco', 6, L3([1, 6000], [3, 9000], [5, 12000]), [E('summon', [draw(2)]), E('attack', [destroy(5000)]), IF('Zodiaco', E('summon', [heal(1)]))]); ZOD('y101', 'Sagittario', '♐');
S('y102', 'Gemelli Stellari Dioskar', 'X', 'Zodiaco', 5, L3([1, 5000], [3, 8000], [5, 11000]), [E('attack', [draw(1), weaken(3000)]), IF('Zodiaco', E('attack', [{ do: 'boost', target: 'all', bp: 2000 }]))]); ZOD('y102', 'Gemelli', '♊');
S('b101', "Pesci dell'Abisso Ichtar", 'X', 'Zodiaco', 5, L3([1, 5000], [3, 8000], [5, 11000]), [E('attack', [bounce(4)]), IF('Zodiaco', E('summon', [draw(1)]))]); ZOD('b101', 'Pesci', '♓');
S('b102', 'Cancro Corazzato Karkin', 'X', 'Zodiaco', 6, L3([1, 7000], [3, 10000], [5, 13000]), [E('block', [bounce(5)]), IF('Zodiaco', E('attack', [mill(3)]))], KW(armor(['purple', 'red']))); ZOD('b102', 'Cancro', '♋');

// Atto II: carte chiave di Selene (Blu/Giallo) e Dario (Viola/Rosso)
S2('b79', 'Balena delle Memorie', 'X', 'Abissale', 6, 'yellow', L3([1, 6000], [3, 9000], [5, 12000]), [E('summon', [draw(2)]), E('attack', [weaken(3000)], { level: 2 })]); KEY('b79', 'selene');
M('y79', 'Pagina Ritrovata', 'X', 3, [E('main', [revive(6), draw(1)])]); CARDS.y79.colors = ['yellow', 'blue']; KEY('y79', 'selene');
S2('p79', "Drago dell'Eclissi Antica", 'X', 'Drago', 7, 'red', L3([1, 8000], [3, 11000], [5, 14000]), [E('summon', [shoot(2)]), E('attack', [destroy(5000)], { level: 2 })]); KEY('p79', 'dario');
S2('r79', 'Corona del Primo Portatore', 'X', 'Arma', 3, 'purple', L3([1, 2000], [3, 4000], [5, 5000]), [], { brave: { minCost: 3, bp: 3000, kw: [clash()], effects: [E('attack', [shoot(1)])] } }); KEY('r79', 'dario');

// ritocchi delle nuove carte gialle (più deboli delle altre nelle simulazioni)
for (const [id, k] of Object.entries({ y91: 1, y92: 1, y94: 1, y96: 1, y98: 1, y93: 2, y95: 2, y97: 2, y99: 2 })) for (const l of CARDS[id].levels) l.bp += k * 1000;

// ===== Set «Contrasti» (v23.9, 103–110): rimozione dei Nexus, effetti contro un colore, reazioni all'avversario, condizioni e combo tra colori =====
// e.if = condizione: { foe: colore } l'avversario ha una carta di quel colore · { ally: colore } hai un altro spirito di quel colore
// { my: n } hai almeno n spiriti · { life: n } hai n vite o meno · { hand: n } hai n carte o meno in mano
// trigger di reazione: foeSummon, foeMagic, foeAttack (di base 1 volta per turno, perTurn per cambiarlo)
const IFC = (cond, e) => Object.assign(e, { if: cond });
const smashNx = { do: 'smashNexus' }, bounceNx = { do: 'bounceNexus' }, sealNx = { do: 'sealNexus' };
const BRV = (minCost, bp, effects, kw) => ({ brave: { minCost, bp, effects, ...(kw ? { kw } : {}) } });
// ROSSO — attacco: distrugge quando attacca; forte contro verde e bianco; combo con il bianco
S('r103', 'Drago Bruciaboschi', 'C', 'Drago', 3, L3([1, 3000], [3, 5000], [5, 7000]), [IFC({ foe: 'green' }, E('attack', [destroy(4000)]))]);
S('r104', 'Lupo Spezzascudi', 'C', 'Bestia', 2, L3([1, 2000], [2, 4000], [4, 5000]), [IFC({ foe: 'white' }, E('attack', [exhaust(1)]))]);
S('r105', 'Viverna Demolitrice', 'R', 'Drago', 4, L3([1, 4000], [3, 6000], [5, 9000]), [E('summon', [smashNx]), E('attack', [destroy(3000)], { level: 2 })]);
S('r106', 'Martello di Brace', 'R', 'Arma', 3, L3([1, 2000], [3, 4000], [5, 5000]), [], BRV(3, 2000, [E('attack', [smashNx])]));
S('r107', 'Guerriera della Carica', 'R', 'Guerriero', 4, L3([1, 4000], [3, 6000], [5, 8000]), [E('attack', [destroy(4000)]), IFC({ ally: 'white' }, E('attack', [refresh], { level: 2 }))]);
S('r108', 'Drago della Rivalsa', 'C', 'Drago', 3, L3([1, 3000], [3, 5000], [5, 7000]), [IFC({ life: 3 }, E('attack', [boostSelf(3000), destroy(2000)]))]);
S('r109', 'Drago Sentinella Rubra', 'R', 'Drago', 5, L3([1, 5000], [3, 7000], [5, 10000]), [E('foeSummon', [destroy(3000)], { level: 2 }), E('attack', [boostSelf(2000)])]);
M('r110', 'Pioggia di Meteore', 'R', 4, [E('main', [destroy(4000)]), IFC({ foe: 'white' }, E('main', [destroy(3000)]))]);
// VIOLA — rimozione: toglie core; forte contro giallo e verde; combo con il blu
S('p103', 'Spettro Spegnisole', 'C', 'Spettro', 2, L3([1, 2000], [2, 3000], [4, 5000]), [IFC({ foe: 'yellow' }, E('summon', [shoot(1)]))]);
S('p104', 'Demone Divoraradici', 'C', 'Demone', 3, L3([1, 3000], [3, 5000], [5, 7000]), [IFC({ foe: 'green' }, E('attack', [shoot(2)]))]);
M('p105', 'Sigillo del Crepuscolo', 'C', 2, [E('main', [sealNx, draw(1)])]);
S('p106', 'Mietitore Vendicativo', 'R', 'Non morto', 4, L3([1, 4000], [3, 6000], [5, 8000]), [E('foeMagic', [shoot(1)]), E('destroyed', [revive(3)], { level: 2 })]);
S('p107', 'Strega dei Patti', 'R', 'Spettro', 4, L3([1, 3000], [3, 5000], [5, 8000]), [E('summon', [revive(4)]), IFC({ ally: 'blue' }, E('summon', [draw(1), mill(1)]))]);
S('p108', "Lich dell'Ultima Ora", 'R', 'Non morto', 5, L3([1, 5000], [3, 7000], [5, 10000]), [IFC({ life: 3 }, E('turnStart', [raise(3)], { level: 2 })), E('attack', [shoot(1)])]);
S('p109', 'Ombra Famelica', 'C', 'Spettro', 3, L3([1, 3000], [3, 4000], [5, 6000]), [E('foeSummon', [shoot(1)], { level: 2 })]);
S('p110', 'Lama dei Lamenti', 'C', 'Arma', 2, L3([1, 1000], [2, 3000], [4, 4000]), [], BRV(2, 2000, [IFC({ my: 3 }, E('attack', [shoot(1)]))]));
// VERDE — core extra; forte contro blu e viola; combo con il giallo
S('g103', 'Cervo Assorbiacque', 'C', 'Bestia', 3, L3([1, 3000], [3, 5000], [5, 7000]), [IFC({ foe: 'blue' }, E('attack', [exhaust(1)]))]);
S('g104', 'Treant Purificatore', 'C', 'Pianta', 3, L3([1, 3000], [3, 5000], [5, 7000]), [IFC({ foe: 'purple' }, E('summon', [charge(2)]))]);
S('g105', 'Rinoceronte Sfondamura', 'R', 'Bestia', 5, L3([1, 5000], [3, 7000], [5, 10000]), [E('attack', [smashNx]), E('attack', [exhaust(1)], { level: 2 })]);
S('g106', 'Corno della Foresta', 'R', 'Arma', 3, L3([1, 2000], [3, 4000], [5, 5000]), [], BRV(3, 3000, [IFC({ ally: 'yellow' }, E('attack', [charge(1), draw(1)]))]));
S('g107', 'Mantide Sentinella', 'C', 'Insetto', 2, L3([1, 2000], [2, 3000], [4, 5000]), [E('foeMagic', [charge(1)])]);
S('g108', 'Fata del Raccolto Abbondante', 'R', 'Fata', 4, L3([1, 3000], [3, 6000], [5, 8000]), [IFC({ my: 3 }, E('turnStart', [charge(1)])), IFC({ hand: 1 }, E('summon', [draw(2)]))]);
S('g109', 'Orso Guardaboschi', 'C', 'Bestia', 4, L3([1, 4000], [3, 6000], [5, 8000]), [E('foeSummon', [exhaust(1)], { level: 2 })]);
M('g110', 'Radici Soffocanti', 'C', 2, [E('flash', [exhaust(1)]), IFC({ foe: 'blue' }, E('flash', [exhaust(1)]))]);
// BIANCO — difesa: si ripristina dopo il blocco; forte contro rosso e viola; combo con il rosso
S('w103', 'Paladino Paraflamme', 'C', 'Guerriero', 3, L3([1, 3000], [3, 5000], [5, 7000]), [IFC({ foe: 'red' }, E('block', [boostSelf(3000), refresh]))]);
S('w104', 'Golem Antimalia', 'C', 'Golem', 3, L3([1, 3000], [3, 5000], [5, 7000]), [IFC({ foe: 'purple' }, E('block', [refresh]))], KW(armor(['purple'])));
M('w105', 'Campana del Silenzio', 'C', 2, [E('flash', [sealNx, boost(2000)])]);
S('w106', 'Bastione Riflettente', 'R', 'Golem', 5, L3([1, 5000], [3, 8000], [5, 11000]), [E('block', [refresh]), IFC({ ally: 'red' }, E('block', [destroy(3000)], { level: 2 }))]);
S('w107', 'Angelo della Tregua', 'R', 'Angelo', 4, L3([1, 4000], [3, 6000], [5, 8000]), [E('foeAttack', [boost(2000)], { perTurn: 2 }), E('block', [heal(1)], { level: 2 })]);
S('w108', 'Sentinella Ultima', 'C', 'Macchina', 2, L3([1, 2000], [2, 4000], [4, 5000]), [IFC({ life: 3 }, E('block', [boostSelf(3000), refresh]))]);
S('w109', 'Valchiria Scudiera', 'C', 'Angelo', 3, L3([1, 3000], [3, 5000], [5, 7000]), [IFC({ ally: 'red' }, E('block', [rally()]))]);
S('w110', 'Scudo di Luce Pura', 'C', 'Arma', 2, L3([1, 1000], [2, 3000], [4, 4000]), [], BRV(2, 2000, [E('block', [refresh])]));
// GIALLO — magie, pesca e cure; forte contro viola e blu; combo con verde e rosso
S('y103', "Sacerdotessa dell'Alba", 'C', 'Angelo', 2, L3([1, 2000], [2, 3000], [4, 5000]), [IFC({ foe: 'purple' }, E('summon', [heal(1)]))]);
S('y104', 'Fenice Abbagliante', 'C', 'Uccello sacro', 3, L3([1, 3000], [3, 5000], [5, 7000]), [IFC({ foe: 'blue' }, E('attack', [boostSelf(3000), draw(1)]))]);
M('y105', 'Luce che Dissolve', 'C', 3, [E('main', [smashNx]), IFC({ life: 3 }, E('main', [heal(1)]))]);
S('y106', 'Profetessa della Biblioteca', 'R', 'Fata', 4, L3([1, 3000], [3, 6000], [5, 8000]), [E('foeMagic', [draw(1)]), IFC({ ally: 'green' }, E('summon', [charge(1)]))]);
S('y107', 'Arcangelo dei Riflessi', 'R', 'Angelo', 5, L3([1, 5000], [3, 7000], [5, 10000]), [E('foeSummon', [draw(1)]), IFC({ my: 3 }, E('attack', [destroy(4000)], { level: 2 }))]);
S('y108', 'Pulcino Coraggioso', 'C', 'Uccello sacro', 2, L3([1, 2000], [2, 3000], [4, 5000]), [IFC({ hand: 1 }, E('attack', [draw(1)]))]);
S('y109', 'Paladina Solare', 'C', 'Angelo', 3, L3([1, 3000], [3, 5000], [5, 7000]), [IFC({ ally: 'red' }, E('summon', [grant('double')]))]);
S('y110', 'Aureola del Giudizio', 'R', 'Arma', 3, L3([1, 2000], [3, 4000], [5, 5000]), [], BRV(3, 2000, [E('attack', [sealNx, draw(1)])]));
// BLU — pesca, macina e indebolisce; rimanda in mano i Nexus; forte contro rosso e bianco; combo con il viola
S('b103', 'Leviatano Spegnifuoco', 'C', 'Abissale', 3, L3([1, 3000], [3, 5000], [5, 7000]), [IFC({ foe: 'red' }, E('attack', [weaken(3000)]))]);
S('b104', 'Kraken Scardinatore', 'C', 'Abissale', 3, L3([1, 3000], [3, 5000], [5, 7000]), [IFC({ foe: 'white' }, E('attack', [bounce(3)]))]);
M('b105', 'Maremoto sui Bastioni', 'C', 3, [E('main', [bounceNx, draw(1)])]);
S('b106', 'Squalo Divoranexus', 'R', 'Abissale', 4, L3([1, 4000], [3, 6000], [5, 9000]), [E('summon', [bounceNx]), E('attack', [mill(2)], { level: 2 })]);
S('b107', 'Sirena del Contrattacco', 'R', 'Fata', 4, L3([1, 4000], [3, 6000], [5, 8000]), [E('foeAttack', [weaken(2000)]), IFC({ ally: 'purple' }, E('summon', [draw(1)]))]);
S('b108', 'Pesce Abissale Lumen', 'C', 'Abissale', 2, L3([1, 2000], [2, 3000], [4, 5000]), [IFC({ hand: 1 }, E('summon', [draw(1)]))]);
S('b109', 'Capitano delle Correnti', 'C', 'Pirata', 3, L3([1, 3000], [3, 5000], [5, 7000]), [IFC({ my: 3 }, E('attack', [mill(2), draw(1)]))]);
S('b110', 'Ancora degli Abissi', 'C', 'Arma', 3, L3([1, 2000], [3, 4000], [5, 5000]), [], BRV(3, 2000, [E('attack', [bounceNx])]));
// ritocchi: le carte più deboli senza abilità ricevono un effetto occasionale (contro un colore o con una condizione)
{
  const COUNTER = { red: ['green', 'white'], purple: ['yellow', 'green'], green: ['blue', 'purple'], white: ['red', 'purple'], yellow: ['purple', 'blue'], blue: ['red', 'white'] };
  const ROLE = { red: c => E('attack', [destroy(3000)], { if: c }), purple: c => E('attack', [shoot(1)], { if: c }), green: c => E('summon', [charge(1)], { if: c }),
    white: c => E('block', [refresh], { if: c }), yellow: c => E('summon', [draw(1)], { if: c }), blue: c => E('attack', [weaken(2000)], { if: c }) };
  const weak = ['r01', 'r04', 'p22', 'g04', 'g22', 'w04', 'w22', 'y04', 'y22', 'b04', 'b22', 'r22'];
  weak.forEach((id, i) => { const d = CARDS[id]; if (!d || d.type !== 'spirit' || (d.effects || []).length) return;
    const c = i % 2 ? { foe: COUNTER[d.color][i % 4 < 2 ? 0 : 1] } : { my: 3 }; d.effects = [ROLE[d.color](c)]; d.retouched = 'v23.9'; });
}

// ===== Bilanciamento per rarità: X-Rare e chiave più forti, comuni e rare un po' più modeste =====
// I parametri sono stati scelti confrontando più varianti con le simulazioni (vedi note nel documento del progetto).
const RARITY_BAL = Object.assign({ xBP: 1, xFx: 1, xTier: true, kExtra: 0, cBP: 0, rBP: 0.5, cFx: 0, xCost: 2, cCost: 1, rCost: 1, colorBP: { red: 500, blue: 1000, white: -1000, yellow: 1000, green: -500 }, colorCost: {}, colorBPC: { red: 3500, blue: -2000, white: 3000, yellow: -500, purple: -1000, green: 1500 }, allCost: 1, cheapCost: 0 },
  (typeof globalThis !== 'undefined' && globalThis.RARITY_VARIANT) || {});
// le carte con Doppio simbolo tolgono già 2 vite: Doppio colpo per loro non serve (il massimo per attacco è 2)
for (const d of Object.values(CARDS)) if (Object.values(d.symbols || {}).reduce((a, b) => a + b, 0) >= 2 && d.kw) d.kw = d.kw.filter(k => k.k !== 'double');
(function applyRarityBalance(B) {
  const big = d => d.rarity === 'X' || d.rarity === 'K';
  // potenzia (s > 0) o riduce (s < 0) i numeri di un'azione di s "passi"
  const tweak = (a, s) => {
    if (!s) return;
    if (a.maxBP != null) a.maxBP = Math.max(1000, a.maxBP + 1000 * s);
    if (a.maxCost != null) a.maxCost = Math.max(1, a.maxCost + s);
    if (a.bp != null) a.bp = Math.max(1000, a.bp + 1000 * s);
    // core extra ed esaurimento non vengono potenziati: rendevano il verde troppo forte
    if (s > 0 && ['coreCharge', 'exhaust'].includes(a.do)) return;
    if (a.n != null && ['coreShoot', 'draw', 'exhaust', 'coreCharge', 'heal', 'mill'].includes(a.do)) a.n = Math.max(1, a.n + (s > 0 ? Math.ceil(s / 2) : -1 * (a.n > 1 ? 1 : 0)));
  };
  const fx = (d, s) => { for (const e of d.effects || []) for (const a of e.actions) tweak(a, s); if (d.brave) for (const e of d.brave.effects || []) for (const a of e.actions) tweak(a, s); };
  const bp = (d, add) => { if (!add) return; if (d.levels) for (const l of d.levels) if (l.bp != null) l.bp = Math.max(1000, l.bp + add); if (d.brave) d.brave.bp = Math.max(1000, d.brave.bp + add); if (d.aura) d.aura.bp = Math.max(1000, d.aura.bp + add / 2); };
  for (const d of Object.values(CARDS)) {
    if (big(d)) {
      const k = d.rarity === 'K' ? B.kExtra : 0;
      bp(d, (B.xBP + k) * 1000); fx(d, B.xFx + k);
      if (B.xCost && d.cost >= 4) d.cost = Math.max(3, d.cost - B.xCost);
      // la riduzione non deve portare il costo sotto 2
      for (const c in d.reduction || {}) d.reduction[c] = Math.min(d.reduction[c], Math.max(1, d.cost - 2));
      // abilità delle X-Rare e chiave attive prima: al massimo LV2 (la prima già al LV1), il Soul Core resta un extra
      if (B.xTier && d.type !== 'magic') {
        (d.effects || []).forEach((e, i) => { if (e.soul && i > 0) return; e.soul = undefined; e.level = i === 0 ? undefined : Math.min(e.level || 1, 2); });
        for (const kw of d.kw || []) kw.level = undefined;
        if (d.aura) d.aura.level = undefined;
        if (d.tier) d.tier = Math.min(d.tier, 2);
      }
    } else if (d.rarity === 'C') { bp(d, B.cBP * 1000); fx(d, B.cFx); if (B.cCost && d.cost <= 3 && d.type === 'spirit' && !d.brave) d.cost += B.cCost; }
    else if (d.rarity === 'R') { bp(d, B.rBP * 1000); if (B.rCost && d.cost >= 4 && d.type !== 'nexus') d.cost -= B.rCost; }
  }
  // costo extra per tutti gli spiriti e i Brave (rallenta le partite); le riduzioni restano uguali
  if (B.allCost || B.cheapCost) for (const d of Object.values(CARDS)) if (d.type === 'spirit' || d.type === 'brave') { d.cost += (B.allCost || 0) + (d.cost <= 3 ? B.cheapCost || 0 : 0); }
  // ritocchi per colore: BP in più agli spiriti e ai Brave, costo ridotto agli spiriti da 4 in su
  for (const d of Object.values(CARDS)) {
    const add = ((B.colorBP || {})[d.color] || 0) + (d.rarity === 'C' ? (B.colorBPC || {})[d.color] || 0 : 0), cc = (B.colorCost || {})[d.color] || 0;
    if (add) bp(d, add);
    if (cc && d.type === 'spirit' && !d.brave && d.cost >= 4) d.cost = Math.max(3, d.cost - cc);
  }
})(RARITY_BAL);

// ===== Ritocchi carta per carta trovati con le simulazioni: bp = migliaia di BP, cost = variazione di costo, fx = passi sugli effetti =====
const CARD_TUNE = (typeof globalThis !== 'undefined' && globalThis.CARD_TUNE_OVERRIDE) || {"g12":{"bp":-2,"cost":1},"g30":{"bp":-1,"cost":1},"p61":{"bp":-1},"g31":{"bp":-1,"cost":1,"fx":-1},"w82":{"cost":-1,"fx":1},"w84":{"cost":-1,"fx":1},"y84":{"fx":1,"cost":1},"b23":{"bp":1},"b20":{"bp":1},"b19":{"bp":1},"b06":{"bp":2},"y34":{"bp":1},"b57":{"bp":1},"b25":{"bp":1},"b32":{"bp":2},"w55":{"bp":2},"b82":{"bp":2,"cost":-1,"fx":1},"b41":{"bp":2},"b03":{"bp":2},"b40":{"bp":1},"b56":{"bp":1},"b42":{"bp":2},"r84":{"bp":2,"cost":-1},"b38":{"bp":1},"b30":{"bp":1},"b52":{"bp":2,"cost":-1},"y25":{"bp":2,"cost":-1},"b27":{"bp":2},"r42":{"bp":2,"cost":-1},"p56":{"bp":-1},"b54":{"bp":1},"y82":{"cost":-1,"fx":1},"w56":{"bp":2,"cost":-1},"w10":{"cost":-1},"g82":{"bp":2,"cost":-1,"fx":1},"w64":{"bp":2,"cost":-1},"w26":{"bp":1,"cost":-1},"g81":{"bp":-2,"cost":1,"fx":-1},"g60":{"bp":-1},"p84":{"cost":-1},"b59":{"bp":1},"b35":{"bp":1},"y60":{"bp":1},"y74":{"cost":2,"fx":-1},"y36":{"bp":-2,"cost":1},"g74":{"cost":-2,"lv":-2},"b72":{"cost":-2,"lv":-2},"b74":{"cost":-2,"fx":2,"lv":-2},"w18":{"cost":-2,"fx":1,"lv":-2},"w83":{"bp":-2},"w72":{"cost":-2,"lv":-2,"fx":1},"w57":{"bp":2},"r72":{"cost":-2,"lv":-2},"w17":{"cost":-2,"fx":1,"lv":-1},"r17":{"cost":-2,"lv":-1,"fx":1},"w67":{"bp":2,"cost":-1},"r82":{"bp":2,"cost":-1,"fx":1},"w49":{"fx":2,"cost":-1,"lv":-2},"r71":{"cost":-2,"lv":-2,"fx":2},"w74":{"cost":-2,"fx":2,"lv":-2},"w73":{"cost":-2,"fx":1,"lv":-2},"w50":{"fx":2,"cost":-1,"lv":-2},"r74":{"cost":-2,"fx":2,"lv":-2},"w62":{"cost":-1,"bp":1},"w71":{"cost":-2,"fx":2,"lv":-2},"w54":{"bp":2,"cost":-1},"y63":{"bp":-2,"cost":1,"fx":-1},"p70":{"cost":-2,"lv":-2},"p74":{"fx":-1,"cost":2},"g50":{"cost":-2,"lv":-2,"fx":1},"w66":{"bp":1},"r10":{"bp":1},"r73":{"cost":-2,"fx":1,"lv":-1},"b18":{"fx":1,"cost":-1,"lv":-1},"g70":{"cost":-2,"lv":-2,"fx":1},"b71":{"cost":-2,"fx":1,"lv":-2},"b17":{"fx":2,"cost":-1,"lv":-1},"b73":{"cost":-2,"fx":1,"lv":-1},"b66":{"bp":1,"cost":-1},"w52":{"bp":1,"cost":-1},"b49":{"fx":1,"cost":-1,"lv":-2},"p07":{"bp":-1},"g17":{"cost":-2,"fx":-1,"lv":-1},"g49":{"cost":-2,"lv":-2,"fx":2},"g73":{"cost":-2,"fx":1,"lv":-1},"g71":{"cost":-2,"lv":-2,"fx":2},"r50":{"cost":-2,"fx":2,"lv":-1},"p82":{"cost":-1,"fx":-1},"r49":{"cost":-2,"lv":-2,"fx":1},"b50":{"fx":2,"cost":-1,"lv":-2},"b70":{"cost":-1,"lv":-2},"r70":{"cost":-2,"lv":-2},"w70":{"cost":-1,"lv":-2,"fx":1},"g64":{"bp":-2},"p63":{"bp":-2,"cost":1},"g38":{"bp":-2},"p64":{"bp":-2,"cost":1},"p37":{"bp":-2},"p12":{"bp":-2},"p36":{"bp":-2,"cost":1},"p81":{"bp":-2,"cost":1},"g37":{"bp":-1},"p11":{"bp":-2},"g36":{"bp":-1},"p83":{"bp":-2,"cost":1},"g72":{"fx":-1,"cost":1},"y64":{"bp":-2},"p50":{"fx":-1,"cost":2},"p72":{"fx":-1,"cost":2},"p17":{"fx":-1,"cost":1},"p60":{"bp":-1},"r03":{"bp":2,"cost":-1},"w27":{"bp":2,"cost":-1},"w34":{"bp":2},"w42":{"bp":1},"w02":{"bp":2},"w58":{"bp":1},"w53":{"bp":1},"w29":{"bp":1},"r35":{"bp":1},"w28":{"bp":2},"w06":{"bp":1},"w07":{"bp":1},"w21":{"bp":2},"w05":{"bp":2,"cost":-1},"w59":{"bp":1},"w35":{"bp":1},"w24":{"bp":2},"r24":{"bp":1},"w08":{"bp":1},"w25":{"bp":2},"w22":{"bp":2},"w04":{"bp":2},"w51":{"bp":1},"w23":{"bp":1},"w03":{"bp":1},"w41":{"bp":2},"y49":{"cost":-2,"lv":-2,"fx":2},"w33":{"bp":2},"w20":{"bp":2},"w32":{"bp":2},"r18":{"cost":-1,"lv":-2,"fx":2},"w40":{"bp":2,"cost":-1},"y65":{"bp":1},"y40":{"bp":1},"y71":{"cost":-2,"lv":-2,"fx":2},"y28":{"bp":1},"y17":{"cost":-2,"lv":-2,"fx":2},"y29":{"bp":1},"y70":{"cost":-2,"lv":-2,"fx":1},"r83":{"bp":-2},"y81":{"bp":1},"y04":{"bp":2,"cost":-1},"y26":{"bp":2,"cost":-1,"fx":1},"y20":{"bp":2},"y39":{"bp":1},"y73":{"cost":-2,"lv":-2,"fx":2},"y83":{"bp":-2,"cost":1,"fx":-1},"p65":{"bp":-2},"y55":{"bp":2,"cost":-1},"y06":{"bp":2,"cost":-1,"fx":1},"y53":{"bp":2},"p71":{"cost":-2,"lv":-1},"y24":{"bp":2,"cost":-1},"r06":{"bp":2},"p73":{"cost":-2,"lv":-1},"r27":{"bp":2},"r32":{"bp":1},"g67":{"bp":2,"cost":-1},"p25":{"bp":1},"r21":{"bp":2},"r28":{"bp":1},"y52":{"bp":2,"cost":-1},"r33":{"bp":1},"y27":{"bp":2},"r52":{"bp":2},"w63":{"bp":-1},"y12":{"bp":-1},"w38":{"bp":-2},"y50":{"fx":-1},"w61":{"bp":-1},"y35":{"bp":-1},"g21":{"bp":1},"g32":{"bp":1},"g05":{"bp":1},"g23":{"bp":1},"b02":{"bp":2},"g24":{"bp":1},"b05":{"bp":1},"b28":{"bp":1},"g03":{"bp":1},"g58":{"bp":1},"g59":{"bp":1},"g29":{"bp":1},"g25":{"bp":1},"g20":{"bp":2},"g54":{"bp":1},"g41":{"bp":1},"b53":{"bp":2},"b26":{"bp":1},"g35":{"bp":1},"g57":{"bp":1},"g26":{"bp":1},"g53":{"bp":2},"g06":{"bp":2},"g04":{"bp":1},"g10":{"bp":1},"g42":{"bp":1},"g40":{"bp":1},"g52":{"bp":1},"g28":{"bp":1},"g66":{"bp":1},"g51":{"bp":1},"r05":{"bp":2},"g56":{"bp":2},"g61":{"bp":1},"g18":{"cost":-1,"lv":-2},"w65":{"bp":-2,"cost":1},"r26":{"bp":1},"r25":{"bp":1},"r22":{"bp":1},"r41":{"bp":2},"b62":{"bp":1},"w11":{"bp":-1},"b21":{"bp":2},"p06":{"bp":2},"w19":{"bp":-1},"p42":{"bp":1},"p38":{"bp":-2},"y56":{"bp":1},"y41":{"bp":2},"y67":{"bp":1},"y05":{"bp":2},"r61":{"bp":-1},"y18":{"cost":-2},"p14":{"cost":1,"fx":-1},"p86":{"cost":1,"fx":-1},"y90":{"cost":-1},"p90":{"cost":-1,"fx":1},"y57":{"bp":1},"y19":{"bp":1},"p87":{"cost":-1,"fx":1},"y15":{"cost":-1},"y69":{"cost":-1},"y42":{"bp":1},"y02":{"bp":1},"g89":{"cost":-1},"w85":{"fx":1},"w68":{"fx":1},"y54":{"bp":2},"y22":{"bp":2},"w48":{"cost":-1,"fx":1},"y51":{"bp":2},"y13":{"cost":-1},"g87":{"cost":-1,"fx":1},"y47":{"cost":-1,"fx":1},"y01":{"bp":1},"y33":{"bp":1},"y68":{"fx":1},"y86":{"cost":-1,"fx":1},"g90":{"cost":1},"y62":{"bp":1},"r90":{"cost":-1,"fx":1},"r16":{"cost":-1,"fx":1},"w13":{"cost":-1,"fx":1},"p67":{"bp":1},"y21":{"bp":1},"r87":{"fx":1},"r55":{"bp":1},"g68":{"fx":1},"y03":{"bp":1},"p68":{"fx":1},"r69":{"cost":-1},"y46":{"cost":-1,"fx":1},"b63":{"bp":-1},"w86":{"cost":-1},"w47":{"fx":1},"w89":{"cost":-1},"b60":{"bp":1},"b33":{"bp":1},"b29":{"bp":1},"b10":{"bp":1},"y59":{"bp":1},"w31":{"bp":1}};
(function applyCardTune(T) {
  const step = (a, s) => {
    if (a.maxBP != null) a.maxBP = Math.max(1000, a.maxBP + 1000 * s);
    if (a.maxCost != null) a.maxCost = Math.max(1, a.maxCost + s);
    if (a.bp != null) a.bp = Math.max(1000, a.bp + 1000 * s);
    if (a.n != null) a.n = Math.max(1, a.n + s);
  };
  for (const id in T) {
    const d = CARDS[id], t = T[id]; if (!d) continue;
    if (t.bp) { if (d.levels) for (const l of d.levels) if (l.bp != null) l.bp = Math.max(1000, l.bp + t.bp * 1000); if (d.brave) d.brave.bp = Math.max(1000, d.brave.bp + t.bp * 1000); }
    if (t.cost) { d.cost = Math.max(0, d.cost + t.cost); for (const c in d.reduction || {}) d.reduction[c] = Math.min(d.reduction[c], Math.max(1, d.cost - 1)); }
    if (t.lv && d.levels && d.levels[1]) d.levels[1].core = Math.max(1, d.levels[1].core + t.lv);
    if (t.fx) { for (const e of d.effects || []) for (const a of e.actions) step(a, t.fx); if (d.aura) d.aura.bp = Math.max(500, d.aura.bp + 500 * t.fx); if (d.discount) d.discount.n = Math.max(1, d.discount.n + (t.fx > 1 ? 1 : 0)); if (d.brave) for (const e of d.brave.effects || []) for (const a of e.actions) step(a, t.fx); }
  }
})(CARD_TUNE);
const cardsOfColor0 = c => Object.keys(CARDS).filter(id => (CARDS[id].colors || [CARDS[id].color]).includes(c));
// v23.2 bilanciamento dei colori: il viola monocolore toglieva troppi core
if (!(typeof globalThis !== 'undefined' && globalThis.NO_V232)) {
  CARDS.p16.effects[0].actions[1].n = 1;
  CARDS.p65.aura.bp = 1000; CARDS.p70.aura.bp = 1000; CARDS.w65.aura.bp = 2000;
  // v23.6: i BP dei livelli devono crescere (dopo i ritocchi per colore alcuni livelli bassi coincidevano)
  for (const d of Object.values(CARDS)) if (d.levels) for (let i = 1; i < d.levels.length; i++) if (d.levels[i].bp != null && d.levels[i - 1].bp != null && d.levels[i].bp < d.levels[i - 1].bp + 1000) d.levels[i].bp = d.levels[i - 1].bp + 1000;
  // v23.6: le magie viola che tolgono core costano 1 in più (il viola monocolore vinceva il 60–70%)
  for (const id of cardsOfColor0('purple')) { const d = CARDS[id]; if (d.type === 'magic' && ['C', 'R'].includes(d.rarity) && (d.effects || []).some(e => e.actions.some(a => a.do === 'coreShoot'))) d.cost += 1; }
  // v23.4 carte deboli rifatte (le meno scelte secondo le simulazioni)
  const T = (id, f) => { if (CARDS[id]) f(CARDS[id]); }, up = (d, n) => (d.levels || []).forEach(l => { if (l.bp != null) l.bp += n; });
  T('r46', d => d.cost = Math.max(1, d.cost - 1)); T('r69', d => d.effects[0].actions.push(draw(1)));
  T('p95', d => { up(d, 1000); d.effects[0].actions[0].maxBP = 3000; }); T('p88', d => d.effects[0].actions[0].maxCost = 6);
  T('g87', d => d.effects[0].actions.push(charge(1))); T('g89', d => d.effects[0].trigger = 'flash');
  T('w47', d => d.effects[0].actions.push(draw(1))); T('w85', d => d.effects[0].actions.push(draw(1)));
  T('y93', d => d.effects.push(E('summon', [draw(1)]))); T('y99', d => { d.effects[0].level = undefined; });
  T('y52', d => d.effects.push(E('block', [boostSelf(2000)]))); T('y22', d => up(d, 1000));
  T('b97', d => up(d, 1000)); T('b93', d => { up(d, 1000); d.effects.push(E('summon', [mill(2)])); });
  // il blu soffriva troppo il viola: alcune creature marine diventano immuni agli effetti viola
  for (const id of ['b01', 'b26', 'b63']) CARDS[id].kw = [...(CARDS[id].kw || []), armor(['purple'])];
  for (const id of cardsOfColor0('purple')) { const d = CARDS[id]; if (d.rarity !== 'X' && d.rarity !== 'K') continue;
    for (const e of d.effects || []) if (e.trigger === 'attack' || e.trigger === 'summon') for (const a of e.actions) if (a.do === 'coreShoot' && a.n >= 3) a.n--; }
}

// ===== Abilità essenziali (v19): comuni 1 abilità, rare / X-Rare / chiave al massimo 2 (parole chiave comprese, il Doppio simbolo non conta).
// Le carte che ne avevano di più tengono le più caratteristiche, che diventano più forti in base allo spirito.
const ABIL_TRIM = {
  g06: { keep: [0], fx: [[0, { soul: undefined }]], bp: 1 },
  y06: { keep: [0], fx: [[0, { level: undefined }]], bp: 1 },
  y11: { keep: [0, 1], fx: [[1, { soul: undefined }, a => a.bp += 1000]] },
  g36: { keep: [0, 1], fx: [[1, {}, a => a.n = 2]] },
  y36: { keep: [1, 2], fx: [[1, { soul: undefined, level: 2 }]] },
  r53: { keep: [], kw: ['clash'], bp: 1 },
  r54: { keep: [], kw: ['clash'], kwLv1: true, bp: 1 },
  p56: { keep: [0], kw: [], fx: [[0, {}, a => a.n = 2]], bp: 1 },
  p57: { keep: [0], kw: [], fx: [[0, { level: undefined }]], bp: 1 },
  g57: { keep: [], kw: ['clash'], kwLv1: true, bp: 1 },
  w57: { keep: [], kw: ['clash'], kwLv1: true, bp: 1 },
  y56: { keep: [0], kw: [], fx: [[0, { level: undefined }]], bp: 1 },
  b56: { keep: [0], kw: [], fx: [[0, { level: undefined }, a => a.n = 2]] },
  y64: { keep: [0], kw: ['armor'], bp: 1 },
  r81: { keep: [0], fx: [[0, {}, a => a.maxBP += 1000]], bp: 1 },
  g81: { keep: [0, 1], kw: [], fx: [[1, {}, a => a.n = 2]] },
  p83: { keep: [0], bp: 1 },
  w83: { keep: [0], fx: [[0, {}, a => a.maxCost += 1]], bp: 1 },
};
(function applyAbilTrim(T) {
  for (const id in T) {
    const d = CARDS[id], t = T[id]; if (!d) continue;
    const old = d.effects || [];
    if (t.fx) for (const [i, set, f] of t.fx) { Object.assign(old[i], set); for (const k in set) if (set[k] === undefined) delete old[i][k]; if (f) old[i].actions.forEach(f); }
    d.effects = t.keep.map(i => old[i]);
    if (t.kw) { d.kw = (d.kw || []).filter(k => t.kw.includes(k.k)); if (t.kwLv1) d.kw.forEach(k => delete k.level); }
    if (t.bp && d.levels) for (const l of d.levels) if (l.bp != null) l.bp += t.bp * 1000;
  }
})(ABIL_TRIM);
// numero di abilità di una carta (per i controlli e per l'editor)
function abilityCount(d) {
  const dbl = Object.values(d.symbols || {}).reduce((a, b) => a + b, 0) >= 2;
  return (d.effects || []).length + (d.kw || []).filter(k => !(k.k === 'double' && dbl)).length + (d.aura ? 1 : 0) + (d.pack ? 1 : 0) + (d.kin ? 1 : 0)
    + (d.brave ? (d.brave.effects || []).length + (d.brave.kw || []).length : 0);
}

// ===== v24.0 ribilanciamento di tutte le carte (formula di valore + simulazioni) =====
// per carta: bp = migliaia di BP su tutti i livelli (e sul Brave), cost = variazione di costo, fx = passi di forza degli effetti,
// lv = sposta i livelli richiesti dagli effetti (−1 = un livello prima), red = variazione della riduzione, add = effetto aggiunto
const BAL240 = (typeof globalThis !== 'undefined' && globalThis.BAL_PATCH) || {"_color":{"red":-1250,"purple":-250,"green":500,"white":750,"yellow":250,"blue":750},"r63":{"bp":-3},"r12":{"bp":-3},"r65":{"bp":-3},"r38":{"bp":-2},"r11":{"bp":-2},"r36":{"bp":-2},"b63":{"bp":-3},"r95":{"bp":-3},"g65":{"bp":-3},"g64":{"bp":-3},"b59":{"bp":-3},"r64":{"bp":-3},"r57":{"bp":-3},"w64":{"bp":-3},"p64":{"bp":-2},"y64":{"bp":-2},"y63":{"bp":-3},"b64":{"bp":-3},"g38":{"bp":-3},"w36":{"bp":-3},"p86":{"cost":2},"w11":{"bp":-3},"b37":{"bp":-3},"y65":{"bp":-3},"p65":{"bp":-3},"r97":{"bp":-3},"w38":{"bp":-3},"p38":{"bp":-3},"g63":{"bp":-2},"w63":{"bp":-3},"g37":{"bp":-1},"w59":{"bp":-3},"b38":{"bp":-2},"g12":{"bp":-3},"w12":{"bp":-1},"p11":{"bp":-1},"g36":{"bp":-2},"b12":{"bp":-2},"p95":{"bp":-3},"p12":{"bp":-3},"p37":{"bp":-2},"g11":{"bp":-2},"p74":{"cost":1},"r99":{"bp":-3},"r96":{"bp":-3},"g48":{"fx":-2,"cost":2},"y74":{"cost":2},"p14":{"cost":2},"p36":{"bp":-2},"y37":{"bp":-2},"b11":{"bp":-1},"b43":{"fx":-2,"cost":1},"r29":{"bp":1},"y12":{"bp":-1},"r86":{"fx":1},"r43":{"fx":2},"r109":{"bp":2},"r88":{"fx":2},"r13":{"fx":1},"b19":{"bp":-2},"r14":{"fx":1},"g67":{"bp":-1},"r30":{"bp":1},"b76":{"bp":-2},"y76":{"bp":-3},"r106":{"bp":3},"p72":{"cost":1},"r68":{"fx":2},"r87":{"fx":2,"cost":-2},"g88":{"fx":-1,"cost":1},"w43":{"fx":-1},"b33":{"bp":-1},"r85":{"fx":2},"r71":{"fx":2},"r89":{"fx":2,"cost":-2},"g18":{"cost":2},"r18":{"fx":1},"p50":{"cost":1},"b35":{"bp":-1},"y92":{"bp":-2},"g70":{"cost":2},"b30":{"bp":-1},"p49":{"cost":2},"w16":{"fx":-2},"b80":{"bp":-1},"w41":{"bp":-3},"w67":{"bp":-3},"w18":{"cost":1},"w40":{"bp":-1},"p19":{"bp":-2},"r40":{"bp":1},"r77":{"fx":2,"cost":-2},"w70":{"cost":2},"p13":{"cost":1},"y16":{"fx":-2},"y43":{"fx":-1},"y50":{"cost":1},"b95":{"bp":1},"y99":{"bp":3},"y59":{"bp":2},"w97":{"bp":1},"w99":{"bp":3},"g35":{"bp":2},"g30":{"bp":1},"g33":{"bp":3},"g61":{"bp":1},"g07":{"bp":2},"g69":{"fx":2},"g68":{"fx":2,"cost":-2},"g56":{"bp":3},"g27":{"bp":1},"g28":{"bp":1},"g93":{"bp":2},"g92":{"bp":1},"g03":{"bp":1},"g91":{"bp":1},"b08":{"bp":1},"b62":{"bp":1},"g97":{"add":1},"b92":{"bp":1},"g52":{"bp":1},"w08":{"bp":1},"w29":{"bp":2},"g24":{"bp":3},"p55":{"bp":3},"g51":{"bp":1},"w61":{"bp":3},"w03":{"bp":1},"g31":{"bp":1},"w87":{"fx":2},"b55":{"bp":3},"w86":{"fx":1},"g09":{"bp":2},"b02":{"bp":1},"b17":{"fx":2},"w106":{"bp":2},"b68":{"fx":2,"cost":-1},"w96":{"bp":3},"g85":{"fx":2,"cost":-2},"p58":{"bp":2},"w91":{"bp":1},"p105":{"fx":2},"p29":{"bp":2},"p01":{"bp":3},"p02":{"bp":2},"b41":{"bp":1},"p103":{"bp":3},"p99":{"bp":3},"p78":{"bp":3},"y90":{"fx":2,"cost":-2},"b56":{"bp":2},"p05":{"bp":3},"w109":{"bp":2},"b34":{"bp":2},"p04":{"bp":1},"w92":{"bp":1},"b70":{"fx":2},"p30":{"bp":1},"b54":{"bp":3},"p09":{"bp":2},"b51":{"bp":3},"p34":{"bp":1},"w46":{"fx":2,"cost":-1},"g62":{"bp":2},"g78":{"bp":2},"p51":{"bp":3},"b27":{"bp":3},"p35":{"bp":3},"y30":{"bp":1},"y31":{"bp":3},"y32":{"bp":1},"y36":{"bp":2},"p03":{"bp":1},"p06":{"bp":2},"p70":{"fx":1},"w69":{"fx":1},"y29":{"bp":1},"p26":{"bp":3},"w50":{"fx":1},"b105":{"fx":2,"cost":-2},"b104":{"bp":3},"y23":{"bp":3},"p25":{"bp":3},"y53":{"bp":1},"p69":{"fx":2},"b109":{"bp":3},"y109":{"bp":3},"y27":{"bp":1},"b85":{"fx":2,"cost":-2},"y85":{"fx":2,"cost":-2},"p23":{"bp":3},"y47":{"fx":2},"y03":{"bp":1},"y07":{"bp":1},"y104":{"bp":3},"y46":{"fx":1},"y24":{"bp":1},"w09":{"bp":2},"p28":{"bp":3},"y28":{"bp":1},"b57":{"bp":3},"p62":{"bp":2},"w88":{"fx":2,"cost":-2},"p10":{"bp":3},"y93":{"bp":1},"y13":{"fx":2,"cost":-2},"w68":{"fx":2,"cost":-2},"y54":{"bp":3},"p104":{"bp":3},"p52":{"add":1,"bp":3},"b99":{"bp":3},"y45":{"fx":2,"cost":-2},"p54":{"add":1},"b110":{"bp":3},"p97":{"bp":3},"y97":{"bp":3},"p93":{"add":1,"bp":2},"r37":{"bp":-1},"r54":{"bp":-1},"w74":{"cost":2},"g74":{"cost":2},"b36":{"bp":-2},"w65":{"bp":-1},"w90":{"fx":-2,"cost":1},"b66":{"bp":-3},"b65":{"bp":-2},"g95":{"bp":-2},"b90":{"fx":-1},"r32":{"bp":1},"r110":{"fx":1},"r10":{"bp":1},"g77":{"cost":1},"r62":{"bp":2},"r16":{"fx":2},"w72":{"cost":1},"r09":{"bp":1},"y38":{"bp":-1},"w57":{"bp":-2},"r46":{"fx":2},"w27":{"bp":-1},"y67":{"bp":-3},"b86":{"fx":-2,"cost":1},"b60":{"bp":-1},"p39":{"bp":-2},"r47":{"fx":2,"cost":-2},"p44":{"fx":-1,"cost":1},"b32":{"bp":-1},"p77":{"cost":1},"p89":{"cost":1},"p41":{"bp":-3},"b50":{"cost":1},"y94":{"bp":-1},"y66":{"bp":-2},"y73":{"cost":1},"y89":{"cost":1},"g106":{"bp":1},"g96":{"bp":1},"g105":{"bp":2},"g109":{"bp":1},"g26":{"bp":2},"g110":{"fx":1},"b98":{"bp":2},"g71":{"fx":2},"g41":{"bp":1},"g34":{"bp":1},"g49":{"fx":1},"g05":{"bp":2},"g53":{"bp":2},"w19":{"bp":1},"w62":{"bp":1},"p66":{"bp":1},"w77":{"fx":2,"cost":-1},"w104":{"bp":1},"w34":{"bp":2},"b09":{"bp":1},"w21":{"bp":2},"w93":{"bp":1},"b58":{"bp":1},"b93":{"bp":2},"b53":{"bp":3},"b78":{"bp":3},"p107":{"bp":3},"b71":{"fx":2},"w60":{"bp":2},"b72":{"fx":1},"w53":{"bp":1},"g103":{"bp":3},"b77":{"fx":1},"b31":{"bp":1},"b103":{"bp":3},"w48":{"fx":2,"cost":-2},"p91":{"bp":3},"b03":{"bp":3},"b46":{"fx":2},"p22":{"bp":2},"p109":{"bp":3},"y60":{"bp":1},"b91":{"bp":3},"p15":{"fx":2,"cost":-1},"p33":{"bp":2},"b05":{"bp":1},"p53":{"bp":2},"b69":{"fx":2},"b47":{"fx":2,"cost":-2},"y05":{"bp":1},"b06":{"bp":3},"b28":{"bp":3},"b88":{"fx":2},"y103":{"bp":1},"y08":{"bp":1},"y69":{"fx":2,"cost":-2},"y22":{"bp":1},"y17":{"fx":2},"y105":{"fx":2,"cost":-1},"b23":{"bp":3},"y77":{"fx":2},"y110":{"bp":1},"y49":{"fx":2},"y96":{"bp":3},"r53":{"bp":-1},"r67":{"bp":-2},"r70":{"cost":2},"r42":{"bp":-2},"r58":{"bp":-2},"b97":{"bp":-1},"y98":{"bp":-1},"r31":{"bp":1},"r60":{"bp":2},"r69":{"fx":1},"g46":{"fx":-1},"w44":{"fx":-2},"w71":{"cost":2},"w110":{"bp":-1},"b39":{"bp":-1},"b14":{"fx":-2,"cost":1},"b44":{"fx":-1},"p80":{"bp":-1},"p73":{"cost":1},"y80":{"bp":-1},"y57":{"bp":1},"w98":{"bp":2},"g108":{"bp":1},"b96":{"bp":1},"g08":{"bp":2},"g58":{"bp":1},"g75":{"bp":1},"w31":{"bp":2},"w32":{"bp":2},"b45":{"fx":1},"p32":{"bp":1},"b75":{"bp":1},"p27":{"bp":3},"b24":{"bp":3},"y25":{"bp":2},"y09":{"bp":2},"y68":{"fx":1},"p59":{"bp":3},"r74":{"cost":1},"g89":{"fx":-2},"g15":{"fx":-1},"r17":{"fx":1},"r108":{"bp":1},"g17":{"cost":1},"w76":{"bp":-1},"g20":{"bp":-1},"w75":{"bp":-1},"p47":{"cost":1},"b87":{"fx":-2},"y42":{"bp":-2},"p98":{"bp":3},"y70":{"cost":1},"w107":{"bp":1},"w23":{"bp":1},"w49":{"fx":1},"w85":{"fx":2},"w51":{"bp":2},"w04":{"bp":2},"p92":{"bp":1},"b16":{"fx":1},"p87":{"fx":2},"b67":{"bp":2},"b52":{"bp":2},"b20":{"bp":1},"g90":{"fx":-1},"r59":{"bp":-1},"g99":{"bp":-1},"g73":{"cost":1},"w56":{"bp":-1},"g66":{"bp":-1},"p63":{"bp":-1},"p76":{"bp":-1},"y14":{"fx":-1},"y44":{"fx":-1},"y88":{"fx":-1},"g59":{"bp":1},"g10":{"bp":1},"g60":{"bp":1},"y95":{"bp":2},"w30":{"bp":1},"w58":{"bp":1},"w55":{"bp":1},"b04":{"bp":2},"p60":{"bp":1},"r90":{"fx":-1},"g76":{"bp":-2},"r45":{"fx":1},"b61":{"bp":-1},"y87":{"fx":-1},"g21":{"bp":1},"w108":{"bp":1},"w45":{"fx":1},"b25":{"bp":1},"y106":{"bp":1},"r19":{"bp":1},"g98":{"bp":1},"w66":{"bp":1},"_all":-500,"_colorC":{"yellow":1250,"white":-1000}};
(function applyBal(P) {
  const step = (a, s) => {
    if (!s) return;
    if (a.maxBP != null) a.maxBP = Math.max(1000, a.maxBP + 1000 * s);
    if (a.maxCost != null) a.maxCost = Math.max(1, a.maxCost + s);
    if (a.bp != null) a.bp = Math.max(1000, a.bp + 1000 * s);
    if (a.n != null && ['coreShoot', 'draw', 'exhaust', 'coreCharge', 'heal', 'mill', 'discard', 'barrier'].includes(a.do)) a.n = Math.max(1, a.n + (s > 0 ? 1 : -1) * Math.ceil(Math.abs(s) / 2));
  };
  const ROLE = { red: () => E('attack', [destroy(3000)]), purple: () => E('attack', [shoot(1)]), green: () => E('summon', [charge(1)]), white: () => E('block', [refresh]), yellow: () => E('summon', [draw(1)]), blue: () => E('attack', [weaken(2000)]) };
  const CS = P._color || {};
  if (P._all) for (const d of Object.values(CARDS)) { if (d.levels) for (const l of d.levels) if (l.bp != null) l.bp = Math.max(1000, l.bp + P._all); if (d.brave) d.brave.bp = Math.max(1000, d.brave.bp + P._all); }
  for (const d of Object.values(CARDS)) { const add = (CS[d.colors ? 'bi' : d.color] || 0) + (d.rarity === 'C' ? (P._colorC || {})[d.color] || 0 : 0); if (!add || d.rarity === 'K' || d.rarity === 'Z') continue;
    if (d.levels) for (const l of d.levels) if (l.bp != null) l.bp = Math.max(1000, l.bp + add); if (d.brave) d.brave.bp = Math.max(1000, d.brave.bp + add); }
  for (const id in P) {
    const d = CARDS[id], t = P[id]; if (!d || id[0] === '_') continue;
    if (t.bp) { if (d.levels) for (const l of d.levels) if (l.bp != null) l.bp = Math.max(1000, l.bp + t.bp * 1000); if (d.brave) d.brave.bp = Math.max(1000, d.brave.bp + t.bp * 1000); }
    if (t.cost) d.cost = Math.max(1, d.cost + t.cost);
    if (t.red) for (const c in d.reduction || {}) d.reduction[c] = Math.max(0, d.reduction[c] + t.red);
    for (const c in d.reduction || {}) d.reduction[c] = Math.min(d.reduction[c], Math.max(1, d.cost - 1));
    if (t.add && !(d.effects || []).length && ROLE[d.color]) d.effects = [ROLE[d.color]()];
    const fxl = [...(d.effects || []), ...(d.brave ? d.brave.effects || [] : [])];
    if (t.fx) for (const e of fxl) for (const a of e.actions) step(a, t.fx);
    if (t.lv) for (const e of fxl) { const nl = Math.max(1, Math.min(3, (e.level || 1) + t.lv)); if (nl === 1) delete e.level; else e.level = nl; }
    if (d.levels) for (let i = 1; i < d.levels.length; i++) if (d.levels[i].bp != null && d.levels[i].bp < d.levels[i - 1].bp + 1000) d.levels[i].bp = d.levels[i - 1].bp + 1000;
  }
  // BP sempre a multipli di 500
  for (const d of Object.values(CARDS)) { if (d.levels) for (const l of d.levels) if (l.bp != null) l.bp = Math.max(1000, Math.round(l.bp / 500) * 500); if (d.brave && d.brave.bp != null) d.brave.bp = Math.max(1000, Math.round(d.brave.bp / 500) * 500);
    if (d.levels) for (let i = 1; i < d.levels.length; i++) if (d.levels[i].bp != null && d.levels[i].bp < d.levels[i - 1].bp + 1000) d.levels[i].bp = d.levels[i - 1].bp + 1000; }
})(BAL240);

// ===== Set «Avanguardia» (v24.2, 111–116): spiriti senza effetto a costo 0, 1 e 2 — riempiono la curva, portano simboli, bloccano a poco prezzo =====
{
  const T = [
    [0, [[1, 1000], [3, 3000], [5, 4000]]], [0, [[1, 2000], [3, 3000], [6, 5000]]],
    [1, [[1, 2000], [3, 4000], [5, 5000]]], [1, [[1, 1000], [2, 3000], [4, 5000]]],
    [2, [[1, 3000], [3, 5000], [5, 6000]]], [2, [[1, 2000], [2, 4000], [4, 6000]]],
  ];
  const N = {
    r: [['Salamandrina di Brace', 'Rettile'], ['Lucertola Tizzone', 'Rettile'], ['Lupetto delle Ceneri', 'Bestia'], ['Draghetto Scoppiettante', 'Drago'], ['Recluta del Fuoco', 'Guerriero'], ['Cinghiale Rovente', 'Bestia']],
    p: [['Fuoco Fatuo Vagante', 'Spettro'], ['Scheletrino Curioso', 'Non morto'], ["Pipistrello d'Ombra", 'Spettro'], ['Diavoletto Furbetto', 'Demone'], ['Scheletro Sentinella', 'Non morto'], ['Spettro della Nebbia', 'Spettro']],
    g: [['Germoglio Saltellante', 'Pianta'], ['Coccinella Guardiana', 'Insetto'], ['Scoiattolo dei Pini', 'Bestia'], ['Bruco Brucafoglie', 'Insetto'], ['Cervo Giovane', 'Bestia'], ['Folletto del Sottobosco', 'Fata']],
    w: [['Ingranaggio Vivente', 'Macchina'], ['Sassolino Animato', 'Golem'], ['Drone Sentinella', 'Macchina'], ['Cherubino Novizio', 'Angelo'], ['Golem di Mattoni', 'Golem'], ["Scudiero d'Argento", 'Guerriero']],
    y: [['Pulcino di Luce', 'Uccello sacro'], ['Fatina Lucciola', 'Fata'], ['Passero Dorato', 'Uccello sacro'], ['Chierichetta del Sole', 'Angelo'], ['Piccolo Grifone Solare', 'Uccello sacro'], ['Novizia del Tempio', 'Angelo']],
    b: [['Pesciolino Argentato', 'Abissale'], ['Granchietto di Scoglio', 'Abissale'], ['Medusa Bambina', 'Abissale'], ['Mozzo di Bordo', 'Pirata'], ['Foca Cucciola', 'Abissale'], ['Ondina delle Secche', 'Fata']],
  };
  // ritocco per colore (migliaia di BP), deciso con le simulazioni
  const VB = (typeof globalThis !== 'undefined' && globalThis.VAN_BP) || { r: 0, p: 0, g: 0, w: 0, y: 1, b: 0 };
  for (const k in N) N[k].forEach(([name, fam], i) => {
    const [cost, lv] = T[i];
    S(`${k}${111 + i}`, name, 'C', fam, cost, L3(...lv.map(([c, bp]) => [c, Math.max(1000, bp + (VB[k] || 0) * 1000)])), [], cost === 0 ? { reduction: {} } : {});
  });
}

const COLOR_KEYS = { red: 'r', purple: 'p', green: 'g', white: 'w', yellow: 'y', blue: 'b' };
// i costruttori di mazzi automatici non usano le carte Zodiaco (1 copia, solo bustine e Torre)
const BUILD_IDS = () => Object.keys(CARDS).filter(id => CARDS[id].rarity !== 'Z');
const cardsOfColor = col => Object.keys(CARDS).filter(id => id[0] === COLOR_KEYS[col] && CARDS[id].rarity !== 'Z');

// Valutazione di ogni carta: percentuale di vittoria dei mazzi che la contengono (72.000 partite simulate con mazzi misti)
const CARD_RATING = {"w94":0.469,"w98":0.518,"p98":0.493,"g98":0.508,"r95":0.597,"w92":0.487,"b94":0.494,"r98":0.492,"r92":0.545,"w91":0.479,"r94":0.551,"g96":0.535,"p94":0.484,"g94":0.513,"r96":0.57,"b96":0.513,"w96":0.488,"b92":0.505,"r91":0.559,"g92":0.516,"p99":0.457,"p96":0.515,"b91":0.466,"w93":0.469,"g93":0.497,"p92":0.472,"r97":0.526,"w95":0.53,"b95":0.518,"p93":0.457,"p91":0.449,"b98":0.54,"b99":0.428,"g97":0.498,"w99":0.494,"r93":0.563,"w97":0.508,"g91":0.487,"b93":0.461,"p97":0.412,"g95":0.507,"g99":0.531,"b97":0.516,"r99":0.514,"p95":0.536,"y94":0.459,"y92":0.479,"y98":0.51,"y96":0.466,"y91":0.435,"y95":0.496,"y97":0.467,"y99":0.478,"y93":0.436,"b63":0.583,"r65":0.619,"b64":0.587,"r81":0.609,"r64":0.582,"p38":0.548,"p65":0.558,"g38":0.569,"g64":0.577,"r63":0.608,"g65":0.597,"r12":0.594,"b37":0.513,"b81":0.593,"r83":0.592,"p81":0.59,"p37":0.514,"w36":0.559,"r36":0.603,"g12":0.571,"r38":0.598,"b82":0.586,"r37":0.584,"g37":0.529,"w83":0.585,"p63":0.516,"p11":0.521,"p12":0.519,"g36":0.548,"p36":0.526,"r11":0.593,"b65":0.519,"b38":0.528,"w38":0.539,"b12":0.514,"w63":0.562,"p83":0.572,"g90":0.526,"g11":0.531,"w12":0.509,"y65":0.503,"y83":0.569,"g81":0.568,"b36":0.518,"g82":0.566,"b11":0.525,"w64":0.542,"g63":0.539,"w11":0.544,"r82":0.555,"w65":0.526,"p84":0.554,"b60":0.506,"w81":0.553,"r84":0.552,"y16":0.464,"b66":0.51,"p86":0.508,"y84":0.547,"y64":0.548,"y63":0.512,"b32":0.48,"b33":0.485,"p14":0.464,"y11":0.501,"b15":0.485,"p64":0.55,"w37":0.505,"y74":0.506,"b43":0.489,"b41":0.496,"y38":0.499,"y81":0.536,"y37":0.499,"b29":0.494,"b35":0.475,"b52":0.469,"p74":0.498,"p82":0.534,"b42":0.475,"b19":0.496,"p07":0.5,"w90":0.526,"b90":0.514,"b30":0.484,"b61":0.513,"r61":0.549,"y88":0.453,"p16":0.485,"y12":0.503,"b08":0.485,"r74":0.58,"p39":0.489,"b09":0.479,"p13":0.49,"p43":0.503,"g29":0.506,"b14":0.501,"b40":0.51,"b48":0.485,"b74":0.523,"g43":0.518,"r66":0.563,"p50":0.495,"b39":0.486,"y36":0.484,"p72":0.493,"g15":0.501,"w74":0.548,"b58":0.482,"y90":0.417,"w43":0.505,"g48":0.501,"b44":0.496,"b10":0.502,"b62":0.516,"r90":0.593,"b02":0.462,"b07":0.479,"r42":0.583,"p19":0.496,"b03":0.467,"r07":0.555,"b20":0.507,"g32":0.495,"b21":0.48,"b26":0.472,"r41":0.574,"b27":0.462,"r60":0.55,"b56":0.465,"r35":0.539,"g74":0.587,"b28":0.472,"w67":0.523,"b86":0.515,"y89":0.457,"g34":0.495,"p15":0.465,"b55":0.422,"b05":0.472,"g09":0.494,"g45":0.498,"y87":0.481,"p08":0.482,"y40":0.468,"b22":0.49,"w84":0.51,"w16":0.497,"b71":0.463,"b89":0.482,"w82":0.509,"p44":0.477,"g40":0.501,"r09":0.538,"g85":0.45,"p47":0.487,"b01":0.469,"r31":0.549,"b54":0.439,"r29":0.545,"g08":0.488,"r08":0.551,"r39":0.554,"r03":0.573,"w34":0.487,"b23":0.441,"r10":0.541,"p04":0.464,"g10":0.507,"r23":0.547,"w31":0.476,"p90":0.506,"b25":0.458,"w60":0.49,"b47":0.436,"b53":0.472,"b34":0.473,"g55":0.511,"g41":0.508,"r06":0.55,"g39":0.492,"r15":0.567,"g59":0.53,"y10":0.452,"r89":0.527,"r19":0.538,"y59":0.492,"b45":0.481,"g66":0.508,"b13":0.483,"r34":0.539,"g58":0.49,"r33":0.543,"w09":0.471,"g31":0.491,"r43":0.548,"p34":0.469,"p60":0.464,"p30":0.473,"w35":0.48,"b24":0.456,"b69":0.463,"b04":0.454,"g30":0.486,"b59":0.562,"b31":0.465,"g18":0.507,"r51":0.548,"g33":0.496,"r30":0.543,"g07":0.486,"p32":0.463,"r02":0.539,"g05":0.495,"g73":0.516,"g54":0.501,"g26":0.481,"w40":0.505,"p58":0.476,"g27":0.487,"b72":0.481,"w27":0.499,"r44":0.561,"r57":0.532,"p23":0.455,"w21":0.464,"y82":0.497,"b51":0.453,"b50":0.467,"p27":0.453,"g61":0.497,"p68":0.487,"r48":0.565,"w69":0.491,"p33":0.482,"g57":0.501,"r59":0.527,"b06":0.467,"p09":0.461,"b67":0.482,"b17":0.477,"p51":0.464,"p05":0.46,"w08":0.48,"w44":0.521,"r01":0.547,"g01":0.494,"w07":0.476,"g16":0.523,"r32":0.555,"r04":0.554,"w14":0.499,"p21":0.469,"g24":0.487,"g19":0.491,"b70":0.478,"w39":0.485,"r40":0.535,"r62":0.552,"r25":0.565,"p56":0.467,"b85":0.406,"r56":0.537,"g51":0.482,"g23":0.485,"w41":0.508,"p31":0.473,"g35":0.497,"w22":0.482,"y46":0.433,"r20":0.563,"g62":0.505,"p17":0.477,"p53":0.453,"g02":0.489,"g42":0.501,"r52":0.559,"p22":0.454,"r54":0.566,"w29":0.477,"p49":0.53,"g46":0.515,"b18":0.505,"g67":0.511,"w32":0.483,"w30":0.486,"g56":0.459,"r58":0.526,"w20":0.494,"g28":0.49,"b46":0.487,"p28":0.473,"y43":0.45,"w57":0.506,"w59":0.531,"w52":0.493,"p59":0.491,"w54":0.494,"w19":0.497,"r24":0.555,"g25":0.484,"p03":0.457,"w73":0.505,"p41":0.503,"w05":0.496,"y33":0.451,"r22":0.566,"r16":0.546,"g60":0.488,"p29":0.47,"r27":0.561,"p10":0.487,"g20":0.517,"w15":0.51,"p40":0.491,"y50":0.443,"r28":0.568,"b57":0.479,"g14":0.526,"g53":0.489,"p61":0.478,"p89":0.473,"b87":0.498,"y48":0.45,"g72":0.517,"w02":0.497,"r05":0.565,"w87":0.474,"g06":0.513,"r21":0.556,"g03":0.488,"p48":0.474,"y41":0.468,"r13":0.537,"r72":0.565,"b49":0.504,"g04":0.488,"p67":0.495,"y34":0.451,"y21":0.453,"w10":0.476,"g70":0.522,"p66":0.485,"w06":0.487,"w72":0.505,"y55":0.489,"r70":0.568,"p01":0.455,"y32":0.468,"y56":0.447,"w33":0.489,"p26":0.468,"g52":0.488,"r67":0.585,"w26":0.487,"p42":0.479,"y20":0.47,"w01":0.483,"b88":0.505,"p25":0.463,"w42":0.497,"w24":0.478,"r88":0.551,"y07":0.466,"r47":0.521,"y58":0.446,"g44":0.505,"p62":0.466,"y03":0.451,"y09":0.457,"w28":0.491,"r53":0.563,"y39":0.473,"p85":0.493,"w62":0.485,"y35":0.462,"r55":0.555,"y66":0.461,"g21":0.486,"w23":0.481,"w66":0.465,"b16":0.482,"p20":0.471,"w03":0.474,"y29":0.452,"r68":0.547,"g22":0.493,"r73":0.556,"y17":0.41,"g50":0.504,"w46":0.471,"w25":0.467,"b73":0.492,"y15":0.466,"y28":0.432,"p54":0.467,"p24":0.462,"g88":0.516,"r45":0.545,"y04":0.449,"g13":0.511,"y61":0.453,"p02":0.455,"y51":0.445,"b68":0.47,"r26":0.558,"w45":0.472,"r17":0.536,"p35":0.466,"y67":0.462,"y44":0.478,"p45":0.469,"r14":0.557,"w04":0.477,"g47":0.497,"y25":0.444,"g86":0.499,"p06":0.464,"y19":0.475,"p57":0.461,"y60":0.445,"y30":0.466,"y14":0.459,"w61":0.476,"r50":0.532,"p46":0.465,"y62":0.47,"y02":0.454,"w68":0.43,"y24":0.452,"w58":0.486,"y54":0.45,"y57":0.5,"w88":0.464,"r86":0.564,"y01":0.442,"y13":0.439,"w56":0.494,"w51":0.474,"y42":0.473,"y18":0.459,"w55":0.474,"r71":0.504,"p73":0.502,"y06":0.459,"p69":0.454,"g17":0.506,"y85":0.406,"g68":0.465,"w53":0.475,"y27":0.456,"g69":0.471,"r87":0.5,"r18":0.543,"r85":0.542,"r49":0.541,"r69":0.549,"w49":0.479,"y49":0.416,"y45":0.44,"y72":0.475,"p55":0.448,"y08":0.452,"p87":0.46,"y70":0.469,"y47":0.435,"p71":0.487,"p52":0.451,"y69":0.428,"y05":0.449,"p70":0.461,"w71":0.502,"y23":0.442,"w17":0.505,"y53":0.448,"g89":0.508,"p88":0.472,"r46":0.543,"y68":0.436,"y86":0.44,"y31":0.448,"p18":0.471,"w18":0.505,"w13":0.477,"y71":0.448,"w86":0.51,"y73":0.458,"y26":0.446,"y22":0.453,"g71":0.453,"w89":0.489,"w48":0.461,"y52":0.448,"w50":0.475,"w70":0.508,"g49":0.474,"g87":0.506,"w85":0.469,"w47":0.501,"r75":0.57,"r76":0.555,"r104":0.56,"r103":0.543,"r105":0.559,"r78":0.565,"r107":0.541,"r108":0.546,"r110":0.56,"r80":0.541,"r109":0.549,"b76":0.505,"y76":0.472,"r106":0.539,"b80":0.477,"w76":0.5,"r77":0.51,"p80":0.498,"p77":0.485,"w80":0.504,"p108":0.488,"g77":0.512,"w75":0.504,"g110":0.517,"p110":0.481,"g80":0.487,"g105":0.503,"y80":0.473,"g106":0.502,"g76":0.535,"w110":0.501,"g108":0.487,"p76":0.511,"g109":0.487,"w103":0.477,"b107":0.474,"b75":0.46,"w78":0.484,"w108":0.467,"w107":0.485,"w105":0.491,"y78":0.444,"p75":0.506,"b103":0.467,"g75":0.493,"y107":0.449,"b77":0.48,"b106":0.484,"g104":0.475,"b108":0.487,"g107":0.498,"g103":0.489,"p106":0.491,"b78":0.463,"w104":0.465,"y106":0.442,"p109":0.458,"y103":0.443,"y75":0.447,"w77":0.464,"y110":0.445,"p107":0.468,"y77":0.461,"w106":0.473,"p105":0.464,"p103":0.449,"p78":0.459,"w109":0.468,"y108":0.445,"y105":0.454,"g78":0.487,"b105":0.463,"b104":0.461,"b109":0.446,"y109":0.443,"y104":0.444,"p104":0.437,"b110":0.464,"b114":0.504,"b111":0.497,"b113":0.494,"b112":0.486,"g114":0.488,"y112":0.486,"y113":0.485,"g113":0.484,"g115":0.482,"y115":0.478,"b115":0.467,"y111":0.469,"y114":0.466,"w112":0.492,"b116":0.453,"g111":0.457,"w111":0.484,"r113":0.484,"w114":0.479,"r111":0.482,"r112":0.48,"w113":0.477,"g116":0.445,"r114":0.475,"g112":0.443,"r115":0.472,"w115":0.468,"w116":0.465,"r116":0.467,"y116":0.43,"p115":0.49,"p116":0.489,"p112":0.483,"p111":0.479,"p113":0.475,"p114":0.474};
const rate = id => CARD_RATING[id] || .5;
// Costruisce un mazzo da 40 carte (13 carte x3 + 1) da una lista di candidati, rispettando curva e tipi
// costo «di fascia» per costruire i mazzi: toglie l'aumento uguale per tutti gli spiriti e i Brave
const baseCost = d => d.type === 'spirit' || d.type === 'brave' ? d.cost - (RARITY_BAL.allCost || 0) : d.cost;
const bc = id => baseCost(CARDS[id]);
function buildFrom(pool, o = {}) {
  const score = id => rate(id) + (o.bonus ? o.bonus(CARDS[id]) : 0);
  const sorted = [...new Set(pool)].sort((a, b) => score(b) - score(a));
  const skip = o.skip || 0, take = (f, n) => sorted.filter(f).slice(skip, skip + n);
  const sp = id => CARDS[id].type === 'spirit' && CARDS[id].rarity !== 'X' && CARDS[id].rarity !== 'K';
  const pick = [
    ...take(id => sp(id) && bc(id) <= 2, 3), ...take(id => sp(id) && bc(id) >= 3 && bc(id) <= 4, 4), ...take(id => sp(id) && bc(id) >= 5, 2),
    ...take(id => CARDS[id].type === 'magic' && CARDS[id].rarity !== 'K', 2), ...take(id => CARDS[id].type === 'brave' && CARDS[id].rarity !== 'K', 1),
    ...sorted.filter(id => CARDS[id].rarity === 'X').slice(0, o.x ?? 1),
    ...sorted.filter(id => CARDS[id].type === 'nexus' && CARDS[id].rarity !== 'X' && CARDS[id].rarity !== 'K').slice(0, o.nexus ?? 0),
  ];
  const keys = o.keys || [];
  const ids = [];
  for (const id of keys) for (let k = 0; k < (o.keyCopies ?? 2); k++) ids.push(id);
  // v23.6: il riempimento non aggiunge altre X-Rare oltre a quelle richieste (prima un mazzo «x: 1» poteva averne 5 tipi)
  const xMax = o.x ?? 1, xIn = () => pick.filter(id => CARDS[id].rarity === 'X').length;
  for (const id of sorted) { if (pick.length >= 14) break; if (!pick.includes(id) && CARDS[id].rarity !== 'K' && CARDS[id].type !== 'nexus' && (CARDS[id].rarity !== 'X' || xIn() < xMax)) pick.push(id); }
  for (const id of pick) { for (let k = 0; k < 3 && ids.length < 40; k++) ids.push(id); if (ids.length >= 40) break; }
  return ids.slice(0, 40);
}
// v23.6: solo carte i cui colori sono tutti tra quelli del mazzo (prima un mazzo giallo prendeva anche le ibride verde/giallo, senza i simboli per pagarle)
const poolOf = colors => Object.keys(CARDS).filter(id => (CARDS[id].colors || [CARDS[id].color]).every(c => colors.includes(c)) && CARDS[id].rarity !== 'K' && CARDS[id].rarity !== 'Z');
// Mazzi pronti misti: carte migliori di tutti i set per ogni coppia di colori
function presetDeck(colors) { return buildFrom(poolOf(colors)); }
// Mazzi a tema
const hasAct = (d, act) => (d.effects || []).some(e => e.actions.some(a => a.do === act));
const hasKwd = (d, k) => (d.kw || []).some(x => x.k === k) || (d.brave && (d.brave.kw || []).some(x => x.k === k));
const THEMES = [
  { id: 't1', name: 'Carica dei Draghi', colors: ['red'], desc: 'Draghi rossi con Scontro e distruzione', f: d => d.family === 'Drago' || hasKwd(d, 'clash') || hasAct(d, 'destroy') },
  { id: 't2', name: 'Notte delle Anime', colors: ['purple'], desc: 'Spettri che tolgono core', f: d => hasAct(d, 'coreShoot') },
  { id: 't3', name: 'Foresta Infinita', colors: ['green'], desc: 'Core extra e bestie giganti', f: d => hasAct(d, 'coreCharge') || baseCost(d) >= 5 },
  { id: 't4', name: "Fortezza d'Acciaio", colors: ['white'], desc: 'Armature, blocchi e ritorno in mano', f: d => hasKwd(d, 'armor') || (d.effects || []).some(e => e.trigger === 'block') || hasAct(d, 'bounce') },
  { id: 't5', name: 'Coro del Sole', colors: ['yellow'], desc: 'Pesca, cure e bonus di colore', f: d => hasAct(d, 'draw') || hasAct(d, 'heal') || !!d.aura },
  { id: 't6', name: 'Abisso Profondo', colors: ['blue'], desc: 'Indebolimento e mazzo svuotato', f: d => hasAct(d, 'weaken') || hasAct(d, 'mill') },
  { id: 't7', name: 'Crepuscolo Bicolore', colors: ['purple', 'red'], desc: 'Carte bicolore e rimozione', f: d => !!d.colors || hasAct(d, 'coreShoot') },
  { id: 't8', name: 'Doppio Colpo', colors: ['red', 'yellow'], desc: 'Attacchi che tolgono due vite', f: d => hasKwd(d, 'double') || hasAct(d, 'grant') },
  { id: 't9', name: 'Corazze Viventi', colors: ['white', 'green'], desc: 'Armature contro gli effetti avversari', f: d => hasKwd(d, 'armor') || (d.effects || []).some(e => e.trigger === 'block') },
  { id: 't10', name: 'Flash e Cambio', colors: ['yellow', 'blue'], desc: 'Magie Flash e Cambio in battaglia', f: d => (d.effects || []).some(e => e.trigger === 'flash') },
];
const MT_TUNED = (typeof globalThis !== 'undefined' && globalThis.MT_TUNED_OVERRIDE) || {"mred-purple":{"quota":{"low":2,"mid":3,"high":2,"magic":1,"brave":2,"x":2,"nexus":2},"wr":54},"mpurple-white":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":3,"nexus":2},"wr":52},"mwhite-yellow":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":2},"arch":"control","scale":0.7,"wr":51},"tt4":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":2},"scale":1,"wr":48},"tt10":{"quota":{"low":2,"mid":3,"high":2,"magic":1,"brave":2,"x":2,"nexus":2},"scale":2,"wr":47},"mred-green":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":3,"nexus":1},"wr":52},"mpurple-yellow":{"quota":{"low":3,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":1},"wr":58},"mwhite-blue":{"quota":{"low":2,"mid":3,"high":2,"magic":1,"brave":2,"x":2,"nexus":1},"wr":44},"tt5":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":2},"scale":1,"wr":49},"mred-white":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":2},"wr":46},"mpurple-blue":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":2,"nexus":1},"arch":"aggro","scale":0.7,"wr":49},"myellow-blue":{"quota":{"low":2,"mid":3,"high":2,"magic":1,"brave":2,"x":1,"nexus":2},"wr":47},"tt6":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":2},"scale":2,"wr":53},"mred-yellow":{"quota":{"low":2,"mid":3,"high":2,"magic":1,"brave":2,"x":2,"nexus":1},"arch":"aggro","scale":0.7,"wr":46},"mgreen-white":{"quota":{"low":2,"mid":4,"high":2,"magic":1,"brave":1,"x":3,"nexus":2},"wr":57},"tt1":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":2},"scale":2,"wr":49},"tt7":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":2},"scale":2,"wr":50},"mred-blue":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":2},"wr":43},"mgreen-yellow":{"quota":{"low":4,"mid":4,"high":1,"magic":2,"brave":1,"x":0,"nexus":0},"wr":0},"tt2":{"quota":{"low":2,"mid":3,"high":3,"magic":3,"brave":0,"x":3,"nexus":2},"scale":0.2,"wr":60},"tt8":{"quota":{"low":2,"mid":3,"high":2,"magic":1,"brave":2,"x":1,"nexus":2},"scale":0.2,"wr":47},"mpurple-green":{"quota":{"low":3,"mid":5,"high":1,"magic":1,"brave":1,"x":3,"nexus":0},"wr":61},"mgreen-blue":{"quota":{"low":2,"mid":3,"high":3,"magic":3,"brave":0,"x":1,"nexus":2},"wr":52},"tt3":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":1,"nexus":2},"scale":2},"tt9":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":2},"scale":0.2,"wr":50}};
// mazzi a tema e misti della sfida libera: ricette ottimizzate con le simulazioni (quote e peso del tema)
const poolAll = colors => BUILD_IDS().filter(id => colors.some(c => (CARDS[id].colors || [CARDS[id].color]).includes(c)));
function themeDeck(id) {
  const t = THEMES.find(x => x.id === id), r = MT_TUNED['t' + id];
  if (!r) return buildFrom(poolOf(t.colors), { nexus: 2, bonus: d => t.f(d) ? .15 : -.05 });
  return bestDeck(poolAll(t.colors), { quota: r.quota, bonus: d => (t.f(d) ? .15 : -.05) * r.scale });
}
// Mazzi misti con criterio (v21): solo carte dei due colori (o bicolore della coppia), almeno un terzo del mazzo per colore,
// preferenza per le bicolore della coppia e per una famiglia per colore con le sue carte di supporto (Branco, Famiglia, Richiamo).
const famSupport = d => (d.pack && d.pack.family) || (d.kin && d.kin.family) || (d.aura && d.aura.family) || ((d.effects || []).find(e => e.ifFam) || {}).ifFam || null;
function mixedPlan(colors) {
  const inPair = id => { const cs = CARDS[id].colors || [CARDS[id].color]; return cs.every(c => colors.includes(c)); };
  const pool = BUILD_IDS().filter(inPair);
  const fams = [];
  for (const c of colors) {
    const score = {};
    for (const id of pool) { const d = CARDS[id]; if (d.color !== c) continue; const sf = famSupport(d);
      if (d.family && (d.type === 'spirit' || d.type === 'brave')) score[d.family] = (score[d.family] || 0) + rate(id);
      if (sf) score[sf] = (score[sf] || 0) + 1.5; }
    const best = Object.entries(score).sort((x, y) => y[1] - x[1])[0]; if (best) fams.push(best[0]);
  }
  return { pool, fams };
}
function mixedDeck(colors) {
  const r = MT_TUNED['m' + colors.join('-')] || {};
  const { pool, fams } = mixedPlan(colors);
  const MB = (typeof globalThis !== 'undefined' && globalThis.MIX_BONUS) || { bi: .02, fam: 0, sup: .02, min: 11 };
  const bonus = d => (r.arch ? ARCH[r.arch].bonus(d) * (r.scale || 1) : 0) + (d.colors && colors.every(c => d.colors.includes(c)) ? MB.bi : 0)
    + (fams.includes(d.family) ? MB.fam : 0) + (fams.includes(famSupport(d)) ? MB.sup : 0);
  let ids = bestDeck(pool, { quota: r.quota, bonus });
  // almeno 13 carte per colore: si scambiano le carte più deboli del colore in eccesso con le migliori dell'altro
  const has = (id, c) => (CARDS[id].colors || [CARDS[id].color]).includes(c), score = id => rate(id) + bonus(CARDS[id]);
  for (const c of colors) {
    for (let guard = 0; guard < 6 && ids.filter(id => has(id, c)).length < MB.min; guard++) {
      const other = colors.find(x => x !== c);
      const out = [...new Set(ids)].filter(id => !has(id, c) && CARDS[id].type !== 'nexus').sort((x, y) => score(x) - score(y))[0];
      const inn = pool.filter(id => has(id, c) && !ids.includes(id) && CARDS[id].type !== 'nexus').sort((x, y) => score(y) - score(x))[0];
      if (!out || !inn || !other) break;
      const n = ids.filter(id => id === out).length; ids = ids.filter(id => id !== out); for (let k = 0; k < n; k++) ids.push(inn);
    }
  }
  return ids;
}
// Mazzi dei personaggi: colori, carte chiave (2 copie) e forza (0 = carte deboli, 1 = le migliori)
// o.keyCopies = copie di ogni carta chiave, o.x = quante X-Rare diverse
// o.rares = quante rare può usare (le altre carte sono comuni)
function rivalDeckOf(colors, keys, power, o = {}) {
  let pool = poolOf(colors);
  if (o.rares != null) { const r = pool.filter(id => CARDS[id].rarity === 'R').sort((a, b) => rate(b) - rate(a)).slice(0, o.rares); pool = pool.filter(id => CARDS[id].rarity !== 'R' || r.includes(id)); }
  return buildFrom(pool, { skip: Math.round((1 - power) * 6), keys, ...o });
}

// ===== Mazzi competitivi e costruttore del «miglior mazzo» =====
// Sceglie 13-14 carte per quote di costo/tipo, punteggio = valutazione + bonus d'archetipo; rispetta le copie disponibili
// spiriti senza effetto del set Avanguardia: entrano nella quota «costo basso» solo se la ricetta lo chiede (o.van)
const isVan = id => { const n = +id.slice(1); return n >= 111 && n <= 116; };
function bestDeck(pool, o = {}) {
  const q = Object.assign({ low: 3, mid: 4, high: 2, magic: 2, brave: 1, x: 1, nexus: 0 }, o.quota || {});
  const avail = o.avail || (() => 3), score = id => rate(id) + (o.bonus ? o.bonus(CARDS[id]) : 0);
  const sorted = [...new Set(pool)].filter(id => avail(id) > 0).sort((a, b) => score(b) - score(a));
  const isSp = id => CARDS[id].type === 'spirit' && CARDS[id].rarity !== 'X' && CARDS[id].rarity !== 'K';
  const groups = [[id => CARDS[id].type === 'spirit' && Object.values(CARDS[id].symbols || {}).reduce((a, b) => a + b, 0) >= 2, q.dbl || 0], [id => isSp(id) && bc(id) <= 2 && (o.van || !isVan(id)), q.low], [id => isSp(id) && bc(id) >= 3 && bc(id) <= 4, q.mid], [id => isSp(id) && bc(id) >= 5, q.high],
    [id => CARDS[id].type === 'magic', q.magic], [id => CARDS[id].type === 'brave', q.brave], [id => CARDS[id].rarity === 'X' || CARDS[id].rarity === 'K', q.x],
    [id => CARDS[id].type === 'nexus', q.nexus]];
  const pick = []; for (const [f, n] of groups) pick.push(...sorted.filter(id => f(id) && !pick.includes(id)).slice(0, n));
  const ids = [];
  const add = id => { const n = Math.min(3, avail(id)); for (let k = 0; k < n && ids.length < 40; k++) ids.push(id); };
  for (const id of pick) add(id);
  for (const id of sorted) { if (ids.length >= 40) break; if (!pick.includes(id) && CARDS[id].type !== 'nexus') { pick.push(id); add(id); } }
  return ids;
}
const COLOR_ID = { red: 'distruzione degli spiriti in base ai BP', purple: 'rimozione dei core avversari', green: 'core extra ed esaurimento degli avversari', white: 'difesa, Armature e ritorno in mano', yellow: 'pesca, potenziamenti e cure', blue: 'indebolimento e svuotamento del mazzo avversario' };
const ARCH = {
  aggro: { name: 'Assalto', quota: { low: 5, mid: 5, high: 1, magic: 1, brave: 1, x: 0 },
    bonus: d => (baseCost(d) <= 3 ? .03 : -.02) + (hasKwd(d, 'clash') || hasKwd(d, 'double') ? .06 : 0) + ((d.effects || []).some(e => e.trigger === 'attack' || e.trigger === 'allyAttack') ? .03 : 0),
    desc: 'Mazzo veloce: riempie il campo di spiriti economici nei primi turni e attacca subito. Scontro e Doppio colpo costringono l\'avversario a sacrificare spiriti o a perdere vite in fretta; si vince prima che le sue carte grandi entrino in gioco.' },
  control: { name: 'Controllo', quota: { low: 2, mid: 4, high: 3, magic: 3, brave: 0, x: 1 },
    bonus: d => (['destroy', 'coreShoot', 'bounce', 'exhaust', 'weaken'].some(a => hasAct(d, a)) ? .06 : 0) + (hasKwd(d, 'armor') ? .05 : 0) + ((d.effects || []).some(e => ['block', 'allyBlock', 'lifeLost'].includes(e.trigger)) ? .03 : 0) + (hasAct(d, 'draw') ? .02 : 0) + (d.cost >= 5 ? .02 : 0),
    desc: 'Mazzo di controllo: blocca gli attacchi nei primi turni, elimina gli spiriti avversari con effetti e magie, poi chiude la partita con spiriti grandi e X-Rare a livello alto. Conviene tenere sempre uno spirito pronto a bloccare.' },
  combo: { name: 'Sinergia', quota: { low: 3, mid: 4, high: 2, magic: 1, brave: 2, x: 1 },
    bonus: d => (d.aura ? .08 : 0) + (d.discount ? .06 : 0) + ((d.effects || []).some(e => e.trigger === 'allyDestroyed') ? .04 : 0) + (d.type === 'brave' ? .06 : 0) + ((d.effects || []).some(e => e.soul) ? .05 : 0) + (d.rarity === 'X' ? .04 : 0),
    desc: 'Mazzo di sinergia: i bonus di colore rafforzano tutti gli spiriti, i Brave trasformano uno spirito in un campione e il Soul Core attiva gli effetti più forti. Va caricato di core: si punta al LV3 dello spirito migliore.' },
};
const COMPETITIVE = [];
{
  const CN = { red: 'Rosso', purple: 'Viola', green: 'Verde', white: 'Bianco', yellow: 'Giallo', blue: 'Blu' }, cols = Object.keys(CN);
  for (const c of cols) for (const a of ['aggro', 'control', 'combo']) COMPETITIVE.push({ id: `${a}-${c}`, name: `${ARCH[a].name} ${CN[c]}`, colors: [c], arch: a });
  for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) for (const a of ['aggro', 'control']) COMPETITIVE.push({ id: `${a}-${cols[i]}-${cols[j]}`, name: `${ARCH[a].name} ${CN[cols[i]]} e ${CN[cols[j]]}`, colors: [cols[i], cols[j]], arch: a });
  COMPETITIVE.push({ id: 'special-bicolor', name: 'Arcobaleno Bicolore', colors: cols, arch: 'combo', desc: 'Costruito attorno alle carte bicolore: ognuna conta come due colori, quindi le riduzioni dei costi e i bonus di colore si attivano spesso. Completa il mazzo con gli spiriti economici migliori di ogni colore. Versatile, con risposte per ogni avversario.', bonus: d => (d.colors ? .12 : 0), pool: () => Object.keys(CARDS).filter(id => CARDS[id].rarity !== 'K') });
  COMPETITIVE.push({ id: 'special-brave', name: 'Re dei Brave', colors: ['red', 'white'], arch: 'combo', desc: 'Pieno di Brave: ogni spirito di costo medio diventa una minaccia con BP e parole chiave extra. Si evocano spiriti solidi, si uniscono i Brave migliori e si attacca con Scontro e Doppio colpo.', bonus: d => (d.type === 'brave' ? .15 : 0) + (d.type === 'spirit' && d.cost >= 3 && d.cost <= 5 ? .04 : 0), quota: { low: 3, mid: 5, high: 1, magic: 0, brave: 4, x: 0 } });
  for (const k of COMPETITIVE) if (!k.desc) k.desc = ARCH[k.arch].desc + ' Colori: ' + k.colors.map(c => COLOR_ID[c]).join('; ') + '.';
}
// ricette ottimizzate con le simulazioni (quote, peso dello stile, % di vittoria nel torneo contro gli altri 49 mazzi competitivi)
const COMP_TUNED = {"aggro-red":{"quota":{"low":3,"mid":3,"high":1,"magic":2,"brave":2,"x":2,"nexus":1},"scale":0,"wr":51},"aggro-green":{"quota":{"low":5,"mid":4,"high":1,"magic":1,"brave":1,"x":1,"nexus":1},"scale":0,"wr":51},"aggro-yellow":{"quota":{"low":2,"mid":3,"high":1,"magic":2,"brave":2,"x":3,"nexus":2},"scale":0,"wr":46},"aggro-red-purple":{"quota":{"low":3,"mid":3,"high":1,"magic":2,"brave":2,"x":2,"nexus":1},"scale":0.7,"wr":50},"aggro-red-yellow":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":2},"scale":0,"wr":51},"aggro-purple-white":{"quota":{"low":2,"mid":4,"high":2,"magic":1,"brave":1,"x":3,"nexus":1},"scale":0,"wr":49},"aggro-green-white":{"quota":{"low":4,"mid":4,"high":1,"magic":1,"brave":1,"x":2,"nexus":1},"scale":0,"wr":57},"aggro-white-yellow":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":2},"scale":0,"wr":52},"special-bicolor":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":3,"nexus":1},"scale":0,"wr":46},"control-red":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":2,"nexus":1},"scale":0.7,"wr":54},"control-green":{"quota":{"low":2,"mid":4,"high":2,"magic":2,"brave":0,"x":3,"nexus":2},"scale":0.7,"wr":61},"control-yellow":{"quota":{"low":2,"mid":3,"high":3,"magic":3,"brave":0,"x":1,"nexus":2},"scale":0.7,"wr":50},"control-red-purple":{"quota":{"low":2,"mid":4,"high":2,"magic":2,"brave":1,"x":2,"nexus":0},"scale":0,"wr":49},"control-red-yellow":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":2,"nexus":1},"scale":0,"wr":40},"control-purple-white":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":1,"nexus":2},"scale":0,"wr":53},"control-green-white":{"quota":{"low":2,"mid":4,"high":2,"magic":2,"brave":0,"x":1,"nexus":2},"scale":0,"wr":51},"control-white-yellow":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":3,"nexus":2},"scale":0.7,"wr":45},"special-brave":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":2,"nexus":1},"scale":0,"wr":44},"combo-red":{"quota":{"low":2,"mid":3,"high":2,"magic":1,"brave":2,"x":2,"nexus":1},"scale":0.7,"wr":47},"combo-green":{"quota":{"low":2,"mid":3,"high":2,"magic":1,"brave":2,"x":1,"nexus":2},"scale":0,"wr":53},"combo-yellow":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":2,"nexus":2},"scale":0,"wr":52},"aggro-red-green":{"quota":{"low":3,"mid":3,"high":1,"magic":2,"brave":2,"x":1,"nexus":2},"scale":0.7,"wr":50},"aggro-red-blue":{"quota":{"low":2,"mid":3,"high":1,"magic":2,"brave":2,"x":3,"nexus":1},"scale":1,"wr":43,"barch":"control"},"aggro-purple-yellow":{"quota":{"low":2,"mid":4,"high":2,"magic":1,"brave":1,"x":3,"nexus":1},"scale":0,"wr":60},"aggro-green-yellow":{"quota":{"low":3,"mid":4,"high":2,"magic":1,"brave":1,"x":2,"nexus":1},"scale":0,"wr":52},"aggro-white-blue":{"quota":{"low":2,"mid":3,"high":1,"magic":2,"brave":2,"x":3,"nexus":1},"scale":0,"wr":50},"aggro-purple":{"quota":{"low":2,"mid":4,"high":2,"magic":1,"brave":1,"x":3,"nexus":2},"scale":0.7,"wr":46},"aggro-white":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":2},"scale":0,"wr":56},"aggro-blue":{"quota":{"low":3,"mid":4,"high":1,"magic":1,"brave":1,"x":2,"nexus":2},"scale":0,"wr":48},"control-red-green":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":1,"nexus":2},"scale":0.7,"wr":43},"control-red-blue":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":1,"nexus":2},"scale":0,"wr":45},"control-purple-yellow":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":2,"nexus":1},"scale":0.7,"wr":54},"control-green-yellow":{"quota":{"low":2,"mid":4,"high":2,"magic":2,"brave":1,"x":2,"nexus":0},"scale":0.7,"wr":58},"control-white-blue":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":3,"nexus":2},"scale":0,"wr":43},"control-purple":{"quota":{"low":2,"mid":4,"high":3,"magic":3,"brave":0,"x":1,"nexus":0},"scale":0.7,"wr":54},"control-white":{"quota":{"low":2,"mid":3,"high":3,"magic":3,"brave":0,"x":2,"nexus":2},"scale":0.7,"wr":51},"control-blue":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":3,"nexus":1},"scale":0,"wr":45},"aggro-red-white":{"quota":{"low":3,"mid":4,"high":1,"magic":1,"brave":1,"x":2,"nexus":2},"scale":0,"wr":47},"aggro-purple-green":{"quota":{"low":3,"mid":3,"high":1,"magic":2,"brave":2,"x":2,"nexus":1},"scale":0.7,"wr":56},"aggro-purple-blue":{"quota":{"low":2,"mid":3,"high":1,"magic":2,"brave":2,"x":3,"nexus":2},"scale":0,"wr":60},"aggro-green-blue":{"quota":{"low":4,"mid":4,"high":1,"magic":1,"brave":1,"x":1,"nexus":2},"scale":0,"wr":47},"aggro-yellow-blue":{"quota":{"low":2,"mid":4,"high":1,"magic":1,"brave":1,"x":3,"nexus":2},"scale":0,"wr":48},"combo-purple":{"quota":{"low":2,"mid":4,"high":2,"magic":2,"brave":1,"x":2,"nexus":0},"scale":0.7,"wr":47},"combo-white":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":3,"nexus":1},"scale":0,"wr":51},"combo-blue":{"quota":{"low":2,"mid":3,"high":2,"magic":1,"brave":2,"x":2,"nexus":1},"scale":0,"wr":52},"control-red-white":{"quota":{"low":2,"mid":3,"high":2,"magic":2,"brave":1,"x":2,"nexus":1},"scale":0,"wr":48},"control-purple-green":{"quota":{"low":2,"mid":3,"high":3,"magic":3,"brave":0,"x":2,"nexus":2},"scale":0,"wr":58},"control-purple-blue":{"quota":{"low":2,"mid":4,"high":2,"magic":2,"brave":0,"x":2,"nexus":1},"scale":0.7,"wr":44},"control-green-blue":{"quota":{"low":2,"mid":3,"high":3,"magic":3,"brave":0,"x":1,"nexus":2},"scale":0,"wr":50},"control-yellow-blue":{"quota":{"low":3,"mid":3,"high":1,"magic":2,"brave":2,"x":3,"nexus":1},"scale":0,"wr":43}};
for (const k of COMPETITIVE) Object.assign(k, COMP_TUNED[k.id] || {});
// mazzo consigliato: la ricetta del miglior mazzo competitivo con gli stessi colori, con le carte disponibili
function bestRecipe(cs) { return COMPETITIVE.filter(k => k.colors.length === cs.length && k.colors.every(c => cs.includes(c))).sort((a, b) => (b.wr || 0) - (a.wr || 0))[0]; }
function recommendedDeck(cs, avail) {
  const k = bestRecipe(cs), pool = BUILD_IDS().filter(id => cs.includes(CARDS[id].color));
  // v24.0: almeno 2 X-Rare diverse (6 copie) e un piccolo bonus al doppio simbolo, che riduce i costi del colore
  if (!k) return bestDeck(pool, { avail, quota: { x: 2, dbl: 2 }, bonus: d => symBonus(d, cs) });
  const A = ARCH[k.arch], bf = k.bonus || A.bonus, sc = k.scale ?? 1, q = Object.assign({}, A.quota, k.quota || {});
  q.x = Math.max(2, q.x || 0); q.dbl = 2;
  return bestDeck(pool, { avail, quota: q, bonus: d => bf(d) * sc + symBonus(d, cs) });
}
// % di vittoria contro i 50 mazzi competitivi (simulazioni): m = misti, t = a tema, c = personaggi della storia
const DECK_WR = {"mred-purple":48,"mpurple-white":52,"mwhite-yellow":52,"tt4":50,"tt10":45,"cnerissa":11,"csable":17,"mred-green":57,"mpurple-yellow":60,"mwhite-blue":56,"tt5":58,"ckel":34,"corrath":14,"mred-white":54,"mpurple-blue":52,"myellow-blue":45,"tt6":52,"caurin":24,"mred-yellow":49,"mgreen-white":54,"tt1":57,"tt7":65,"ccorvin":28,"mred-blue":44,"mgreen-yellow":57,"tt2":52,"tt8":45,"cmira":2,"cvarga":15,"mpurple-green":60,"mgreen-blue":57,"tt3":64,"tt9":53,"cbram":8,"ccorvin2":22};
function competitiveDeck(id) {
  const k = COMPETITIVE.find(x => x.id === id), A = ARCH[k.arch];
  const bf = k.barch ? ARCH[k.barch].bonus : (k.bonus || A.bonus), sc = k.scale ?? 1;
  const pool = k.pool ? k.pool() : BUILD_IDS().filter(id => k.colors.includes(CARDS[id].color));
  const van = (typeof globalThis !== 'undefined' && globalThis.VAN_ALL) ? true : (typeof globalThis !== 'undefined' && globalThis.VAN_ONLY) ? globalThis.VAN_ONLY === id : VAN_DECKS.includes(id);
  return bestDeck(pool, { quota: k.quota || A.quota, bonus: d => bf(d) * sc, van });
}
// ricette che usano gli spiriti Avanguardia nella quota «costo basso» (scelte con le simulazioni)
const VAN_DECKS = (typeof globalThis !== 'undefined' && globalThis.VAN_DECKS) || ['aggro-green', 'aggro-purple-blue', 'aggro-green-blue', 'aggro-blue', 'control-white-blue'];

// Mazzo iniziale della storia: monocolore, 40 carte, solo comuni di tutti i set scelte con la stessa curva dei mazzi dei bot
function starterDeck(color) {
  const commons = BUILD_IDS().filter(id => CARDS[id].color === color && CARDS[id].rarity === 'C' && !CARDS[id].colors);
  return buildFrom(commons, { skip: 0 });
}

// carte ibride (due colori): una gemma per colore. Con 2+ simboli si dividono tra i due colori;
// con 1 simbolo la gemma è divisa a metà e conta per entrambi i colori nelle riduzioni (le vite tolte non cambiano)
for (const d of Object.values(CARDS)) {
  if (!d.colors || d.colors.length < 2 || !d.symbols || d.type === 'magic') continue;
  const [c1, c2] = d.colors, n = Object.values(d.symbols).reduce((a, b) => a + b, 0);
  if (n >= 2) d.symbols = { [c1]: Math.ceil(n / 2), [c2]: Math.floor(n / 2) };
  else if (n === 1) d.hybridGem = [c1, c2];
}

// ===== Combo (v23.9): ruoli delle carte, combo per colore e per coppia di colori, punteggio di sinergia e mazzi a tema =====
const fxOf = d => [...(d.effects || []), ...(d.brave ? d.brave.effects || [] : [])];
const actOn = (d, trigs, acts) => fxOf(d).some(e => (!trigs || trigs.includes(e.trigger)) && e.actions.some(a => acts.includes(a.do)));
const kwOf = d => [...(d.kw || []), ...(d.brave ? d.brave.kw || [] : [])].map(k => k.k);
const TAGS = {
  atkKill: { it: 'distrugge quando attacca', f: d => actOn(d, ['attack', 'allyAttack'], ['destroy', 'destroyAll']) },
  blockRefresh: { it: 'si ripristina dopo il blocco', f: d => actOn(d, ['block', 'allyBlock'], ['refresh', 'rally']) || kwOf(d).includes('armor') && actOn(d, ['block'], ['boost']) },
  rally: { it: 'ripristina i tuoi spiriti', f: d => actOn(d, null, ['rally']) || actOn(d, ['attack'], ['refresh']) || kwOf(d).includes('assault') },
  pressure: { it: 'Scontro o Doppio colpo', f: d => kwOf(d).some(k => k === 'clash' || k === 'double') || fxOf(d).some(e => e.actions.some(a => a.do === 'grant')) },
  ramp: { it: 'core extra', f: d => actOn(d, null, ['coreCharge']) },
  big: { it: 'spirito grande', f: d => d.type === 'spirit' && baseCost(d) >= 5 },
  magic: { it: 'magia', f: d => d.type === 'magic' },
  flash: { it: 'magia Flash', f: d => d.type === 'magic' && fxOf(d).some(e => e.trigger === 'flash') },
  draw: { it: 'pesca', f: d => actOn(d, null, ['draw', 'seek']) },
  coreRemove: { it: 'toglie core', f: d => actOn(d, null, ['coreShoot']) },
  revive: { it: 'riprende dal Cimitero', f: d => actOn(d, null, ['revive', 'raise']) },
  exhaust: { it: 'esaurisce', f: d => actOn(d, null, ['exhaust']) },
  weaken: { it: 'indebolisce', f: d => actOn(d, null, ['weaken']) },
  bounce: { it: 'rimanda in mano', f: d => actOn(d, null, ['bounce']) },
  mill: { it: 'macina', f: d => actOn(d, null, ['mill']) },
  heal: { it: 'cura o barriera', f: d => actOn(d, null, ['heal', 'barrier']) },
  armor: { it: 'Armatura', f: d => kwOf(d).includes('armor') },
  nexusBreak: { it: 'rimuove i Nexus', f: d => actOn(d, null, ['smashNexus', 'bounceNexus', 'sealNexus']) },
  reaction: { it: 'reagisce all\'avversario', f: d => fxOf(d).some(e => /^foe/.test(e.trigger)) },
  swarm: { it: 'spirito economico', f: d => d.type === 'spirit' && baseCost(d) <= 2 },
};
const tagsOf = d => Object.keys(TAGS).filter(k => TAGS[k].f(d));
// a, b = ruoli; n = copie per lato perché la combo sia piena
const COMBOS = [
  { id: 'c-red', name: 'Furia dei Draghi', colors: ['red'], a: 'atkKill', b: 'pressure', desc: 'Scontro e Doppio colpo costringono a bloccare; gli spiriti che distruggono quando attaccano ripuliscono il campo.' },
  { id: 'c-purple', name: 'Mietitura', colors: ['purple'], a: 'coreRemove', b: 'revive', desc: 'Togli core agli spiriti nemici finché crollano, e riprendi dal Cimitero i tuoi caduti.' },
  { id: 'c-green', name: 'Foresta in Piena', colors: ['green'], a: 'ramp', b: 'big', desc: 'I core extra arrivano presto: gli spiriti grandi entrano in campo turni prima del previsto.' },
  { id: 'c-white', name: 'Muraglia Eterna', colors: ['white'], a: 'blockRefresh', b: 'bounce', desc: 'Difensori che si ripristinano dopo ogni blocco e spiriti nemici rimandati in mano.' },
  { id: 'c-yellow', name: 'Biblioteca Solare', colors: ['yellow'], a: 'draw', b: 'magic', desc: 'Pesca molto e trasforma le carte in magie al momento giusto.' },
  { id: 'c-blue', name: 'Marea Nera', colors: ['blue'], a: 'mill', b: 'weaken', desc: 'Indebolisci gli spiriti nemici in battaglia e svuota il mazzo avversario.' },
  { id: 'c-red-white', name: 'Muro e Fiamma', colors: ['white', 'red'], a: 'blockRefresh', b: 'atkKill', link: true, desc: 'Il bianco blocca e si ripristina (fase difensiva), il rosso distrugge quando attacca (fase offensiva). Le carte «se hai un altro spirito rosso/bianco» li legano.' },
  { id: 'c-red-purple', name: 'Crepuscolo Ardente', colors: ['purple', 'red'], a: 'coreRemove', b: 'atkKill', desc: 'Il viola abbassa il livello degli spiriti nemici, il rosso finisce quelli rimasti deboli.' },
  { id: 'c-red-green', name: 'Carica Selvaggia', colors: ['green', 'red'], a: 'ramp', b: 'pressure', desc: 'I core del verde alzano subito il livello degli attaccanti rossi con Scontro.' },
  { id: 'c-red-yellow', name: 'Lama Doppia', colors: ['yellow', 'red'], a: 'pressure', b: 'atkKill', link: true, desc: 'Il giallo dà Doppio colpo e potenziamenti, il rosso apre la strada distruggendo i bloccanti.' },
  { id: 'c-red-blue', name: 'Tempesta di Vapore', colors: ['blue', 'red'], a: 'weaken', b: 'atkKill', desc: 'Il blu toglie BP, così gli effetti di distruzione rossi colpiscono anche gli spiriti grandi.' },
  { id: 'c-purple-green', name: 'Palude Velenosa', colors: ['green', 'purple'], a: 'exhaust', b: 'coreRemove', desc: 'Il verde esaurisce i difensori, il viola toglie core: l\'avversario resta senza blocchi.' },
  { id: 'c-purple-white', name: 'Fortezza Maledetta', colors: ['white', 'purple'], a: 'blockRefresh', b: 'revive', desc: 'Il bianco regge gli attacchi, il viola riporta in campo ciò che cade.' },
  { id: 'c-purple-yellow', name: 'Eclissi', colors: ['yellow', 'purple'], a: 'draw', b: 'revive', desc: 'Pesca e ripresa dal Cimitero: non finisci mai le carte.' },
  { id: 'c-purple-blue', name: 'Patto degli Abissi', colors: ['blue', 'purple'], a: 'draw', b: 'coreRemove', link: true, desc: 'Il blu pesca e macina, il viola toglie core; le carte «se hai un altro spirito blu/viola» pescano di più.' },
  { id: 'c-green-white', name: 'Corazze Viventi', colors: ['green', 'white'], a: 'ramp', b: 'blockRefresh', desc: 'Core extra per alzare il livello dei difensori bianchi, che bloccano e si ripristinano.' },
  { id: 'c-green-yellow', name: 'Raccolto Solare', colors: ['green', 'yellow'], a: 'ramp', b: 'magic', link: true, desc: 'Il verde produce core, il giallo li spende in magie potenti (e i suoi Brave danno core se hai il verde).' },
  { id: 'c-green-blue', name: 'Maree e Radici', colors: ['green', 'blue'], a: 'ramp', b: 'weaken', desc: 'I core extra del verde alzano il livello degli spiriti, il blu indebolisce gli avversari in battaglia: ogni scambio è a tuo favore.' },
  { id: 'c-white-yellow', name: 'Santuario', colors: ['white', 'yellow'], a: 'heal', b: 'blockRefresh', desc: 'Cure e barriere proteggono le vite mentre i difensori bianchi tengono il campo.' },
  { id: 'c-white-blue', name: 'Ghiacciaio', colors: ['white', 'blue'], a: 'bounce', b: 'blockRefresh', desc: 'Rimanda in mano gli attaccanti e blocca tutto il resto.' },
  { id: 'c-yellow-blue', name: 'Flash e Riflessi', colors: ['yellow', 'blue'], a: 'draw', b: 'weaken', desc: 'Il giallo pesca e potenzia, il blu indebolisce gli spiriti nemici in battaglia: hai sempre la risposta giusta.' },
];
// peso del tema per ogni combo, scelto con le simulazioni contro i 50 mazzi competitivi
const COMBO_W_TUNED = {"c-red":0.01,"c-green":0.01,"c-yellow":0,"c-red-white":0.01,"c-red-green":0.01,"c-red-blue":0.01,"c-purple-white":0.03,"c-purple-blue":0.04,"c-green-yellow":0.01,"c-white-yellow":0.01,"c-yellow-blue":0.01,"c-purple":0,"c-white":0.01,"c-blue":0.01,"c-red-purple":0.01,"c-red-yellow":0.01,"c-purple-green":0.01,"c-purple-yellow":0.01,"c-green-white":0.02,"c-green-blue":0.02,"c-white-blue":0.04};
for (const k of COMBOS) k.w = COMBO_W_TUNED[k.id] ?? .02;
const COMBO_N = 10;
const colsOfIds = ids => { const n = {}; for (const id of ids) for (const c of CARDS[id].colors || [CARDS[id].color]) n[c] = (n[c] || 0) + 1; return n; };
// rapporto di un mazzo: combo attive (0–1), carte che le compongono, punteggio di sinergia 0–100
function comboReport(ids) {
  const cc = colsOfIds(ids), main = Object.keys(cc).sort((a, b) => cc[b] - cc[a]).slice(0, 2), tg = {};
  for (const id of ids) for (const t of tagsOf(CARDS[id])) (tg[t] = tg[t] || []).push(id);
  const n = t => (tg[t] || []).length;
  const list = COMBOS.filter(k => k.colors.every(c => cc[c] >= 6)).map(k => {
    let a = n(k.a), b = n(k.b);
    // le carte «se hai un altro spirito di colore X» contano come mezza combo in più
    const links = ids.filter(id => fxOf(CARDS[id]).some(e => e.if && e.if.ally && k.colors.includes(e.if.ally) && k.colors.includes(CARDS[id].color) && CARDS[id].color !== e.if.ally)).length;
    const act = Math.min(1, a / COMBO_N) * .5 + Math.min(1, b / COMBO_N) * .5 + Math.min(.2, links * .04);
    return { ...k, na: a, nb: b, links, act: Math.min(1, act) };
  }).sort((x, y) => y.act - x.act || y.colors.length - x.colors.length);
  const two = ids.length ? (cc[main[0]] || 0) + (main[1] ? cc[main[1]] : 0) : 0;
  const consist = ids.length ? Math.min(1, two / ids.length) : 0;
  const curve = ids.length ? 1 - Math.min(1, Math.abs(ids.filter(id => CARDS[id].type === 'spirit' && baseCost(CARDS[id]) <= 3).length / ids.length - .45) * 2) : 0;
  const s1 = list[0] ? list[0].act : 0, top = list.slice(0, 2);
  const conc = ids.length ? ids.filter(id => top.some(k => TAGS[k.a].f(CARDS[id]) || TAGS[k.b].f(CARDS[id]))).length / ids.length : 0;
  const links = Math.min(1, (list[0] ? list[0].links : 0) / 6);
  // doppio simbolo: utile quanto più il mazzo ha carte costose da far scontare
  const dbl = ids.filter(id => CARDS[id].type === 'spirit' && symN(CARDS[id]) >= 2).length, costly = ids.filter(id => CARDS[id].cost >= 5).length;
  const symNeed = Math.max(3, Math.min(9, Math.round(costly / 2))), symF = Math.min(1, dbl / symNeed);
  const raw = s1 * .33 + conc * .27 + consist * .13 + curve * .09 + links * .09 + symF * .09;
  const score = Math.max(0, Math.min(100, Math.round((raw - .45) / .5 * 100)));
  return { combos: list, score, tags: tg, main, dbl, symNeed };
}
// carte consigliate per completare le combo del mazzo (rispettando le copie disponibili)
function comboSuggest(ids, avail, max = 8) {
  const R = comboReport(ids), cnt = {}; ids.forEach(id => cnt[id] = (cnt[id] || 0) + 1);
  const want = R.combos.filter(k => k.act < 1).slice(0, 2), out = [];
  const cs = R.main.length ? R.main : Object.keys(colsOfIds(ids));
  const ok = id => { const d = CARDS[id]; return d.rarity !== 'K' && (d.colors || [d.color]).every(c => cs.includes(c)) && (cnt[id] || 0) < Math.min(maxCopiesOf(id), avail(id)); };
  for (const k of want) for (const side of [k.na <= k.nb ? k.a : k.b, k.na <= k.nb ? k.b : k.a]) {
    const cands = Object.keys(CARDS).filter(id => ok(id) && TAGS[side].f(CARDS[id]) && !out.some(o => o.id === id)).sort((a, b) => rate(b) - (CARDS[b].rarity === 'X' ? .06 : 0) - rate(a) + (CARDS[a].rarity === 'X' ? .06 : 0)).slice(0, 3);
    for (const id of cands) out.push({ id, why: `${k.name}: ${TAGS[side].it}` });
  }
  // doppio simbolo: se il mazzo ne ha meno di quanti gliene servono
  if (R.dbl < R.symNeed) for (const id of Object.keys(CARDS).filter(id => ok(id) && CARDS[id].type === 'spirit' && symN(CARDS[id]) >= 2).sort((a, b) => rate(b) - rate(a)).slice(0, 2))
    if (!out.some(o => o.id === id)) out.unshift({ id, why: 'doppio simbolo: riduce di 2 i costi del colore' });
  // carte di collegamento tra i due colori
  if (cs.length === 2) for (const id of Object.keys(CARDS).filter(id => ok(id) && fxOf(CARDS[id]).some(e => e.if && e.if.ally && cs.includes(e.if.ally) && e.if.ally !== CARDS[id].color)))
    if (!out.some(o => o.id === id)) out.push({ id, why: 'collega i due colori' });
  return out.slice(0, max);
}
// doppio simbolo: conta 2 per le riduzioni dei costi del suo colore e toglie 2 vite
const symN = d => Object.values(d.symbols || {}).reduce((a, b) => a + b, 0);
const symBonus = (d, cs) => d.type === 'spirit' && symN(d) >= 2 && (d.colors || [d.color]).every(c => cs.includes(c)) ? .04 : 0;
const maxCopiesOf = id => CARDS[id].rarity === 'Z' ? 1 : 3;
// mazzo costruito attorno a una combo
function comboDeck(id, avail) {
  const k = COMBOS.find(x => x.id === id), pool = poolOf(k.colors);
  const CW = (typeof globalThis !== 'undefined' && globalThis.COMBO_W != null) ? globalThis.COMBO_W : (k.w ?? .02);
  const bonus = d => (TAGS[k.a].f(d) ? CW : 0) + (TAGS[k.b].f(d) ? CW : 0) + (fxOf(d).some(e => e.if && e.if.ally && k.colors.includes(e.if.ally)) ? CW * .7 : 0);
  let ids = bestDeck(pool, { avail, quota: { low: 3, mid: 4, high: 2, magic: 2, brave: 1, x: k.colors.length === 1 ? 3 : 2, dbl: 2, nexus: 1 }, bonus: d => bonus(d) + symBonus(d, k.colors) });
  // almeno 13 carte per colore nelle combo a due colori
  if (k.colors.length === 2) for (const c of k.colors) for (let g = 0; g < 6 && ids.filter(i => (CARDS[i].colors || [CARDS[i].color]).includes(c)).length < 13; g++) {
    const sc = i => rate(i) + bonus(CARDS[i]);
    const out = [...new Set(ids)].filter(i => !(CARDS[i].colors || [CARDS[i].color]).includes(c) && CARDS[i].type !== 'nexus').sort((x, y) => sc(x) - sc(y))[0];
    const inn = pool.filter(i => (CARDS[i].colors || [CARDS[i].color]).includes(c) && !ids.includes(i) && avail(i) > 0 && CARDS[i].type !== 'nexus').sort((x, y) => sc(y) - sc(x))[0];
    if (!out || !inn) break; const m = ids.filter(i => i === out).length; ids = ids.filter(i => i !== out); for (let q = 0; q < Math.min(m, avail(inn), 3); q++) ids.push(inn);
  }
  return ids;
}

// v24.2: carte correlate a una carta (stessa famiglia, combo, collegamenti tra colori, doppio simbolo); cols = colori ammessi
function relatedOf(id, cols, max = 8) {
  const d = CARDS[id]; if (!d) return [];
  const dc = d.colors || [d.color], ok = cols && cols.length ? [...new Set([...cols, ...dc])] : dc;
  const myTags = new Set(tagsOf(d)), out = [];
  const famRef = x => fxOf(x).some(e => e.ifFam === d.family) || (x.kw || []).some(k => k.fam === d.family || k.family === d.family);
  for (const oid of Object.keys(CARDS)) {
    if (oid === id) continue; const o = CARDS[oid]; if (['K'].includes(o.rarity)) continue;
    const oc = o.colors || [o.color]; if (!oc.every(c => ok.includes(c))) continue;
    let sc = 0, why = '';
    const add = (v, w) => { if (v > sc) { sc = v; why = w; } else sc += v * .3; };
    if (d.family && o.family === d.family && d.type === 'spirit' && o.type === 'spirit') add(1.1, `stessa famiglia (${d.family})`);
    if (d.family && famRef(o)) add(2.4, `potenzia i ${d.family}`);
    if (famRef(d) && o.family && fxOf(d).some(e => e.ifFam === o.family)) add(2.2, `${d.name} potenzia i ${o.family}`);
    if (fxOf(o).some(e => e.if && e.if.ally && dc.includes(e.if.ally) && !oc.includes(e.if.ally))) add(2, 'si attiva con questo colore');
    if (fxOf(d).some(e => e.if && e.if.ally && oc.includes(e.if.ally) && !dc.includes(e.if.ally)) && o.type === 'spirit') add(1.6, 'attiva il suo effetto');
    for (const k of COMBOS) {
      if (!k.colors.some(c => dc.includes(c)) || !k.colors.every(c => ok.includes(c))) continue;
      if (myTags.has(k.a) && TAGS[k.b].f(o)) add(1.6, `${k.name}: ${TAGS[k.b].it}`);
      else if (myTags.has(k.b) && TAGS[k.a].f(o)) add(1.6, `${k.name}: ${TAGS[k.a].it}`);
    }
    if (d.type === 'spirit' && d.cost >= 5 && o.type === 'spirit' && symN(o) >= 2 && oc.some(c => dc.includes(c))) add(1.2, 'doppio simbolo: riduce il suo costo');
    if (d.type === 'brave' && o.type === 'spirit' && o.cost >= (d.brave.minCost || 0) && oc.some(c => dc.includes(c))) add(.8, 'spirito su cui unire il Brave');
    if (sc > 0) out.push({ id: oid, sc: sc + (CARD_RATING[oid] || .5) - .5, why });
  }
  // varietà: al massimo 3 per motivo
  const seen = {}, res = [];
  for (const x of out.sort((a, b) => b.sc - a.sc)) { const k = x.why.split(':')[0].split('(')[0]; if ((seen[k] = (seen[k] || 0) + 1) > 3) continue; res.push(x); if (res.length >= max) break; }
  return res;
}

if (typeof module !== 'undefined') module.exports = { mixedPlan, CARDS, COLOR_KEYS, cardsOfColor, buildFrom, presetDeck, mixedDeck, MT_TUNED, recommendedDeck, bestRecipe, DECK_WR, starterDeck, themeDeck, THEMES, rivalDeckOf, CARD_RATING, COMPETITIVE, competitiveDeck, bestDeck, COMBOS, comboReport, comboSuggest, comboDeck, TAGS, tagsOf, symN, relatedOf };
