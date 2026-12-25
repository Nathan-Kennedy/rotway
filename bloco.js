// Bloco talhado do jogo (copia de jogo/src/balao.js do Rotway): o mesmo desenho do balao de fala, dos botoes e das placas
const TINTA = '#1a0c10', FACE = '#f3e3bd'
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const acaso = (sd, i) => { const v = Math.sin(sd * 12.9898 + i * 78.233) * 43758.5453; return v - Math.floor(v) } // o mesmo balao tem sempre a mesma talha
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), tom = (c, k) => { const a = k < 0 ? [26, 10, 18] : [255, 244, 214], q = Math.abs(k); return `rgb(${rgb(c).map((v, i) => Math.round(v + (a[i] - v) * q))})` } // k < 0 sombra, k > 0 luz

// ---------- talha: desenha pequeno (1 ponto = 1 pixel grosso) e amplia sem suavizar
let p; const guarda = new Map(), VOLTA = 6.2832 / 2.6, grao = document.createElement('canvas'); grao.width = grao.height = 48
{ const g = grao.getContext('2d'); for (let i = 0; i < 900; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(60,24,10,.075)' : 'rgba(255,250,225,.09)'; g.fillRect(Math.random() * 48 | 0, Math.random() * 48 | 0, 1 + Math.random() * 3 | 0, 1) } }
const caminho = (l, dx = 0, dy = 0) => { p.beginPath(); l.forEach((q, i) => p[i ? 'lineTo' : 'moveTo'](q[0] + dx, q[1] + dy)); p.closePath() }, face = (l, cor) => { caminho(l); p.fillStyle = p.strokeStyle = cor; p.lineWidth = .6; p.fill(); p.stroke() }
function contorno(w, h, sd, ag, pontas) { // quinas do bloco, no sentido do relogio
  const a = w / 2, b = h / 2, r = i => acaso(sd, i), pula = i => ag ? Math.round(Math.sin(ag * 2.6 + i * 2.3 + sd) * .8) : 0, c = Math.min(h * .3, 13); let l
  if (pontas) { l = []; const nx = Math.max(4, Math.round(w / 26)), ny = Math.max(2, Math.round(h / 24)), lado = (x0, y0, x1, y1, n, ex, ey) => { for (let i = 0; i < n; i++) { const k = i / n, m = (i + .5) / n, q = pontas * (.65 + r(l.length + 3) * .75), f = (m - .5) * 1.1; l.push([x0 + (x1 - x0) * k, y0 + (y1 - y0) * k], [x0 + (x1 - x0) * m + ex * q + Math.abs(ey) * f * q, y0 + (y1 - y0) * m + ey * q + Math.abs(ex) * f * q]) } }; lado(-a, -b, a, -b, nx, 0, -1); lado(a, -b, a, b, ny, 1, 0); lado(a, b, -a, b, nx, 0, 1); lado(-a, b, -a, -b, ny, -1, 0) }
  else l = [[-a + c * (.7 + r(1) * .7), -b + r(2) * 2], [w * (r(3) - .5) * .4, -b - 1.5], [a - c * (.7 + r(4) * .7), -b + r(5) * 2], [a, -b + c * (.6 + r(6) * .5)], [a - r(7) * 2, b - c * (.6 + r(8) * .5)], [a - c * (.7 + r(9) * .7), b - r(10) * 2], [w * (r(11) - .5) * .4, b + 1], [-a + c * (.7 + r(12) * .7), b - r(13) * 2], [-a + r(14) * 2, b - c * (.6 + r(15) * .5)], [-a, -b + c * (.6 + r(16) * .5)]]
  return l.map((q, i) => [q[0] + pula(i), q[1] + pula(i + 5)])
}
const luz = (ax, ay, bx, by) => { const nx = by - ay, ny = ax - bx, n = Math.hypot(nx, ny) || 1; return (-nx * .5 - ny * .86) / n } // face virada para cima e para a esquerda pega a luz
// bloco centrado em 0,0. cor = chanfro, miolo = face da frente, chanfro = largura da borda, funda = espessura, bico = {bx,by,tx,ty,b}, pontas = estouro, bolhas = [[x,y,r]]
export function bloco(x, w, h, o = {}) { // cada bloco e talhado uma vez e guardado; o tremor das quinas tem 14 passos que se repetem
  const R = Math.round, m = { ...o, ag: o.ag ? (1 + R(o.ag % VOLTA / VOLTA * 14) % 14) * VOLTA / 14 : 0, bico: o.bico && Object.fromEntries(Object.entries(o.bico).map(([k, v]) => [k, R(v)])), bolhas: o.bolhas?.map(b => b.map(v => R(v * 2) / 2)) }; w = R(w); h = R(h)
  const k = w + '|' + h + JSON.stringify(m); let c = guarda.get(k); if (c) guarda.delete(k); else { c = talha(w, h, m); if (guarda.size > 260) guarda.delete(guarda.keys().next().value) } guarda.set(k, c) // o usado agora vai para o fim da fila
  const s = x.imageSmoothingEnabled; x.imageSmoothingEnabled = false; x.drawImage(c, -c.width / 2, -c.height / 2); x.imageSmoothingEnabled = s
}
function talha(w, h, { cor = '#f0a838', miolo = FACE, chanfro = 5, funda = 4, sd = 1, ag = 0, bico = null, pontas = 0, bolhas = null }) {
  const f = Math.ceil(12 + pontas * 1.6 + funda), ex = Math.max(0, bico ? Math.abs(bico.tx) - w / 2 : 0, ...(bolhas ?? []).map(b => Math.abs(b[0]) + b[2] - w / 2)), ey = Math.max(0, bico ? Math.abs(bico.ty) - h / 2 : 0, ...(bolhas ?? []).map(b => Math.abs(b[1]) + b[2] - h / 2)), LW = Math.ceil(w / 2 + ex + f) * 2, LH = Math.ceil(h / 2 + ey + f) * 2
  const cv = document.createElement('canvas'); cv.width = LW; cv.height = LH; p = cv.getContext('2d'); p.translate(LW / 2, LH / 2); p.lineJoin = 'round'
  const l = contorno(w, h, sd, ag, pontas), n = l.length, kx = 1 - 2 * chanfro / w, ky = 1 - 2 * chanfro / h, d = pontas ? l.map((q, i) => i % 2 ? [q[0] * .9, q[1] * .86] : [q[0] * kx, q[1] * ky]) : l.map(q => [q[0] * kx, q[1] * ky])
  const bi = bico && (() => { const { bx, by, tx, ty, b } = bico, q = Math.hypot(tx - bx, ty - by) || 1, ux = (tx - bx) / q, uy = (ty - by) / q; return [[bx - uy * b, by + ux * b], [tx, ty], [bx + uy * b, by - ux * b], [bx - ux * 3, by - uy * 3]] })(), gomo = ([a, b, r], i) => Array.from({ length: 6 }, (_, q) => { const g = q / 6 * 6.283 + i + .3; return [a + Math.cos(g) * r, b + Math.sin(g) * r] })
  const todos = [l, ...(bi ? [bi.slice(0, 3)] : []), ...(bolhas ?? []).map(gomo)]
  p.fillStyle = p.strokeStyle = TINTA; p.lineWidth = 4; for (const q of todos) for (let i = 0; i <= funda; i += 2) { caminho(q, 0, i); p.fill(); p.stroke() } // contorno escuro
  for (const q of todos) for (let i = funda; i > 0; i--) { caminho(q, 0, i); p.fillStyle = tom(cor, -.62); p.fill() } // espessura
  if (bi) { const k = luz(...bi[0], ...bi[1]); face([bi[0], bi[1], bi[3]], tom(cor, k > 0 ? .25 : -.32)); face([bi[2], bi[1], bi[3]], tom(cor, k > 0 ? -.32 : .25)) }
  l.forEach((q, i) => { const u = (i + 1) % n, k = luz(...q, ...l[u]); face([q, l[u], d[u], d[i]], tom(cor, k > 0 ? k * .5 : k * .45)) })
  const c = [w * (acaso(sd, 21) - .5) * .3, h * (acaso(sd, 22) - .5) * .3]; d.forEach((q, i) => { const u = (i + 1) % n; face([q, d[u], c], tom(miolo, luz(...q, ...d[u]) * (pontas ? .24 : .13) + (i % 2 ? .03 : -.035))) }) // miolo em leque, quase plano para dar leitura
  for (const [i, q] of (bolhas ?? []).entries()) { const g = gomo(q, i); g.forEach((a, m) => face([a, g[(m + 1) % 6], [q[0] - 1, q[1] - 1]], tom(cor, luz(...a, ...g[(m + 1) % 6]) * .45))) }
  p.globalCompositeOperation = 'source-atop'; p.fillStyle = p.createPattern(grao, 'repeat'); p.fillRect(-LW / 2, -LH / 2, LW, LH); return cv
}

