// ════════════════════════════════════════════
//  SWILAN — Motor do site (PT-first)
// ════════════════════════════════════════════

// ── Idioma (PT-first; multi-idioma na Fase 2) ────────────────────
function getLang() {
  if (!CONFIG.langAtivo) return 'pt';
  const p = new URLSearchParams(location.search).get('lang');
  return (p && I18N[p]) ? p : 'pt';
}
function t(key) { const l = getLang(); return (I18N[l] && I18N[l][key] !== undefined) ? I18N[l][key] : (I18N.pt[key] || key); }
function langUrl(lang) { const u = new URL(location.href); u.searchParams.set('lang', lang); return u.toString(); }
function pageUrl(page) { return page + (CONFIG.langAtivo && getLang() !== 'pt' ? '?lang=' + getLang() : ''); }
window.langUrl = langUrl;

const WA_SVG = `<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.526 5.845L.057 23.886l6.187-1.452A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.81 9.81 0 01-5.007-1.372l-.36-.213-3.672.862.877-3.581-.234-.369A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>`;

function waUrl(msg) {
  // Fallback: enquanto o número não estiver configurado, encaminhar para o contacto
  if (String(CONFIG.whatsapp).includes('X')) return pageUrl('contacto.html');
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg || (CONFIG.waMsgs && CONFIG.waMsgs.geral) || t('waMsg'))}`;
}

// ── Nav ───────────────────────────────────────────────────────────
// ── Seletor de lingua (bandeiras em SVG: o Windows nao desenha emojis de bandeira) ──
const LANGS = { pt: { nome: 'Português' }, en: { nome: 'English' }, es: { nome: 'Español' } };
function langFlag(l, k) {
  const svg = {
    pt: `<rect width="30" height="20" fill="#DA291C"/><rect width="12" height="20" fill="#046A38"/>
         <circle cx="12" cy="10" r="4.4" fill="none" stroke="#FFE900" stroke-width="1.5"/>
         <path d="M10.3 7.4h3.4v3.8a1.7 1.7 0 0 1-3.4 0z" fill="#DA291C" stroke="#fff" stroke-width=".7"/>`,
    es: `<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>`,
    // o id do recorte leva sufixo: a bandeira inglesa aparece duas vezes (botao e lista)
    en: `<clipPath id="uk-${k}"><path d="M15 10h15v10zv10H0zH0V0zV0h15z"/></clipPath>
         <rect width="30" height="20" fill="#012169"/>
         <path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="4"/>
         <path d="M0 0l30 20M30 0L0 20" clip-path="url(#uk-${k})" stroke="#C8102E" stroke-width="2.4"/>
         <path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/>
         <path d="M15 0v20M0 10h30" stroke="#C8102E" stroke-width="3.6"/>`,
  }[l];
  return `<svg class="lang-flag" viewBox="0 0 30 20" aria-hidden="true">${svg}</svg>`;
}
function initLangMenu() {
  const m = document.querySelector('.lang-menu');
  if (!m) return;
  const btn = m.querySelector('.lang-btn'), list = m.querySelector('.lang-list');
  const abrir = on => { btn.setAttribute('aria-expanded', on); list.hidden = !on; };
  btn.addEventListener('click', e => { e.stopPropagation(); abrir(list.hidden); });
  document.addEventListener('click', e => { if (!m.contains(e.target)) abrir(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !list.hidden) { abrir(false); btn.focus(); } });
}

function renderNav(activePage) {
  const portfolioActive = ['imoveis','portfolio'].includes(activePage);
  const A = p => activePage === p ? 'class="active"' : '';

  document.getElementById('nav').innerHTML = `
    <a class="logo" href="${pageUrl('index.html')}" aria-label="SWILAN · Private Real Estate">
      <img src="assets/logo-nav.png" alt="SWILAN — Private Real Estate" width="126" height="42"/>
    </a>
    <nav id="nav-links">
      <a href="${pageUrl('index.html')}"    ${A('index')}>${t('navInicio')}</a>
      <a href="${pageUrl('imoveis.html')}"  ${portfolioActive ? 'class="active"':''}>${t('navPortfolio')}</a>
      <a href="${pageUrl('gaia.html')}"     ${['gaia','gaia-c','gaia-d','axis-t0','axis-t1'].includes(activePage)?'class="active"':''}>${t('navGaia')}</a>
      <a href="${pageUrl('gondomar.html')}" ${['gondomar','raizes-t0','raizes-t1'].includes(activePage)?'class="active"':''}>${t('navGondomar')}</a>
      <a href="${pageUrl('sobre.html')}"    ${A('sobre')}>${t('navSobre')}</a>
      <a href="${pageUrl('processo.html')}" ${A('processo')}>${t('navProcesso')}</a>
      <a href="${pageUrl('contacto.html')}" ${A('contacto')}>${t('navContacto')}</a>
    </nav>
    <div id="nav-right">
      <div class="lang-menu">
        <button type="button" class="lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="${LANGS[getLang()].nome}">
          ${langFlag(getLang(), 'b')}<span>${getLang().toUpperCase()}</span>
          <svg class="chev" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
        </button>
        <ul class="lang-list" hidden>
          ${Object.keys(LANGS).map(l => `<li><a href="${langUrl(l)}" lang="${l}" hreflang="${l}" class="${getLang()===l?'active':''}">${langFlag(l, 'l')}${LANGS[l].nome}</a></li>`).join('')}
        </ul>
      </div>
      <a href="${waUrl()}" class="btn-wa-nav" target="_blank" rel="noopener">${WA_SVG} ${t('navWa')}</a>
      <button id="nav-hamburger" onclick="document.getElementById('nav-links').classList.toggle('open')" aria-label="Menu">
        <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
    </div>
  `;
  initLangMenu();
}

// ── Footer ────────────────────────────────────────────────────────
function renderFooter() {
  const links = t('footerLinks'), hrefs = t('footerLinks2');
  const year  = new Date().getFullYear();
  const copyTxt = t('copy').replace(/©\s*\d{0,4}\s*/, `© ${year} `);
  const linksHtml = links.map((l,i) => `<a href="${pageUrl(hrefs[i])}">${l}</a>`).join('');
  document.getElementById('footer').innerHTML = `
    <div class="logo"><img src="assets/logo-nav.png" alt="SWILAN — Private Real Estate" loading="lazy"/></div>
    <div class="sub">${CONFIG.empresa.razao} · NIF ${CONFIG.empresa.nif}</div>
    <div class="sub" style="margin-top:.3rem">${CONFIG.empresa.morada}</div>
    <div class="links">${linksHtml}</div>
    <div class="links" style="margin-top:.4rem;">
      <a href="${pageUrl('politica-privacidade.html')}">${t('footerPriv')}</a>
      <a href="${pageUrl('cookies.html')}">${t('footerCookies')}</a>
      <a href="${pageUrl('termos.html')}">${t('footerTermos')}</a>
    </div>
    <div class="footer-social" style="margin-top:.9rem;display:flex;gap:1.1rem;justify-content:center;align-items:center;">
      <a href="${CONFIG.redes.instagram}" target="_blank" rel="noopener" aria-label="Instagram" style="color:#BE9F62;display:inline-flex;transition:opacity .2s;" onmouseover="this.style.opacity=.65" onmouseout="this.style.opacity=1">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.38C1.36 2.67.94 3.34.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.12.66.66 1.33 1.08 2.12 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 002.12-1.38 5.86 5.86 0 001.38-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 00-1.38-2.12A5.86 5.86 0 0019.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-10.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg>
      </a>
      <a href="${CONFIG.redes.facebook}" target="_blank" rel="noopener" aria-label="Facebook" style="color:#BE9F62;display:inline-flex;transition:opacity .2s;" onmouseover="this.style.opacity=.65" onmouseout="this.style.opacity=1">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8v8.44C19.61 23.08 24 18.09 24 12.07z"/></svg>
      </a>
    </div>
    <div class="footer-legal">
      <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener">${t('footerLivro')}</a>
      &nbsp;·&nbsp;
      <a href="https://www.consumidor.gov.pt" target="_blank" rel="noopener">RAL</a>
      &nbsp;·&nbsp;
      <span>${t('footerDisclaimer')}</span>
    </div>
  `;
}

// ── Floating + sticky WhatsApp ────────────────────────────────────
function renderWaFloat() {
  let el = document.getElementById('wa-float');
  if (!el) {
    el = document.createElement('a');
    el.id = 'wa-float';
    el.setAttribute('aria-label','WhatsApp');
    el.setAttribute('target','_blank');
    el.setAttribute('rel','noopener');
    el.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9998;background:#25D366;color:#fff;border-radius:50%;width:56px;height:56px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 18px rgba(37,211,102,.4);';
    el.innerHTML = `<svg width="26" height="26" fill="white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.526 5.845L.057 23.886l6.187-1.452A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.81 9.81 0 01-5.007-1.372l-.36-.213-3.672.862.877-3.581-.234-.369A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>`;
    document.body.appendChild(el);
  }
  el.href = waUrl();
}

function renderMobileCta() {
  if (document.getElementById('mobile-cta')) return;
  const bar = document.createElement('div');
  bar.id = 'mobile-cta';
  bar.innerHTML = `
    <a href="${pageUrl('dossier.html')}" class="mcta-dossier">${t('stickyDossier')}</a>
    <a href="${waUrl()}" target="_blank" rel="noopener" class="mcta-wa">${WA_SVG} WhatsApp</a>
  `;
  document.body.appendChild(bar);
}

// ── Reveal on scroll ──────────────────────────────────────────────
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: .1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ── Property cards (editorial) ────────────────────────────────────
function estadoBadge(estado) {
  if (estado === 'pronto')     return `<span class="state state-pronto">${t('estadoPronto')}</span>`;
  if (estado === 'construcao') return `<span class="state state-soon">${t('estadoConstrucao')}</span>`;
  if (estado === 'obra')       return `<span class="state state-soon">${t('estadoObra')}</span>`;
  if (estado === 'projeto')    return `<span class="state state-soon">${t('estadoProjeto')}</span>`;
  return `<span class="state state-life">${t('estadoLifestyle')}</span>`;
}

// Nome curto e texto de cada cartao vem do i18n (nmGaiaC, hlGaiaC...); se faltar, usa o config.
const chaveImovel = (pre, id) => pre + id.replace(/(^|-)(\w)/g, (m, a, b) => b.toUpperCase());
const trImovel = (pre, id, alt) => { const k = chaveImovel(pre, id); const v = t(k); return v === k ? alt : v; };
// opts.curto: dentro de um grupo por empreendimento esconde a linha "empreendimento · regiao"
function renderCards(containerId, limit, filterFn, opts = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;
  let imoveis = CONFIG.imoveis.slice();
  if (filterFn) imoveis = imoveis.filter(filterFn);
  if (limit) imoveis = imoveis.slice(0, limit);

  const fallback = im => encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="420"><rect fill="#0E1C2B" width="600" height="420"/><text fill="#BE9F62" x="300" y="200" font-family="Georgia,serif" font-size="26" text-anchor="middle">${im.nome}</text><text fill="rgba(247,243,236,0.45)" x="300" y="236" font-family="sans-serif" font-size="15" text-anchor="middle">Imagem disponível no dossier</text></svg>`);

  container.innerHTML = imoveis.map(im => `
    <article class="pcard reveal" data-estado="${im.estado}" data-regiao="${im.regiao}">
      <a class="pcard-media" href="${pageUrl(im.url)}">
        <img src="${im.foto}" alt="${im.fotoAlt}" loading="lazy" onerror="this.onerror=null;this.src='data:image/svg+xml,${fallback(im)}'"/>
        ${estadoBadge(im.estado)}
      </a>
      <div class="pcard-body">
        ${opts.curto ? '' : `<p class="pcard-region">${im.emp ? im.emp + ' · ' : ''}${im.regiao}</p>`}
        <h3 class="pcard-name">${trImovel('nm', im.id, im.nome.split(' — ').pop())}</h3>
        <p class="pcard-highlight">${trImovel('hl', im.id, im.destaque)}</p>
        <div class="pcard-foot">
          <span class="pcard-price">${im.preco === 'Sob consulta' ? t('shSobConsulta') : im.preco}</span>
          <a href="${pageUrl(im.url)}" class="pcard-cta">${t('cardVer')} →</a>
        </div>
      </div>
    </article>
  `).join('');

  if (window.__reveal_refresh) window.__reveal_refresh();
}

// ── Form (dossier / qualificado) ──────────────────────────────────
function initImovelForm(origemLabel) {
  const form = document.getElementById('contact-form');
  if (!form) return;

  // Popula select de "interesse" simples se existir e estiver vazio
  const sel = form.querySelector('select[name="interesse"]') || document.getElementById('interesse-select');
  if (sel && sel.options.length === 0) {
    sel.innerHTML = `
      <option value="">${t('formInteresse')}</option>
      <option value="receber-dossier">${t('formPedido1')}</option>
      <option value="agendar-visita">${t('formPedido2')}</option>
      <option value="lista-privada">${t('formPedido4')}</option>
      <option value="falar-responsavel">${t('formPedido3')}</option>`;
  }

  // Página de agradecimento (só onde estiver definida em CONFIG.obrigado)
  const thanksPage = (CONFIG.obrigado || {})[document.body.dataset.page || ''] || null;
  let submitting = false;

  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    if (submitting) return;               // impede cliques duplicados
    const btn = form.querySelector('[type=submit]');
    const msg = document.getElementById('form-msg');
    const showErr = (m) => { if (msg) { msg.textContent = m; msg.style.color = '#f87171'; msg.style.display = 'block'; } };

    // Fallback honesto: webhook por configurar → indicar WhatsApp
    if (String(CONFIG.webhook).includes('WEBHOOK_URL')) {
      showErr('Formulário em configuração. Por favor, fale diretamente por WhatsApp.');
      return;
    }

    // honeypot anti-spam: se preenchido, ignora silenciosamente
    const hp = form.querySelector('[name="website"]');
    if (hp && hp.value) { return; }

    // consentimento RGPD
    const rgpd = form.querySelector('[name="rgpd"]');
    if (rgpd && !rgpd.checked) { showErr(t('formRgpdErro')); return; }

    // campos obrigatórios
    // O telefone é opcional: o HTML não o marca como required e exigi-lo aqui
    // bloqueava envios sem o utilizador perceber porquê.
    const req = { nome:t('lblNome'), email:t('lblEmail'), imovel:t('lblImovel'), pedido:t('lblPedido') };
    for (const k in req) {
      const fld = form.querySelector(`[name="${k}"]`);
      if (fld && !String(fld.value).trim()) { showErr(`${t('formPreencha')}${req[k]}.`); if (fld.focus) fld.focus(); return; }
    }

    submitting = true;
    const original = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = t('formEnviando'); }
    if (msg) { msg.style.display = 'none'; }
    const data = Object.fromEntries(new FormData(form));
    delete data.website;
    data.origem = origemLabel; data.idioma = getLang(); data.url = location.href;
    data.timestamp = new Date().toISOString();
    data.userAgent = navigator.userAgent;
    data.consentimento = rgpd ? rgpd.checked : null;

    // tags automáticas
    const tagMap = { 'gaia-c':['Gaia C','Entrega 2026'], 'gaia-d':['Gaia D','Entrega 2026'], 'axis-t0':['Áxis T0','Entrega 2027'], 'axis-t1':['Áxis T1','Entrega 2027'], 'raizes-t0':['Raízes T0','Escritura 2030'], 'raizes-t1':['Raízes T1','Escritura 2030'] };
    let tags = (tagMap[data.imovel] || ['Geral']).slice();
    const objT = { 'Habitação própria':'Habitação própria', 'Segunda habitação':'Segunda habitação', 'Investimento patrimonial':'Investidor', 'Compra para revenda':'Investidor' };
    if (objT[data.objetivo]) tags.push(objT[data.objetivo]);
    const finT = { 'Compra sem financiamento':'Sem financiamento', 'Financiamento aprovado':'Financiamento aprovado' };
    if (finT[data.financiamento]) tags.push(finT[data.financiamento]);
    data.tags = tags.join(', ');

    // Resumo formatado (HTML) — pronto a usar no corpo do email de notificação
    const nomes = { 'gaia-c':'Gaia — Fração C', 'gaia-d':'Gaia — Fração D', 'axis-t0':'Áxis — Estúdio T0', 'axis-t1':'Áxis — Apartamento T1', 'raizes-t0':'Raízes — Estúdio T0', 'raizes-t1':'Raízes — Apartamento T1', 'portfolio':'Portfólio completo' };
    data.resumo =
      '<b>Nome:</b> ' + (data.nome || '—') + '<br>' +
      '<b>Email:</b> ' + (data.email || '—') + '<br>' +
      '<b>Telefone:</b> ' + (data.telefone || '—') + '<br>' +
      '<b>Imóvel:</b> ' + (nomes[data.imovel] || data.imovel || '—') + '<br>' +
      '<b>Pedido:</b> ' + (data.pedido || '—') + '<br>' +
      '<b>Objetivo:</b> ' + (data.objetivo || '—') + '<br>' +
      '<b>Prazo:</b> ' + (data.prazo || '—') + '<br>' +
      '<b>Financiamento:</b> ' + (data.financiamento || '—') + '<br>' +
      '<b>Mensagem:</b> ' + (data.mensagem || '—') + '<br>' +
      '<b>Tags:</b> ' + (data.tags || '—') + '<br>' +
      '<b>Página:</b> ' + data.url;

    try {
      const res = await fetch(CONFIG.webhook, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) });
      // Só é sucesso se o serviço confirmar (2xx). Sem isto, um erro 4xx/5xx
      // passaria por bom e contaria como conversão indevida.
      if (!res.ok) throw new Error('HTTP ' + res.status);

      if (msg) { msg.textContent = t('formOk'); msg.style.color = '#4ade80'; msg.style.display = 'block'; }
      form.reset();

      // Redireciona apenas após confirmação real do envio (mantém o idioma)
      if (thanksPage) { window.location.assign(pageUrl(thanksPage)); return; }
    } catch {
      // Erro: dados preenchidos mantêm-se (não há reset) e o botão volta a ficar ativo
      if (msg) { msg.textContent = t('formErro'); msg.style.color = '#f87171'; msg.style.display = 'block'; }
    }
    submitting = false;
    if (btn) { btn.disabled = false; btn.textContent = original || 'Enviar pedido'; }
  });
}

// ── Consentimento de cookies (RGPD / Google Consent Mode v2) ──────
function setConsent(granted) {
  try { localStorage.setItem('swilan_consent', granted ? 'granted' : 'denied'); } catch (e) {}
  if (typeof gtag === 'function') {
    const v = granted ? 'granted' : 'denied';
    gtag('consent', 'update', {
      ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v
    });
  }
  document.body.classList.remove('consent-open');
  const b = document.getElementById('consent-banner');
  if (b) { b.classList.remove('show'); setTimeout(() => b.remove(), 350); }
}

function renderConsentBanner() {
  let saved = null;
  try { saved = localStorage.getItem('swilan_consent'); } catch (e) {}
  if (saved === 'granted' || saved === 'denied') return;   // já decidiu

  const el = document.createElement('div');
  el.id = 'consent-banner';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', t('ckTitulo'));
  el.innerHTML = `
    <p>${t('ckTexto')} <a href="${pageUrl('cookies.html')}">${t('ckLink')}</a></p>
    <div class="consent-actions">
      <button id="consent-reject" type="button">${t('ckRecusar')}</button>
      <button id="consent-accept" type="button">${t('ckAceitar')}</button>
    </div>`;
  document.body.appendChild(el);
  document.body.classList.add('consent-open');
  // setTimeout (e não requestAnimationFrame): rAF não dispara em separadores
  // em segundo plano, o que deixaria o banner invisível.
  setTimeout(() => el.classList.add('show'), 60);
  document.getElementById('consent-accept').addEventListener('click', () => setConsent(true));
  document.getElementById('consent-reject').addEventListener('click', () => setConsent(false));
}

// ── i18n estático + links ─────────────────────────────────────────
// Cartao da fundadora acima de cada formulario (padrao do setor: rosto antes do pedido de dados)
function renderFounderCard() {
  document.querySelectorAll('form#contact-form').forEach(form => {
    if (form.previousElementSibling && form.previousElementSibling.classList.contains('founder-card')) return;
    const card = document.createElement('div');
    card.className = 'founder-card';
    card.innerHTML = `
      <img src="assets/proprietaria-mini.jpg" data-i18n-alt="sbPropAlt" alt="" width="72" height="72" loading="lazy" decoding="async"/>
      <div>
        <p class="founder-card-nome" data-i18n="sbPropAssin">Swilan Cuénod</p>
        <p class="founder-card-cargo" data-i18n="sbPropCargo">Fundadora</p>
      </div>
      <a href="${waUrl()}" class="founder-card-wa" target="_blank" rel="noopener">${WA_SVG}<span data-i18n="navWa">Falar no WhatsApp</span></a>`;
    form.parentNode.insertBefore(card, form);
    if (temFundoEscuro(card)) card.classList.add('founder-card--dark');
  });
}

// Fundo escuro de verdade (classe ou estilo no HTML): procura o primeiro antepassado com cor de fundo
function temFundoEscuro(el) {
  for (let n = el.parentElement; n; n = n.parentElement) {
    const m = getComputedStyle(n).backgroundColor.match(/\d+(\.\d+)?/g);
    if (!m || (m.length === 4 && +m[3] === 0)) continue;   // transparente: subir
    const [r, g, b] = m.map(Number);
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.4;
  }
  return false;
}

function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = t(el.getAttribute('data-i18n'));
    if (val) el.innerHTML = String(val).replace(/\n/g, '<br/>');
  });
  document.querySelectorAll('[data-ph]').forEach(el => {
    const val = t(el.getAttribute('data-ph'));
    if (val) el.placeholder = val;
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const val = t(el.getAttribute('data-i18n-alt'));
    if (val) el.alt = val;
  });
  // <title> e meta description: ficavam sempre em PT, mesmo com ?lang=en.
  // O Google avalia a coerência entre o anúncio e a página de destino.
  const titleEl = document.querySelector('title[data-i18n]');
  if (titleEl) {
    const val = t(titleEl.getAttribute('data-i18n'));
    if (val) document.title = val;
  }
  document.querySelectorAll('meta[data-i18n]').forEach(el => {
    const val = t(el.getAttribute('data-i18n'));
    if (val) el.setAttribute('content', val);
  });
}

function applyLangLinks() {
  if (!CONFIG.langAtivo) return;
  const pages = ['index.html','imoveis.html','gaia.html','gondomar.html','contacto.html','sobre.html','processo.html','portfolio.html','gaia-c.html','gaia-d.html','axis-t0.html','axis-t1.html','raizes-t0.html','raizes-t1.html','dossier.html','faq.html'];
  pages.forEach(page => document.querySelectorAll(`[href="${page}"]`).forEach(a => { a.href = pageUrl(page); }));
}

// ── Conversão Google Ads no clique do WhatsApp ────────────────────
// Delegado no documento: apanha os botões de WhatsApp de todas as
// páginas (hero, formulário, float, barra mobile) sem os alterar.
function initWaConversion() {
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (!a || typeof gtag !== 'function') return;
    gtag('event', 'conversion', {
      send_to: 'AW-18330422032/NHKFCOTU-d0cEJCW0KRE',
      value: 1.0,
      currency: 'EUR'
    });
  });
}

// ── Init ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page || 'index';
  document.documentElement.lang = { pt:'pt-PT', en:'en', es:'es' }[getLang()] || 'pt-PT';
  renderNav(page);
  renderFooter();
  renderWaFloat();
  initWaConversion();
  renderMobileCta();
  initReveal();
  window.__reveal_refresh = initReveal;
  initImovelForm('swilan-site-' + page);
  renderFounderCard();
  applyI18n();
  applyLangLinks();
  document.querySelectorAll('[data-brochura]').forEach(a => { a.href = `assets/swilan-brochura-${getLang()==='pt'?'pt':'en'}.pdf`; });
  renderConsentBanner();
  if (document.getElementById('cards-home'))    renderCards('cards-home', 4);
  if (document.getElementById('cards-imoveis')) renderCards('cards-imoveis');
});
