// ねずみと場面の絵(SVG、幅400 高さ260)。st は場面の状態:
// angry(調べる前から) calm(落ち着いた後) good maa(まあいっか) bad silent(選んだ一言の後)
(function (root) {
  const LOOK = {
    sis: { f: '#b98a63', d: '#8f6543', c: '#e4572e', s: 1 },
    bro: { f: '#d9b48a', d: '#b08a5e', c: '#3a86c8', s: .74 },
    mom: { f: '#a9836a', d: '#7d5c47', c: '#7a4e9e', s: 1.24 },
    dad: { f: '#8d8078', d: '#665a53', c: '#35684a', s: 1.32 },
    pal: { f: '#efe6d8', d: '#c9b89e', c: '#e0a100', s: 1 },
  };
  const L = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const P = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const R = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const C = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const E = (x, y, a, b, c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
  const K = '#2b2320';

  function face(m) {
    const eye = C(-12, -80, 3.6, K) + C(12, -80, 3.6, K) + C(-10.8, -81.2, 1.2, '#fff') + C(13.2, -81.2, 1.2, '#fff');
    const shut = L('M-17 -80q5 5 10 0M7 -80q5 5 10 0', K, 2.6), smile = L('M-7 -62q7 7 14 0', K, 2.4), frown = L('M-7 -58q7 -7 14 0', K, 2.4);
    return {
      angry: eye + L('M-19 -92l12 5M19 -92l-12 5', K, 3) + P('M-8 -56q8 -10 16 0Z', '#7c1f1f') + E(-20, -70, 5, 3.4, '#ee6a50') + E(20, -70, 5, 3.4, '#ee6a50'),
      cry: shut + L('M-18 -88l9 -3M18 -88l-9 -3', K, 2.4) + frown + P('M-15 -74q-5 9 0 11q5 -2 0 -11ZM15 -74q-5 9 0 11q5 -2 0 -11Z', '#4aa3df'),
      sad: eye + L('M-18 -88l9 -4M18 -88l-9 -4', K, 2.4) + frown,
      calm: eye + L('M-5 -61h10', K, 2.4),
      happy: L('M-17 -78q5 -6 10 0M7 -78q5 -6 10 0', K, 2.6) + smile + E(-20, -70, 5, 3, '#f2a08c') + E(20, -70, 5, 3, '#f2a08c'),
      yawn: L('M-17 -80h10M7 -80h10', K, 2.6) + L('M-19 -92l12 4M19 -92l-12 4', K, 2.6) + E(0, -59, 7, 8, '#7c1f1f') + P('M22 -76q-4 7 0 9q4 -2 0 -9Z', '#4aa3df'),
      sleep: shut + L('M-4 -61h8', K, 2.2),
      wow: eye + E(0, -60, 4, 5, '#7c1f1f'),
    }[m];
  }
  // x は中心、y は足もと
  function mouse(who, x, y, m, o = {}) {
    const k = LOOK[who], up = o.arms === 'up', out = o.arms === 'out';
    const arm = up ? L('M-20 -42L-36 -62M20 -42L36 -62', k.f, 8) : out ? L('M-20 -40L-40 -38M20 -40L40 -38', k.f, 8) : m === 'angry' ? L('M-20 -42L-34 -28L-22 -20M20 -42L34 -28L22 -20', k.f, 8) : L('M-20 -42L-27 -20M20 -42L27 -20', k.f, 8);
    const cloth = o.sweater ? P('M-20 -52Q-32 -10 -30 -8H30Q32 -10 20 -52Z', '#d8c3a0') + L('M-26 -24h52M-25 -34h50', '#b89a6c', 3) + R(-16, -56, 32, 9, '#c9ae80', 4) + L('M-22 -44L-32 -22M22 -44L32 -22', '#d8c3a0', 12)
      : P('M-17 -52Q-26 -10 -26 -8H26Q26 -10 17 -52Z', k.c);
    const extra = { sis: P('M-2 -112l-14 -8v15ZM2 -112l14 -8v15Z', k.c) + C(0, -112, 4, '#ffd166'), mom: P('M-12 -46h24l5 36h-34Z', '#fff3df') , dad: `<g fill="none" stroke="${K}" stroke-width="2">${'<circle cx="-12" cy="-80" r="8"/><circle cx="12" cy="-80" r="8"/>'}<path d="M-4 -80h8"/></g>`, bro: L('M-24 -22h48M-22 -34h44', '#fff', 4), pal: C(0, -38, 3, '#fff') + C(0, -24, 3, '#fff') }[who];
    return `<g transform="translate(${x} ${y}) scale(${k.s * (o.scale || 1) * (o.flip ? -1 : 1)} ${k.s * (o.scale || 1)})">`
      + L('M20 -14Q46 -6 44 -30Q43 -42 52 -44', k.d, 4) + (o.sit ? '' : (o.boots ? L('M-10 -10v7h-5M10 -10v7h5', o.boots, 13) : L('M-10 -8v5M10 -8v5', k.d, 9)))
      + (o.sweater ? cloth : arm + cloth) + (o.hands ? C(-41, -38, 7, o.hands) + C(41, -38, 7, o.hands) : '') + (who === 'sis' && o.sweater ? '' : who === 'sis' || who === 'dad' ? '' : extra)
      + C(-25, -104, 15, k.d) + C(25, -104, 15, k.d) + C(-25, -103, 9, '#f3b7a2') + C(25, -103, 9, '#f3b7a2')
      + E(0, -78, 31, 26, k.f) + E(0, -65, 15, 11, '#fbeedd') + E(0, -71, 4.5, 3.4, '#8c3b34') + L('M-16 -67l-15 -2M-16 -63l-14 3M16 -67l15 -2M16 -63l14 3', k.d, 1.4)
      + face(m) + (who === 'sis' || who === 'dad' ? extra : '')
      + (o.hat ? P('M-22 -98q0 -24 22 -24t22 24Z', o.hat) + R(-30, -101, 60, 7, o.hat, 3) : '')
      + (m === 'angry' ? L('M36 -112l8 -8M40 -100l12 -2M-36 -112l-8 -8M-40 -100l-12 -2', '#e4572e', 4) : '') + '</g>';
  }
  const heart = (x, y) => P(`M${x} ${y}c-14 -10 -10 -20 -3 -20c3 0 3 3 3 4c0 -1 0 -4 3 -4c7 0 11 10 -3 20Z`, '#e4572e');
  const spark = (x, y) => P(`M${x} ${y - 9}l2.500 6.500l6.500 2.500l-6.500 2.500l-2.500 6.500l-2.500 -6.500l-6.500 -2.500l6.500 -2.500Z`, '#ffd166');
  const note = (x, y, t, s = 20) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="800" fill="${K}" text-anchor="middle">${t}</text>`;
  const plate = (x, y) => E(x, y, 24, 8, '#c8d5da') + E(x, y - 2, 23, 7, '#fff') + E(x, y - 2, 14, 4, '#e3ebee');
  const riceball = (x, y) => P(`M${x} ${y - 24}q5 0 16 19q2 5 -3 5h-26q-5 0 -3 -5q11 -19 16 -19Z`, '#fff') + R(x - 7, y - 10, 14, 10, '#24352c', 1);
  const room = (wall, floor) => R(0, 0, 400, 260, wall) + R(0, 178, 400, 82, floor) + R(0, 174, 400, 6, '#fff');
  const table = (x, y, w, c) => R(x + 8, y, 8, 52, '#7b4f31') + R(x + w - 16, y, 8, 52, '#7b4f31') + R(x, y - 6, w, 12, c, 4);
  const block = (x, y, c) => R(x, y, 22, 22, c, 3) + R(x + 4, y + 4, 14, 14, '#ffffff55', 2);
  // 頭の中のふきだし。調べるまでは「?」だけ
  const bubble = (x, y, open, art, tx, ty) => `<g>${C(tx, ty, 4, '#fff')}${C((tx * 2 + x) / 3, (ty * 2 + y + 22) / 3, 6, '#fff')}${E(x, y, 44, 27, '#fff')}${open ? art : note(x, y + 9, '？', 26)}</g>`;
  const teaArt = (x, y) => P(`M${x - 13} ${y - 5}h22q0 17 -11 17t-11 -17Z`, '#e4572e') + L(`M${x + 9} ${y - 1}q9 0 0 8`, '#e4572e', 3) + L(`M${x - 6} ${y - 11}q-3 -4 0 -7M${x + 2} ${y - 11}q-3 -4 0 -7`, '#9aa', 2);
  const eggArt = (x, y) => E(x, y, 11, 14, '#fff7e6') + `<ellipse cx="${x}" cy="${y}" rx="11" ry="14" fill="none" stroke="#c99a5b" stroke-width="2"/>` + L(`M${x - 9} ${y}l5 -4l4 5l4 -5l5 4`, '#c99a5b', 2);
  const doll = (x, y, c) => P(`M${x - 8} ${y}l5 -18h6l5 18Z`, c) + C(x, y - 23, 7, '#f7d7b5') + P(`M${x - 7} ${y - 24}q7 -11 14 0Z`, '#6b4226');
  const swing = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + L('M-24 0L-16 -46H16L24 0', '#c0392b', 5) + L('M-6 -46V-14M8 -46V-14', '#555', 2) + R(-10, -15, 22, 5, '#7b4f31', 2) + '</g>';
  const clock = (x, y, h, m) => { const a = (h % 12 + m / 60) * Math.PI / 6, b = m * Math.PI / 30; return C(x, y, 25, '#7b4f31') + C(x, y, 20, '#fff') + L(`M${x} ${y}L${(x + 10 * Math.sin(a)).toFixed(1)} ${(y - 10 * Math.cos(a)).toFixed(1)}`, K, 4) + L(`M${x} ${y}L${(x + 15 * Math.sin(b)).toFixed(1)} ${(y - 15 * Math.cos(b)).toFixed(1)}`, '#e4572e', 3); };

  const sisMood = st => ({ angry: 'angry', calm: 'calm', good: 'happy', maa: 'happy', bad: 'angry', silent: 'sad' })[st];
  const ok = st => st === 'good' || st === 'maa';

  // それぞれ {svg, spots:{手がかりid:[x,y,半径]}} を返す。f は見つけた手がかり
  const SCENES = {
    blocks(st, f) {
      let s = room('#f6c87a', '#c98d55') + R(30, 24, 86, 66, '#fff', 4) + R(36, 30, 74, 54, '#f28c4b') + C(73, 72, 15, '#ffe08a') + R(70, 30, 5, 54, '#fff');
      s += table(286, 128, 104, '#a86b3f') + plate(338, 122) + (ok(st) ? '' : riceball(338, 121));
      s += R(16, 216, 92, 28, '#7fb3d5', 12) + R(20, 206, 38, 20, '#fff', 9) + R(58, 216, 50, 28, '#5b94bb', 10);
      s += mouse('sis', 172, 236, sisMood(st), ok(st) ? { arms: 'up' } : {}) + mouse('bro', 290, 240, { good: 'happy', bad: 'cry', silent: 'sad', angry: 'wow', calm: 'sad' }[st]);
      const cs = ['#e4572e', '#3a86c8', '#ffd166', '#4c9f70'];
      s += ok(st) ? [0, 1, 2, 3, 4].map(i => block(221, 222 - i * 23, cs[i % 4])).join('') + spark(232, 112) + spark(205, 130) : block(212, 222, cs[0]) + block(236, 222, cs[1]) + block(224, 199, cs[2]);
      if (!ok(st)) s += note(172, 210, 'グーッ', 15).replace(K, '#fff') + L('M136 200q-6 6 0 12M208 200q6 6 0 12', K, 2.5);
      return { svg: s, spots: { belly: [172, 204, 32], lunch: [338, 112, 34], nap: [62, 226, 38] } };
    },
    teeth(st, f) {
      let s = room('#34486e', '#6d5a7c') + R(24, 22, 78, 62, '#fff', 4) + R(30, 28, 66, 50, '#16213d') + C(76, 44, 9, '#ffe9a8') + C(46, 40, 1.6, '#fff') + C(56, 62, 1.6, '#fff');
      const late = st === 'bad' || st === 'silent';
      s += clock(200, 50, late ? 9 : 9, st === 'good' ? 5 : late ? 40 : 0) + table(12, 150, 104, '#a86b3f') + plate(64, 144);
      if (st === 'good') return { svg: s + R(196, 150, 190, 102, '#7b4f31', 8) + R(206, 170, 58, 34, '#fff', 12) + mouse('sis', 236, 246, 'sleep', { scale: .9, sit: true }) + R(204, 197, 176, 50, '#e8b84a', 12) + L('M216 212h152', '#fff', 5) + mouse('mom', 156, 246, 'happy', { scale: .9 }) + note(300, 130, 'スー', 18).replace(K, '#fff'), spots: {} };
      s += mouse('sis', 176, 238, st === 'angry' ? (f.has('yawn') ? 'yawn' : 'angry') : sisMood(st)) + mouse('mom', 306, 246, st === 'bad' ? 'sad' : st === 'silent' ? 'wow' : 'calm', { arms: 'out' });
      s += L('M256 200V164', '#4aa3df', 5) + R(251, 154, 12, 14, '#fff', 3) + (st === 'angry' && !f.has('yawn') ? note(128, 128, 'ふわぁ', 15).replace(K, '#fff') : '');
      return { svg: s, spots: { yawn: [172, 160, 36], clock: [200, 50, 34], plate: [64, 142, 36] } };
    },
    origami(st, f) {
      let s = room('#cfe3ea', '#b98a5e') + R(26, 20, 92, 70, '#fff', 4) + R(32, 26, 80, 58, '#8db7d0') + [[44, 40], [62, 56], [82, 36], [98, 60], [54, 72], [88, 76]].map(p => C(p[0], p[1], 3, '#fff')).join('') + R(32, 76, 80, 8, '#fff');
      s += R(18, 158, 74, 78, '#5a5f66', 8) + R(26, 176, 58, 40, '#3a2a22', 4) + (st === 'good' ? '' : P('M34 214q-2 -22 10 -30q0 12 8 14q2 -12 10 -16q14 14 10 32Z', '#ff8c42') + P('M46 214q0 -12 8 -16q8 8 6 16Z', '#ffd166') + L('M108 170q8 8 0 16t0 16', '#e4572e', 4)) + R(12, 236, 86, 7, '#44484e', 3);
      s += mouse('sis', 172, 222, sisMood(st), { sweater: st !== 'good', arms: st === 'good' ? 'up' : '' }) + mouse('pal', 316, 222, { good: 'happy', bad: 'cry', silent: 'sad', angry: 'wow', calm: 'calm' }[st]);
      if (st !== 'good') s += P('M150 118q-5 9 0 11q5 -2 0 -11ZM172 112q-5 9 0 11q5 -2 0 -11ZM194 118q-5 9 0 11q5 -2 0 -11Z', '#3b95d6');
      s += R(128, 214, 246, 12, '#a86b3f', 4) + R(142, 226, 8, 32, '#7b4f31') + R(352, 226, 8, 32, '#7b4f31');
      s += st === 'good' ? P('M226 212l20 -26l8 14l22 -18l-12 30ZM246 186l-14 -4l8 10Z', '#e4572e') + spark(286, 180) + spark(222, 172) : P('M222 214l4 -22l12 4l-4 7l8 3l-4 8ZM250 214l-2 -8l7 -4l-3 -6l14 -2l4 20Z', '#e4572e');
      s += P('M300 214l14 -18l14 18Z', '#3a86c8');
      return { svg: s, spots: { sweat: [172, 128, 32], sweater: [172, 188, 28], stove: [55, 194, 42] } };
    },
    dollhouse(st, f) {
      let s = room('#e9c9c4', '#b88763') + P('M22 118L86 66L150 118Z', '#c0392b') + R(32, 116, 108, 112, '#fff3df') + R(84, 116, 5, 112, '#dcb98f') + R(32, 168, 108, 5, '#dcb98f') + R(42, 128, 30, 26, '#8db7d0', 3) + R(100, 128, 28, 26, '#8db7d0', 3);
      const tea = ok(st) && st !== 'maa';
      s += R(44, 208, 30, 5, '#7b4f31') + R(57, 210, 4, 14, '#7b4f31');
      if (tea) s += doll(42, 226, '#e4572e') + doll(78, 226, '#7a4e9e') + C(56, 204, 3, '#fff') + C(64, 204, 3, '#fff') + spark(108, 200);
      else if (st !== 'maa') s += `<g transform="rotate(80 104 220)">${doll(104, 226, '#7a4e9e')}</g>` + P('M52 208l3 -6h6v6Z', '#fff');
      s += mouse('sis', 214, 240, sisMood(st), st === 'maa' ? { arms: 'out' } : {}) + mouse('bro', 316, 240, { good: 'happy', maa: 'happy', bad: 'cry', silent: 'wow', angry: 'wow', calm: 'sad' }[st], { arms: 'out' });
      if (st === 'maa') s += doll(262, 214, '#7a4e9e') + doll(276, 216, '#e4572e') + heart(268, 176) + P('M252 220q16 10 34 0l-4 14h-26Z', '#4c9f70');
      else if (!tea) s += doll(280, 216, '#e4572e');
      s += plate(368, 240);
      if (st === 'angry' || st === 'calm') s += bubble(180, 34, f.has('mind1'), teaArt(180, 36), 206, 108) + bubble(330, 74, f.has('mind2'), doll(312, 86, '#e4572e') + note(340, 84, '？', 22), 318, 134);
      return { svg: s, spots: { mind1: [180, 34, 42], mind2: [330, 74, 42], snack: [366, 236, 30] } };
    },
    egg(st, f) {
      let s = R(0, 0, 400, 260, '#f3e3b3') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => R(i * 40, 0, 1.5, 180, '#e0cc92')).join('') + [40, 80, 120].map(y => R(0, y, 400, 1.5, '#e0cc92')).join('') + R(0, 178, 400, 82, '#9c7a5b');
      s += R(20, 20, 74, 60, '#4c9f70', 6) + R(26, 26, 62, 48, '#3f8a60', 4) + L('M57 26v48', '#2f6b49', 3);
      s += R(94, 226, 92, 24, '#c0793f', 5) + R(100, 246, 10, 12, '#7b4f31') + R(170, 246, 10, 12, '#7b4f31');
      s += mouse('sis', 140, 228, sisMood(st), st === 'good' ? { arms: 'out' } : {}) + mouse('mom', 306, 250, { good: 'happy', bad: 'sad', silent: 'calm', angry: 'wow', calm: 'calm' }[st], { arms: st === 'good' ? '' : 'up' });
      s += R(186, 196, 74, 64, '#d9d2c3') + R(180, 190, 86, 10, '#fff', 3) + P('M196 166h54q-2 24 -27 24t-27 -24Z', '#3a86c8') + E(223, 166, 27, 6, '#dff0fa');
      if (st === 'good') s += E(223, 166, 9, 3.5, '#ffb703') + P('M200 150l4 -12l5 6l5 -7l4 13Z', '#fff7e6') + P('M222 150l4 -12l5 6l5 -7l4 13Z', '#fff7e6') + spark(222, 122) + heart(262, 130);
      else s += E(217, 166, 8, 3.5, '#ffb703') + (st === 'silent' ? E(234, 166, 8, 3.5, '#ffb703') : '') + P('M246 166l3 -13l6 7l6 -8l3 14q-9 7 -18 0Z', '#fff7e6') + L('M246 166l3 -13l6 7l6 -8l3 14', '#c99a5b', 1.5);
      if (st === 'angry' || st === 'calm') s += bubble(170, 34, f.has('mind1'), eggArt(170, 34), 148, 96) + bubble(338, 34, f.has('mind2'), P('M322 32h32q0 16 -16 16t-16 -16Z', '#e4572e') + L('M330 26q-3 -5 0 -9M338 26q-3 -5 0 -9M346 26q-3 -5 0 -9', '#9aa', 2), 316, 84);
      return { svg: s, spots: { mind1: [170, 34, 42], mind2: [338, 34, 42], stool: [140, 236, 36] } };
    },
    wayhome(st, f) {
      let s = R(0, 0, 400, 260, '#f3a45c') + R(0, 90, 400, 60, '#f7c07a') + C(312, 124, 26, '#ffe08a') + P('M0 158q60 -30 120 -6t130 0t150 -4v110H0Z', '#5c8a55') + P('M150 260L228 150H270L370 260Z', '#cbb594');
      s += R(16, 112, 9, 52, '#6b4226') + C(20, 100, 24, '#3f7350') + swing(76, 172, .86);
      if (st === 'silent') s += R(312, 130, 80, 84, '#fff3df') + P('M302 132L352 96L402 132Z', '#7b4f31') + R(340, 170, 26, 44, '#7b4f31', 2);
      s += mouse('sis', 176, 246, { angry: 'cry', calm: 'sad', good: 'calm', bad: 'angry', silent: 'cry' }[st]) + mouse('dad', 284, 252, { angry: 'wow', calm: 'calm', good: 'happy', bad: 'sad', silent: 'sad' }[st]);
      if (st === 'angry' || st === 'calm') s += bubble(150, 58, f.has('mind1'), swing(150, 78, .8), 168, 118) + bubble(308, 32, f.has('mind2'), C(296, 30, 11, '#f2b600') + C(301, 27, 10, '#fff') + R(314, 28, 18, 14, '#e4572e') + P('M310 29l13 -11l13 11Z', '#7b4f31'), 292, 82)
        + R(338, 168, 34, 26, '#f4f1ea', 3) + P('M373 176h12l7 9v9h-19Z', '#3a86c8') + R(377, 179, 7, 6, '#dff0fa', 1) + C(349, 196, 6, K) + C(380, 196, 6, K) + C(349, 196, 2.5, '#ccc') + C(380, 196, 2.5, '#ccc') + note(362, 158, 'ブオーン', 13);
      if (st === 'good') s += R(188, 18, 86, 58, '#fff', 14) + P('M236 74l14 16l2 -18Z', '#fff') + swing(215, 66, .7) + `<text x="252" y="56" font-size="22" font-weight="800" fill="#e4572e" text-anchor="middle">日</text>` + heart(230, 150);
      return { svg: s, spots: { mind1: [150, 58, 42], mind2: [308, 32, 42], truck: [364, 180, 32] } };
    },
    tag(st, f) {
      let s = R(0, 0, 400, 260, '#a9d8e6') + P('M0 170q100 -34 200 -8t200 -8v110H0Z', '#8fb85a') + R(352, 60, 14, 104, '#6b4226') + C(340, 50, 30, '#e08a2e') + C(376, 44, 30, '#d9662b') + C(358, 22, 28, '#eba13a');
      s += L('M30 46h50q12 0 10 -11t-13 -6M24 60h84q13 0 12 12t-14 7M40 74h30', '#fff', 5);
      s += R(20, 208, 84, 9, '#a86b3f', 3) + R(28, 217, 8, 26, '#7b4f31') + R(88, 217, 8, 26, '#7b4f31');
      if (st !== 'good') s += R(48, 162, 24, 46, '#3a86c8', 6) + R(50, 152, 20, 12, '#e4572e', 4) + R(52, 170, 16, 32, '#8a5a2b', 3);
      s += mouse('sis', 176, 240, sisMood(st), st === 'good' ? { arms: 'up' } : {}) + (st === 'good' ? R(204, 164, 18, 34, '#3a86c8', 5) + spark(236, 150) : st === 'bad' ? '' : note(102, 128, 'カラカラ', 15));
      s += mouse('pal', st === 'bad' ? 340 : 300, 240, { good: 'happy', bad: 'cry', silent: 'sad', angry: 'wow', calm: 'calm' }[st], { hat: '#3a6fc8' });
      s += P('M232 244q4 -16 20 -16q0 16 -20 16Z', '#d3392b') + L('M228 248l16 -14', '#8c2a1e', 2);
      return { svg: s, spots: { mouth: [176, 174, 29], bottle: [60, 180, 32], wind: [66, 58, 36], hat: [300, 124, 29], leaf: [240, 230, 27] } };
    },
    hike(st, f) {
      let s = room('#f0d3a0', '#a97c55') + R(150, 36, 66, 138, '#7b4f31', 4) + R(158, 44, 50, 126, '#a86b3f', 3) + C(200, 110, 4, '#ffd166') + table(10, 130, 118, '#a86b3f');
      s += R(20, 92, 34, 30, '#4c9f70', 2) + P('M23 118l11 -16l6 8l4 -5l7 13Z', '#fff') + R(76, 108, 44, 16, '#c0392b', 4) + R(80, 106, 36, 8, '#fff3df', 3);
      s += R(34, 196, 48, 48, '#3a86c8', 12) + R(42, 218, 32, 20, '#2f6da3', 5) + L('M46 198q12 -14 24 0', '#2f6da3', 4) + C(82, 210, 7, '#ffd166') + L('M82 210v5', K, 2);
      if (st === 'good') s += R(140, 214, 92, 26, '#7fb3d5', 13) + mouse('sis', 186, 234, 'happy', { arms: 'out' }) + mouse('dad', 306, 248, 'happy') + R(216, 16, 74, 52, '#fff', 14) + P('M228 66l-10 14l20 -12Z', '#fff') + P('M224 58l18 -28l10 14l7 -9l18 23Z', '#4c9f70') + P('M242 30l-5 8h9Z', '#fff');
      else s += mouse('sis', 178, 236, sisMood(st)) + (st === 'bad' ? '' : note(116, 206, 'ずっしり', 14) + L('M152 246h52', '#5c3d28', 4)) + mouse('dad', 314, 250, { bad: 'sad', silent: 'wow', angry: 'wow', calm: 'calm' }[st]);
      s += P('M232 236q9 16 18 0Z', '#c98a3b') + E(241, 235, 11, 5, '#7b4f31') + L('M241 230v-5', '#7b4f31', 3);
      return { svg: s, spots: { feet: [176, 230, 29], guide: [36, 108, 28], lunch: [98, 114, 28], bell: [66, 214, 32], acorn: [240, 236, 28] } };
    },
    snowman(st, f) {
      let s = R(0, 0, 400, 260, '#b9d3e6') + P('M0 172q110 -24 210 -6t190 -6v100H0Z', '#f5fafd') + [[130, 30], [176, 62], [226, 24], [286, 50], [340, 22], [372, 76], [150, 96], [312, 92]].map(p => C(p[0], p[1], 3.5, '#fff')).join('');
      s += R(8, 62, 92, 112, '#d9a066') + P('M0 66L54 22L108 66Z', '#fff') + R(22, 78, 64, 46, '#fff', 3) + R(27, 83, 54, 36, '#ffe9a8') + plate(54, 112);
      s += R(30, 206, 52, 30, '#7b4f31', 5) + E(56, 206, 26, 8, '#c99a6b');
      if (st !== 'good') s += P('M38 204v-16q0 -7 7 -7t7 7v5q6 -5 8 0q1 4 -8 11Z', '#3a86c8') + P('M64 206v-14q0 -6 6 -6t6 6v14Z', '#3a86c8') + P('M44 210q-4 7 0 9q4 -2 0 -9ZM70 212q-4 7 0 9q4 -2 0 -9Z', '#4aa3df');
      s += C(250, 206, 36, '#fff') + `<circle cx="250" cy="206" r="36" fill="none" stroke="#c4d8e4" stroke-width="2"/>` + C(250, 150, 25, '#fff') + `<circle cx="250" cy="150" r="25" fill="none" stroke="#c4d8e4" stroke-width="2"/>` + P('M248 148l24 6l-24 5Z', '#f28c28');
      if (st === 'good') s += C(241, 143, 3, K) + C(258, 143, 3, K) + R(232, 116, 36, 12, '#c0392b', 3) + R(238, 98, 24, 20, '#c0392b', 4) + L('M230 174q20 9 40 0', '#4c9f70', 8) + spark(290, 122);
      s += mouse('sis', 152, 238, sisMood(st), { arms: 'out', hands: st === 'good' ? '#4c9f70' : '#e23b3b' }) + (st === 'angry' || st === 'silent' ? note(204, 174, 'ジンジン', 13) : '') + mouse('bro', 344, 240, { good: 'happy', bad: 'cry', silent: 'sad', angry: 'wow', calm: 'sad' }[st], { boots: '#f2c230' });
      return { svg: s, spots: { hands: [192, 200, 27], gloves: [56, 198, 32], breakfast: [54, 104, 36], boots: [344, 234, 28], nose: [256, 150, 28] } };
    },
    zoo(st, f) {
      let s = room('#c7d3dd', '#a5805f') + R(18, 14, 92, 74, '#fff', 4) + R(24, 20, 80, 62, '#6f8ba3') + L('M36 28l-5 12M56 26l-5 12M76 30l-5 12M94 26l-5 12M44 54l-5 12M64 56l-5 12M86 54l-5 12', '#d6e8f5', 3) + table(8, 146, 118, '#a86b3f');
      s += P('M26 140l3 -22h14l3 22Z', '#7a4e9e') + L('M36 118v-12', '#4c9f70', 3) + C(29, 102, 6, '#f2a08c') + C(43, 102, 6, '#f2a08c') + C(36, 95, 6, '#f2a08c') + C(36, 102, 4, '#ffd166');
      s += E(98, 132, 18, 10, '#4c9f70') + C(89, 121, 7, '#4c9f70') + C(107, 121, 7, '#4c9f70') + C(89, 120, 3, '#fff') + C(107, 120, 3, '#fff') + C(89, 120, 1.6, K) + C(107, 120, 1.6, K) + L('M88 131q10 7 20 0', K, 2);
      if (st === 'maa') s += C(228, 226, 20, '#e8a33d') + C(228, 226, 13, '#f7d28b') + C(223, 223, 2, K) + C(233, 223, 2, K) + L('M224 231q4 3 8 0', K, 2) + C(272, 226, 15, '#9aa7b3') + C(257, 222, 10, '#b5c0ca') + C(287, 222, 10, '#b5c0ca') + L('M272 230v14', '#9aa7b3', 6) + C(267, 223, 2, K) + C(277, 223, 2, K) + R(150, 20, 150, 32, '#fff', 8) + note(225, 43, 'どうぶつえん', 19);
      else s += R(36, 198, 48, 46, '#e4572e', 12) + R(44, 218, 32, 20, '#c23f1b', 5) + L('M48 200q12 -14 24 0', '#c23f1b', 4);
      if (st === 'good') s += R(214, 34, 78, 74, '#fff', 4) + R(214, 34, 78, 16, '#c0392b', 4) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => C(226 + i % 4 * 18, 62 + (i / 4 | 0) * 16, 3, '#8fa0ab')).join('') + `<circle cx="262" cy="78" r="10" fill="none" stroke="#e4572e" stroke-width="4"/>` + heart(240, 164);
      s += mouse('sis', 172, 240, { angry: 'angry', calm: 'sad', good: 'calm', maa: 'happy', bad: 'angry', silent: 'cry' }[st], st === 'maa' ? { arms: 'up' } : {}) + mouse('mom', 334, 250, { angry: 'wow', calm: 'calm', good: 'happy', maa: 'happy', bad: 'sad', silent: 'wow' }[st], st === 'maa' ? { arms: 'up' } : {});
      if (st === 'angry' || st === 'calm') s += bubble(176, 40, f.has('mind1'), C(176, 40, 12, '#e8a33d') + C(176, 40, 8, '#f7d28b') + C(173, 38, 1.6, K) + C(179, 38, 1.6, K) + spark(204, 34), 174, 104) + bubble(338, 32, f.has('mind2'), P('M322 34a16 14 0 0 1 32 0Z', '#3a86c8') + L('M338 34v10q0 5 -5 4', K, 2.5) + L('M314 24l-3 7M362 24l-3 7M326 12l-2 5M350 12l-2 5', '#4aa3df', 2.5), 336, 82);
      return { svg: s, spots: { mind1: [176, 40, 42], mind2: [338, 32, 42], bag: [60, 218, 34], vase: [36, 116, 28], frog: [98, 126, 28] } };
    },
    drawing(st, f) {
      const good = st === 'good', art = (x, y, line) => R(x, y, 62, 44, '#fff', 2) + C(x + 30, y + 14, 6, '#ffd166') + [[30, 5], [39, 14], [30, 23], [21, 14]].map(p => C(x + p[0], y + p[1], 5, '#e4572e')).join('') + (line === 'stem' ? L(`M${x + 30} ${y + 24}q-4 8 0 17`, '#4c9f70', 4) + P(`M${x + 30} ${y + 36}q12 -10 16 -2q-6 8 -16 2Z`, '#4c9f70') : L(`M${x + 6} ${y + 32}q12 -12 22 0t24 -2`, '#4c9f70', 4) + (line === 'more' ? L(`M${x + 6} ${y + 8}q8 12 14 24t30 -22`, '#3a86c8', 4) : ''));
      let s = good ? room('#d5e6c8', '#b98a5e') + R(24, 20, 80, 64, '#fff', 4) + R(30, 26, 68, 52, '#a9d8e6') + C(80, 44, 11, '#ffd166') : room('#3b4a72', '#75607f') + clock(48, 46, 9, st === 'bad' || st === 'silent' ? 10 : 0);
      s += R(118, 22, 48, 50, '#fff', 3) + R(118, 22, 48, 13, '#c0392b', 3) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => C(127 + i % 4 * 10, 46 + (i / 4 | 0) * 13, 2.5, '#8fa0ab')).join('');
      s += R(20, 206, 74, 8, '#a86b3f', 3) + R(28, 214, 7, 34, '#7b4f31') + R(79, 214, 7, 34, '#7b4f31') + R(34, 184, 46, 22, '#ffd166', 3) + ['#e4572e', '#3a86c8', '#4c9f70', '#7a4e9e'].map((c, i) => R(38 + i * 10, 174, 7, 16, c, 2)).join('') + R(34, 190, 46, 16, '#f2b632', 3);
      const rub = st === 'angry' && f.has('eyes');
      s += mouse('sis', 178, 222, good ? 'happy' : rub ? 'yawn' : sisMood(st), good ? { arms: 'up' } : {}) + (rub ? L('M160 178Q146 164 164 144M196 178Q210 164 192 144', '#b98a63', 8) : '') + (st === 'angry' ? note(108, 150, 'ゴシゴシ', 14).replace(K, '#fff') : '');
      s += mouse('bro', 318, 222, { good: 'happy', bad: 'cry', silent: 'happy', angry: 'wow', calm: 'sad' }[st]);
      s += R(118, 214, 258, 12, '#a86b3f', 4) + R(132, 226, 8, 32, '#7b4f31') + R(354, 226, 8, 32, '#7b4f31') + art(218, 168, good ? 'stem' : st === 'silent' ? 'more' : '') + (good ? spark(292, 160) : `<path d="M296 206l-10 -14" stroke="#4c9f70" stroke-width="6" stroke-linecap="round"/>`);
      if (st === 'angry' || st === 'calm') s += bubble(318, 50, f.has('mind2'), L('M294 58q10 -16 20 0t20 -4', '#4c9f70', 4) + heart(342, 58), 318, 114);
      return { svg: s, spots: { clock: [48, 46, 32], eyes: [178, 142, 30], mind2: [318, 50, 42], crayon: [57, 190, 32], calendar: [142, 48, 30] } };
    },
    sugoroku(st, f) {
      const good = st === 'good';
      let s = room('#cfe6d6', '#b98a5e') + R(22, 16, 92, 74, '#fff', 4) + R(28, 22, 80, 62, '#a9d8e6') + L('M28 76q40 -10 80 -2', '#6b4226', 5) + E(70, 62, 13, 10, '#4f8fc0') + C(81, 54, 7, '#4f8fc0') + C(83, 53, 1.6, K) + P('M88 53l7 3l-7 2Z', '#f2a01e') + P('M58 62l-13 -5l3 10Z', '#3b74a0') + E(70, 66, 7, 5, '#f4efe4');
      s += table(8, 146, 92, '#a86b3f') + plate(54, 140) + (good ? '' : [[44, 134], [62, 134], [53, 126]].map(p => C(p[0], p[1], 8, '#c98a3b') + C(p[0] - 3, p[1] - 2, 1.5, '#5c3d28') + C(p[0] + 3, p[1] + 1, 1.5, '#5c3d28')).join(''));
      s += mouse('sis', 160, 222, sisMood(st), good ? { arms: 'up' } : {}) + (good ? '' : note(160, 198, 'グーッ', 15).replace(K, '#fff') + L('M126 188q-6 6 0 12M194 188q6 6 0 12', K, 2.5)) + mouse('pal', 292, 222, { good: 'happy', bad: 'cry', silent: 'sad', angry: 'wow', calm: 'calm' }[st]);
      s += R(118, 214, 262, 12, '#a86b3f', 4) + R(132, 226, 8, 32, '#7b4f31') + R(358, 226, 8, 32, '#7b4f31') + P('M150 214l10 -10h194l10 10Z', '#fff3df') + [0, 1, 2, 3, 4, 5, 6].map(i => P(`M${172 + i * 24} 212l3 -6h15l-1 6Z`, ['#e4572e', '#3a86c8', '#ffd166', '#4c9f70'][i % 4])).join('');
      s += R(222, 184, 22, 22, '#d3392b', 5) + C(228, 190, 2.4, '#fff') + C(238, 200, 2.4, '#fff') + C(233, 195, 2.4, '#fff') + L('M352 208V166', '#7b4f31', 4) + P('M354 166h30l-8 9l8 9h-30Z', '#e4572e') + P('M332 208l5 -16h4l5 16Z', '#e0a100') + C(339, 188, 6, '#e0a100') + P('M196 208l5 -16h4l5 16Z', '#e4572e') + C(203, 188, 6, '#e4572e') + (good ? spark(232, 160) + heart(226, 132) : '');
      return { svg: s, spots: { belly: [160, 186, 28], snack: [54, 134, 34], goal: [350, 186, 32], dice: [234, 196, 27], bird: [70, 54, 36] } };
    },
  };
  const api = { SCENES, mouse };
  if (typeof module !== 'undefined') module.exports = api; else Object.assign(root, api);
})(this);
