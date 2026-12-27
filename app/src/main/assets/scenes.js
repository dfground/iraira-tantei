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
      + L('M20 -14Q46 -6 44 -30Q43 -42 52 -44', k.d, 4) + (o.sit ? '' : L('M-10 -8v5M10 -8v5', k.d, 9))
      + (o.sweater ? cloth : arm + cloth) + (who === 'sis' && o.sweater ? '' : who === 'sis' || who === 'dad' ? '' : extra)
      + C(-25, -104, 15, k.d) + C(25, -104, 15, k.d) + C(-25, -103, 9, '#f3b7a2') + C(25, -103, 9, '#f3b7a2')
      + E(0, -78, 31, 26, k.f) + E(0, -65, 15, 11, '#fbeedd') + E(0, -71, 4.5, 3.4, '#8c3b34') + L('M-16 -67l-15 -2M-16 -63l-14 3M16 -67l15 -2M16 -63l14 3', k.d, 1.4)
      + face(m) + (who === 'sis' || who === 'dad' ? extra : '')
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
  };
  const api = { SCENES, mouse };
  if (typeof module !== 'undefined') module.exports = api; else Object.assign(root, api);
})(this);
