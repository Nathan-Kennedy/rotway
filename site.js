import { bloco } from './bloco.js'
// ---------- blocos talhados atras dos botoes, placas e paineis. u = quantos px da pagina vale 1 pixel grosso
const TIPO = {
  botao: { u: 2, cor: '#8a5a34', chanfro: 4, funda: 4 }, quente: { u: 2, cor: '#ffc62e', miolo: '#cf3420', chanfro: 4, funda: 4 },
  placa: { u: 2, cor: '#c8402c', miolo: '#c8402c', chanfro: 3, funda: 3 }, ouro: { u: 2, cor: '#f0a838', miolo: '#d8842a', chanfro: 4, funda: 4 },
  roxa: { u: 2, cor: '#7a48b8', miolo: '#6a3aa0', chanfro: 4, funda: 4 }, papel: { u: 3, cor: '#f0a838', chanfro: 5, funda: 5 },
}
function talha(el, i) {
  const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); el.append(c); el.classList.add('pronto'); let on = false, w = 0, h = 0
  const des = () => {
    const { u, ...o } = TIPO[on || el.classList.contains('principal') ? 'quente' : el.dataset.bloco], fora = 14; c.width = Math.ceil(w / u / 2) * 2 + fora * 2; c.height = Math.ceil(h / u / 2) * 2 + fora * 2; c.style.width = c.width * u + 'px'; c.style.height = c.height * u + 'px'
    const x = c.getContext('2d'); x.translate(c.width / 2, c.height / 2); bloco(x, Math.round(w / u), Math.round(h / u), { ...o, sd: i * 2.7 + 1 })
  }
  new ResizeObserver(() => { const a = el.offsetWidth, b = el.offsetHeight; if (a && (a !== w || b !== h)) { w = a; h = b; des() } }).observe(el)
  if (el.dataset.bloco === 'botao') for (const [e, v] of [['pointerenter', true], ['pointerleave', false], ['focus', true], ['blur', false]]) el.addEventListener(e, () => { on = v; des() })
}
document.querySelector(document.documentElement.classList.contains('android') ? '.botoes .apk' : '.botoes .win').classList.add('principal') // o do aparelho de quem abriu fica aceso
document.querySelectorAll('[data-bloco]').forEach(talha)

// ---------- depois do clique: o unico passo que costuma travar quem instala
const DICA = { win: 'O Windows avisou? Clique em "Mais informações" e em "Executar assim mesmo".', apk: 'O celular pediu permissão? Deixe o navegador instalar apps e abra o arquivo de novo.' }, dica = document.querySelector('.dica')
for (const a of document.querySelectorAll('[data-dica]')) a.addEventListener('click', () => { dica.textContent = DICA[a.dataset.dica]; dica.classList.add('vem') })
if (document.documentElement.classList.contains('iphone')) { dica.textContent = 'Ainda não tem versão para iPhone.'; dica.classList.add('vem') }

// ---------- versao e tamanho, lidos da ultima release; se nao der, fica o v0.2.1 do HTML
try {
  const r = await fetch('https://api.github.com/repos/Nathan-Kennedy/rotway/releases/latest'); if (!r.ok) throw r.status
  const d = await r.json(), acha = { exe: 'Rotway-Setup-x64.exe', apk: 'Rotway-android.apk' }
  for (const k in acha) { const a = d.assets?.find(a => a.name === acha[k]); if (a) document.querySelectorAll(`[data-info=${k}]`).forEach(e => { e.textContent = `${d.tag_name} · ${Math.round(a.size / 1048576)} MB` }) }
} catch (e) { console.info('sem dados da release:', e) }
