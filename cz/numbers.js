// Czech numbers, time, dates, months and seasons: generated drills (no book content, safe to ship unencrypted).
window.CZNUM = (() => {
  const U = ['nula', 'jedna', 'dva', 'tři', 'čtyři', 'pět', 'šest', 'sedm', 'osm', 'devět', 'deset', 'jedenáct', 'dvanáct', 'třináct', 'čtrnáct', 'patnáct', 'šestnáct', 'sedmnáct', 'osmnáct', 'devatenáct'];
  const T = ['', '', 'dvacet', 'třicet', 'čtyřicet', 'padesát', 'šedesát', 'sedmdesát', 'osmdesát', 'devadesát'];
  const H = ['', 'sto', 'dvě stě', 'tři sta', 'čtyři sta', 'pět set', 'šest set', 'sedm set', 'osm set', 'devět set'];
  const K = n => n === 1 ? 'tisíc' : n <= 4 ? `${U[n] === 'dva' ? 'dva' : U[n]} tisíce` : `${words(n)} tisíc`;
  // counting form 0–9999 ("dvacet jedna", "dva tisíce dvacet šest")
  function words(n) {
    if (n < 20) return U[n];
    const parts = [];
    if (n >= 1000) { parts.push(K(Math.floor(n / 1000))); n %= 1000; }
    if (n >= 100) { parts.push(H[Math.floor(n / 100)]); n %= 100; }
    if (n >= 20) { parts.push(T[Math.floor(n / 10)]); n %= 10; if (n) parts.push(U[n]); }
    else if (n > 0) parts.push(U[n]);
    return parts.join(' ');
  }
  const ORD = ['', 'prvního', 'druhého', 'třetího', 'čtvrtého', 'pátého', 'šestého', 'sedmého', 'osmého', 'devátého', 'desátého', 'jedenáctého', 'dvanáctého', 'třináctého', 'čtrnáctého', 'patnáctého', 'šestnáctého', 'sedmnáctého', 'osmnáctého', 'devatenáctého', 'dvacátého'];
  const ordGen = d => d <= 20 ? ORD[d] : d < 30 ? `dvacátého ${ORD[d - 20]}` : d === 30 ? 'třicátého' : 'třicátého prvního';
  const M_NOM = ['leden', 'únor', 'březen', 'duben', 'květen', 'červen', 'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec'];
  const M_GEN = ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];
  const M_LOC = ['v lednu', 'v únoru', 'v březnu', 'v dubnu', 'v květnu', 'v červnu', 'v červenci', 'v srpnu', 'v září', 'v říjnu', 'v listopadu', 'v prosinci'];
  const M_AZ = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
  const SEASON = [['zima', 'v zimě', 'qış'], ['jaro', 'na jaře', 'yaz'], ['léto', 'v létě', 'yay'], ['podzim', 'na podzim', 'payız']];
  const seasonOf = m => [0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 0][m];
  const DAYS = [['pondělí', 'v pondělí', 'bazar ertəsi'], ['úterý', 'v úterý', 'çərşənbə axşamı'], ['středa', 've středu', 'çərşənbə'], ['čtvrtek', 've čtvrtek', 'cümə axşamı'], ['pátek', 'v pátek', 'cümə'], ['sobota', 'v sobotu', 'şənbə'], ['neděle', 'v neděli', 'bazar']];
  // time: hour 1–12
  const ACC = ['', 'jednu', 'dvě', 'tři', 'čtyři', 'pět', 'šest', 'sedm', 'osm', 'devět', 'deset', 'jedenáct', 'dvanáct'];
  const HALF = ['', 'jedné', 'druhé', 'třetí', 'čtvrté', 'páté', 'šesté', 'sedmé', 'osmé', 'deváté', 'desáté', 'jedenácté', 'dvanácté'];
  const nextH = h => h % 12 + 1;
  function timePhrase(h, m) {
    if (m === 0) return h === 1 ? 'Je jedna hodina.' : h <= 4 ? `Jsou ${ACC[h]} hodiny.` : `Je ${ACC[h]} hodin.`;
    if (m === 15) return `Je čtvrt na ${ACC[nextH(h)]}.`;
    if (m === 30) return `Je půl ${HALF[nextH(h)]}.`;
    return `Je tři čtvrtě na ${ACC[nextH(h)]}.`;
  }
  // number + noun agreement (1 / 2–4 / 0 and 5+); compound 21–24 etc. are avoided on purpose
  const NOUNS = [['koruna', 'koruny', 'korun', 'f', 'kron'], ['rok', 'roky', 'let', 'm', 'il'], ['hodina', 'hodiny', 'hodin', 'f', 'saat'], ['minuta', 'minuty', 'minut', 'f', 'dəqiqə'],
    ['den', 'dny', 'dní', 'm', 'gün'], ['měsíc', 'měsíce', 'měsíců', 'm', 'ay'], ['dítě', 'děti', 'dětí', 'n', 'uşaq'], ['člověk', 'lidé', 'lidí', 'm', 'adam']];
  const numFor = (n, g) => n === 1 ? ({ m: 'jeden', f: 'jedna', n: 'jedno' })[g] : n === 2 ? (g === 'm' ? 'dva' : 'dvě') : words(n);

  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const mix = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const uniq = (right, gen, n = 3) => { const s = new Set([right]); let guard = 0; while (s.size < n + 1 && guard++ < 50) s.add(gen()); return mix([...s]); };
  const near = n => { const s = String(n), c = [n + pick([1, -1, 10, -10, 100, -100]).valueOf()];
    if (s.length > 1) c.push(+s.split('').reverse().join('')); if (n % 10 === 5 && n < 100) c.push(n * 10); if (n >= 50 && n % 10 === 0 && n < 100) c.push(n / 10 + 10);
    return Math.max(0, pick(c)); };
  const RANGES = { easy: [0, 100], mid: [100, 999], hard: [1000, 9999], year: [1900, 2030] };

  const DRILLS = {
    listen: { emoji: '🎧', az: 'Dinlə və yaz', sub: 'Çex səsi rəqəmi deyir, sən rəqəmlə yazırsan', make(level) {
      const kind = level === 'price' ? 'price' : level === 'phone' ? 'phone' : 'num';
      if (kind === 'phone') { const d = `${pick([6, 7])}${R(0, 9)}${R(0, 9)} ${R(100, 999)} ${R(100, 999)}`; return { q: 'Telefon nömrəsini yaz', say: d.split(' ').map(g => g.split('').join(' ')).join(', '), input: d.replace(/\s/g, ''), shown: d }; }
      const [a, b] = RANGES[kind === 'price' ? 'mid' : level] || RANGES.easy, n = R(a, b);
      return kind === 'price' ? { q: 'Neçə kron? Rəqəmlə yaz', say: `${n} ${n === 1 ? 'koruna' : n <= 4 ? 'koruny' : 'korun'}`, input: String(n), shown: `${n} Kč` }
        : { q: 'Hansı rəqəmi eşitdin?', say: String(n), input: String(n), shown: String(n) };
    } },
    w2n: { emoji: '🔢', az: 'Söz → rəqəm', sub: '„tři sta čtyřicet sedm“ hansıdır?', make(level) {
      const [a, b] = RANGES[level] || RANGES.easy, n = R(a, b);
      return { q: words(n), say: String(n), opts: uniq(n, () => near(n)).map(String), right: String(n) }; } },
    n2w: { emoji: '✍️', az: 'Rəqəm → söz', sub: 'Rəqəmi gör, çexcəsini seç', make(level) {
      const [a, b] = RANGES[level] || RANGES.easy, n = R(a, b);
      return { q: String(n), say: String(n), opts: uniq(n, () => near(n)).map(words), right: words(n) }; } },
    clock: { emoji: '🕐', az: 'Saat neçədir?', sub: 'půl třetí = 2:30, yox 3:30!', make() {
      const h = R(1, 12), m = pick([0, 15, 30, 45]), right = timePhrase(h, m);
      const alt = () => { const x = pick([[h, m], [nextH(h), m], [h === 1 ? 12 : h - 1, m], [h, pick([0, 15, 30, 45])]]); return timePhrase(x[0], x[1]); };
      return { clock: [h, m], q: 'Saat neçədir?', say: right, opts: uniq(right, alt), right }; } },
    clockListen: { emoji: '⏰', az: 'Dinlə: saatı tap', sub: 'Eşit və rəqəmlə saatı seç', make() {
      const h = R(1, 12), m = pick([0, 15, 30, 45]), fmt = (a, b) => `${a}:${String(b).padStart(2, '0')}`, right = fmt(h, m);
      const alt = () => { const x = pick([[nextH(h), m], [h === 1 ? 12 : h - 1, m], [h, pick([0, 15, 30, 45])], [nextH(h), (m + 30) % 60]]); return fmt(x[0], x[1]); };
      return { q: 'Hansı saatı eşitdin?', say: timePhrase(h, m), hideSay: true, opts: uniq(right, alt), right }; } },
    date: { emoji: '📅', az: 'Tarix', sub: '15. 3. = patnáctého března', make() {
      const d = R(1, 31), m = R(0, 11), right = `${ordGen(d)} ${M_GEN[m]}`;
      const alt = () => pick([`${ordGen(Math.min(31, Math.max(1, d + pick([1, -1, 10, -10]))))} ${M_GEN[m]}`, `${ordGen(d)} ${M_GEN[(m + pick([1, 11])) % 12]}`, `${ordGen(d)} ${M_NOM[m]}`]);
      return { q: `${d}. ${m + 1}.`, say: right, opts: uniq(right, alt), right }; } },
    dateListen: { emoji: '🎂', az: 'Dinlə: tarixi tap', sub: 'Ad günü, həkim, imtahan tarixləri', make() {
      const d = R(1, 31), m = R(0, 11), right = `${d}. ${m + 1}.`, ctx = pick(['Narodila jsem se', 'Mám objednávku k lékaři', 'Zkouška je', 'Přijedu']);
      const alt = () => pick([`${Math.min(31, Math.max(1, d + pick([1, -1, 10])))}. ${m + 1}.`, `${d}. ${(m + pick([1, 11])) % 12 + 1}.`]);
      return { q: 'Hansı tarixi eşitdin?', say: `${ctx} ${ordGen(d)} ${M_GEN[m]}.`, hideSay: true, opts: uniq(right, alt), right }; } },
    months: { emoji: '🗓️', az: 'Aylar, günlər, fəsillər', sub: 'v lednu, ve středu, na jaře…', make() {
      const t = R(0, 4), m = R(0, 11), dd = R(0, 6), s = seasonOf(m);
      if (t === 0) return { q: `„${M_AZ[m]}“ çexcə necədir?`, say: M_NOM[m], opts: uniq(M_NOM[m], () => pick(M_NOM)), right: M_NOM[m] };
      if (t === 1) return { q: `yanvarda = „v lednu“. „${M_AZ[m]}“ ayında = ?`, say: M_LOC[m], opts: uniq(M_LOC[m], () => pick(M_LOC)), right: M_LOC[m] };
      if (t === 2) return { q: `${M_NOM[m]}: hansı fəsildir?`, say: SEASON[s][0], opts: mix(SEASON.map(x => `${x[0]} (${x[2]})`)), right: `${SEASON[s][0]} (${SEASON[s][2]})` };
      if (t === 3) return { q: `„${SEASON[s][2]}da“ çexcə necədir?`, say: SEASON[s][1], opts: mix(SEASON.map(x => x[1])), right: SEASON[s][1] };
      return { q: `„${DAYS[dd][2]}“ günü → ?`, say: DAYS[dd][1], opts: uniq(DAYS[dd][1], () => pick(DAYS)[1]), right: DAYS[dd][1] };
    } },
    agree: { emoji: '💰', az: 'Rəqəm + isim', sub: '1 koruna · 2 koruny · 5 korun', make() {
      const N = pick(NOUNS), n = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20, 30, 50, 100]), form = n === 1 ? N[0] : n <= 4 ? N[1] : N[2];
      const right = `${numFor(n, N[3])} ${form}`;
      return { q: `${n} × ${N[0]} (${N[4]})`, say: right, opts: mix([...new Set([right, `${numFor(n, N[3])} ${N[0]}`, `${numFor(n, N[3])} ${N[1]}`, `${numFor(n, N[3])} ${N[2]}`])]), right }; } },
  };
  return { words, ordGen, timePhrase, M_NOM, M_GEN, DRILLS };
})();
