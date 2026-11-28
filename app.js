'use strict';

const ISSUER = 'GD5XJ7HDZ2TQ3V2KVEL6Q527QRKM6NF2QH2JFG37BP4MW6MCTFDDMMCC';
const ASSET_CODE = 'MCC';
const HORIZON = 'https://horizon.stellar.org';

// These are directory references supplied by the site owner, not verified Stellar assets.
const directory = [
  ['Apple','AAPL','Consumer technology and digital services.'],
  ['Microsoft','MSFT','Enterprise software, cloud infrastructure, and productivity platforms.'],
  ['Alphabet','GOOGL','Search, digital advertising, cloud, and AI-driven services.'],
  ['Amazon','AMZN','Global commerce, logistics, and cloud computing infrastructure.'],
  ['Tesla','TSLA','Electric vehicles, energy storage, and mobility technology.'],
  ['Visa','V','Global payments network and digital transaction infrastructure.'],
  ['Coca-Cola','KO','Global beverage brands and consumer refreshment products.'],
  ['Broadcom','AVGO','Semiconductors and infrastructure software technologies.'],
  ['Alibaba','BABA','Digital commerce, cloud services, and technology platforms.'],
  ['Toronto-Dominion Bank','TD','Canadian banking and financial services group.'],
  ['Qualcomm','QCOM','Wireless communications, mobile chipsets, and connectivity technology.'],
  ['Cloudflare','NET','Internet security, performance, and edge cloud services.'],
  ['Spotify','SPOT','Audio streaming, music discovery, and creator distribution.'],
  ['Ferrari','RACE','Luxury performance vehicles, racing, and automotive engineering.'],
  ['Becton','BDX','Healthcare technology, medical devices, and diagnostics reference.'],
  ['Nike','NKE','Athletic footwear, apparel, and sports innovation.'],
  ['Block','XYZ','Financial technology, payments, and commerce tools.'],
  ['Corpay','CPAY','Corporate payments, fuel cards, and expense management.'],
  ['FedEx','FDX','Global parcel transportation, logistics, and supply-chain services.'],
  ['Target','TGT','U.S. retail, household goods, apparel, and everyday essentials.'],
  ['VALE','VALE','Global mining and materials, with a focus on iron ore and nickel.'],
  ['Biogen','BIIB','Biotechnology and medicines for neurological and rare diseases.'],
  ['IQ','IQ','Media and entertainment reference; confirm the intended issuer and asset identity.'],
  ['Roblox','RBLX','Interactive digital experiences and user-created virtual worlds.'],
  ['Coinbase','COIN','Digital-asset exchange services and crypto infrastructure.'],
  ['Walmart','WMT','Global retail, grocery, and omnichannel commerce.'],
  ['BlackRock','BLK','Global investment management and financial technology.'],
  ['Meta','META','Social platforms, digital communication, and immersive technology.'],
  ['Novartis','NVS','Global pharmaceuticals and innovative medicines.'],
  ['HSBC','HSBC','International banking and financial services.'],
  ['Shell','SHEL','Integrated energy, fuels, chemicals, and energy-transition activities.'],
  ['RTX','RTX','Aerospace systems, defence technology, and advanced engineering.'],
  ['Texas Instruments','TXN','Analog and embedded semiconductor technologies.'],
  ['PepsiCo','PEP','Global food, snack, and beverage brands.'],
  ['Verizon','VZ','Telecommunications, wireless connectivity, and broadband services.'],
  ['Pfizer','PFE','Research-led biopharmaceuticals and global medicines.'],
  ['Deere','DE','Agricultural, construction, and forestry machinery technology.'],
  ['Evergy','EVRG','Electric utility services and power generation.'],
  ['PulteGroup','PHM','Homebuilding and residential real-estate development.'],
  ['ATI','ATI','Specialty materials and advanced alloys for industrial and aerospace uses.'],
  ['Dollar Tree','DLTR','Value retail and everyday consumer merchandise.'],
  ['KeyCorp','KEY','Banking, lending, and financial services.'],
  ['WEMIX','WEMIX','Blockchain and gaming ecosystem project reference.'],
  ['PURR','PURR','Community-token reference; exact network, issuer, and utility require confirmation.'],
  ['ONECHAIN','ONECHAIN','Blockchain project reference; confirm official asset code and issuer.'],
  ['SUSHISWAP','SUSHI','Decentralized exchange and on-chain liquidity ecosystem reference.'],
  ['MERLINCHAIN','MERLINCHAIN','Bitcoin-focused Layer 2 ecosystem reference.'],
  ['ALLORA','ALLORA','Decentralized intelligence-network project reference.']
];

const grid = document.getElementById('tokenGrid');
const search = document.getElementById('tokenSearch');
const tokenCount = document.getElementById('tokenCount');

function makeCard(item, index) {
  const [name, ticker, description] = item;
  const card = document.createElement('article');
  card.className = 'token-card';
  const emblem = document.createElement('div');
  emblem.className = 'token-emblem' + (index % 5 === 0 ? ' coin' : '');
  emblem.setAttribute('aria-hidden', 'true');
  emblem.textContent = ticker.slice(0, 2);
  const top = document.createElement('div');
  top.className = 'token-card-top';
  const nameWrap = document.createElement('div');
  nameWrap.className = 'token-name-wrap';
  const title = document.createElement('strong');
  title.className = 'token-name';
  title.textContent = name;
  const symbol = document.createElement('span');
  symbol.className = 'token-ticker';
  symbol.textContent = ticker;
  nameWrap.append(title, symbol);
  top.append(emblem, nameWrap);
  const desc = document.createElement('p');
  desc.className = 'token-description';
  desc.textContent = description;
  const meta = document.createElement('div');
  meta.className = 'token-meta';
  const status = document.createElement('span');
  status.className = 'token-status';
  status.textContent = 'Issuer not supplied';
  const link = document.createElement('a');
  link.className = 'token-card-link';
  link.href = 'https://stellarterm.com/#markets';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'FIND MARKET ↗';
  link.setAttribute('aria-label', `Open StellarTerm markets to search for ${name}; verify the issuer before trading`);
  meta.append(status, link);
  card.append(top, desc, meta);
  card.dataset.search = `${name} ${ticker} ${description}`.toLowerCase();
  return card;
}

function renderDirectory(query = '') {
  const q = query.trim().toLowerCase();
  const filtered = directory.filter(item => item.join(' ').toLowerCase().includes(q));
  grid.replaceChildren(...filtered.map(makeCard));
  tokenCount.textContent = String(filtered.length).padStart(2, '0');
  if (!filtered.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = 'No matching names. Try another search.';
    grid.append(empty);
  }
}
renderDirectory();
search.addEventListener('input', event => renderDirectory(event.target.value));

// Market panel: quote is derived from the live MCC/XLM order book, never a hard-coded estimate.
const marketPrice = document.getElementById('marketPrice');
const marketStatus = document.getElementById('marketStatus');
const bestBidEl = document.getElementById('bestBid');
const bestAskEl = document.getElementById('bestAsk');
const usdEstimateEl = document.getElementById('usdEstimate');
const usdEstimateNote = document.getElementById('usdEstimateNote');
const refreshButton = document.getElementById('refreshPrice');
const fmt = value => Number(value).toLocaleString('en-US', {maximumFractionDigits: 8});

async function loadMarket() {
  marketPrice.textContent = 'Checking live offers…';
  marketStatus.textContent = 'Connecting to Stellar Horizon';
  bestBidEl.textContent = '—';
  bestAskEl.textContent = '—';
  usdEstimateEl.textContent = '—';
  usdEstimateNote.textContent = 'Awaiting live quote';
  refreshButton.disabled = true;
  const assetParams = new URLSearchParams({asset_code: ASSET_CODE, asset_issuer: ISSUER, limit: '1'});
  const bookParams = new URLSearchParams({
    selling_asset_type: 'credit_alphanum4',
    selling_asset_code: ASSET_CODE,
    selling_asset_issuer: ISSUER,
    buying_asset_type: 'native',
    limit: '20'
  });
  try {
    const [assetResponse, bookResponse, xlmUsdResponse] = await Promise.all([
      fetch(`${HORIZON}/assets?${assetParams.toString()}`, {headers: {Accept: 'application/hal+json'}}),
      fetch(`${HORIZON}/order_book?${bookParams.toString()}`, {headers: {Accept: 'application/json'}}),
      fetch('https://api.coingecko.com/api/v3/simple/price?ids=stellar&vs_currencies=usd', {headers: {Accept: 'application/json'}}).catch(() => null)
    ]);
    if (!assetResponse.ok && !bookResponse.ok) throw new Error('Horizon did not return market data');
    const assetData = assetResponse.ok ? await assetResponse.json() : null;
    const bookData = bookResponse.ok ? await bookResponse.json() : null;
    const xlmUsdData = xlmUsdResponse && xlmUsdResponse.ok ? await xlmUsdResponse.json().catch(() => null) : null;
    const xlmUsd = Number(xlmUsdData?.stellar?.usd) || null;
    const assetRecords = assetData?._embedded?.records || [];
    const bids = bookData?.bids || [];
    const asks = bookData?.asks || [];
    const bid = bids[0]?.price;
    const ask = asks[0]?.price;
    if (bid) bestBidEl.textContent = fmt(bid);
    if (ask) bestAskEl.textContent = fmt(ask);

    if (bid && ask) {
      const midpoint = (Number(bid) + Number(ask)) / 2;
      marketPrice.textContent = `${fmt(bid)} — ${fmt(ask)} XLM`;
      marketStatus.textContent = `Indicative midpoint ${fmt(midpoint)} XLM · live best bid / ask`;
      if (xlmUsd) { usdEstimateEl.textContent = `$${(midpoint * xlmUsd).toLocaleString('en-US', {maximumFractionDigits: 8})}`; usdEstimateNote.textContent = `At XLM ≈ $${xlmUsd.toLocaleString('en-US', {maximumFractionDigits: 4})}`; }
    } else if (bid || ask) {
      const oneSide = Number(bid || ask);
      marketPrice.textContent = `${fmt(oneSide)} XLM`;
      marketStatus.textContent = `One side of the order book is available · ${bid ? 'best bid' : 'best ask'} only`;
      if (xlmUsd) { usdEstimateEl.textContent = `$${(oneSide * xlmUsd).toLocaleString('en-US', {maximumFractionDigits: 8})}`; usdEstimateNote.textContent = `Indicative · XLM ≈ $${xlmUsd.toLocaleString('en-US', {maximumFractionDigits: 4})}`; }
    } else if (assetRecords.length) {
      marketPrice.textContent = 'No live offers';
      marketStatus.textContent = 'Asset appears in the Stellar asset index, but no MCC / XLM quotes were returned.';
    } else {
      marketPrice.textContent = 'Quote unavailable';
      marketStatus.textContent = 'No MCC / XLM order-book quote or matching indexed asset was returned.';
    }
  } catch (error) {
    marketPrice.textContent = 'Live quote unavailable';
    marketStatus.textContent = 'Could not reach live market data. Refresh to try again.';
    usdEstimateEl.textContent = '—';
    usdEstimateNote.textContent = 'Live conversion unavailable';
  } finally {
    refreshButton.disabled = false;
  }
}
refreshButton.addEventListener('click', loadMarket);
loadMarket();

// Mobile navigation.
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Canvas cosmos: pointer-responsive stars and upward coin-like particle bursts.
const canvas = document.getElementById('cosmos');
const ctx = canvas.getContext('2d', {alpha: true});
let width = 0, height = 0, dpr = 1;
let pointer = {x: -1000, y: -1000};
let stars = [];
let particles = [];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const starCount = reduceMotion ? 55 : 190;
const colors = [0, 8, 18, 30, 44, 185, 205, 265, 295, 325, 345];

function resizeCanvas() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({length: starCount}, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.35 + .2,
    a: Math.random() * .48 + .13,
    twinkle: Math.random() * .018 + .003,
    phase: Math.random() * Math.PI * 2,
    depth: Math.random() * .75 + .15
  }));
}
window.addEventListener('resize', resizeCanvas, {passive: true});
resizeCanvas();
window.addEventListener('pointermove', event => { pointer.x = event.clientX; pointer.y = event.clientY; }, {passive: true});

function spawnBurst(x, y, count = 500, upward = true) {
  if (reduceMotion) count = Math.min(45, count);
  const remaining = Math.max(0, 2600 - particles.length);
  const total = Math.min(count, remaining);
  for (let i = 0; i < total; i++) {
    const angle = (Math.random() * Math.PI * 2);
    const speed = Math.random() * 5.6 + 1.2;
    const hue = colors[Math.floor(Math.random() * colors.length)] + Math.random() * 8;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed * (upward ? .78 : 1),
      vy: Math.sin(angle) * speed * (upward ? .68 : 1) - (upward ? Math.random() * 3 + 1.8 : 0),
      life: 1,
      decay: Math.random() * .011 + .006,
      size: Math.random() * 3.2 + 1.1,
      hue,
      spin: (Math.random() - .5) * .22,
      rotation: Math.random() * Math.PI,
      coin: Math.random() > .52,
      glow: Math.random() > .68
    });
  }
}

function tick() {
  ctx.clearRect(0, 0, width, height);
  const px = pointer.x < 0 ? width / 2 : pointer.x;
  const py = pointer.y < 0 ? height / 2 : pointer.y;
  for (const star of stars) {
    const dx = star.x - px;
    const dy = star.y - py;
    const dist = Math.hypot(dx, dy) || 1;
    const influence = Math.max(0, 1 - dist / 170);
    const push = influence * 8 * star.depth;
    const sx = star.x + (dx / dist) * push;
    const sy = star.y + (dy / dist) * push;
    star.phase += star.twinkle;
    const alpha = Math.max(.08, star.a + Math.sin(star.phase) * .17);
    ctx.beginPath();
    ctx.fillStyle = `rgba(255,${90 + Math.floor(star.depth * 45)},${125 + Math.floor(star.depth * 40)},${alpha})`;
    ctx.arc(sx, sy, star.r + influence * .8, 0, Math.PI * 2);
    ctx.fill();
  }
  if (particles.length) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += .018;
      p.vx *= .993;
      p.vy *= .993;
      p.rotation += p.spin;
      p.life -= p.decay;
      if (p.life <= 0 || p.y < -50 || p.x < -50 || p.x > width + 50 || p.y > height + 70) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      if (p.coin) {
        ctx.fillStyle = `hsla(${p.hue},100%,${55 + p.life * 20}%,.9)`;
        ctx.strokeStyle = `hsla(${p.hue},100%,88%,.9)`;
        ctx.lineWidth = .7;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 1.15, p.size * .75, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (p.size > 2.2) {
          ctx.fillStyle = `hsla(${p.hue},100%,24%,.9)`;
          ctx.font = `bold ${Math.max(4, p.size * 1.3)}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('$', 0, .3);
        }
      } else {
        ctx.fillStyle = `hsla(${p.hue},100%,70%,.95)`;
        ctx.beginPath();
        ctx.arc(0, 0, p.size * .55, 0, Math.PI * 2);
        ctx.fill();
      }
      if (p.glow) { ctx.shadowBlur = 12; ctx.shadowColor = `hsl(${p.hue},100%,60%)`; }
      ctx.restore();
    }
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

function attachBurst(el, amount, rise = true) {
  el.addEventListener('pointerenter', event => {
    const rect = el.getBoundingClientRect();
    spawnBurst(event.clientX || rect.left + rect.width / 2, event.clientY || rect.top + rect.height / 2, amount, rise);
  }, {passive: true});
  el.addEventListener('focus', () => {
    const rect = el.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, Math.floor(amount * .55), rise);
  });
}
document.querySelectorAll('.currency-float,.art-currency').forEach(el => attachBurst(el, 460, true));
attachBurst(document.getElementById('triangleTrigger'), 1250, true);
