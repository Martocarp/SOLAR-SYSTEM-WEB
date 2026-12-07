const overview = document.querySelector('.overview');
const bodyList = document.querySelector('.bodies');
const bodyTemplate = document.querySelector('#body-template');
const orbits = document.querySelector('.orbits');
const orbitTemplate = document.querySelector('#orbit-template');
const mapError = document.querySelector('.map-error');
const detail = document.querySelector('.detail');
const detailName = document.querySelector('#detail-name');
const detailSprite = document.querySelector('#detail-sprite');
const spriteError = document.querySelector('#sprite-error');
const facts = document.querySelector('#detail-facts');
const references = document.querySelector('#detail-references');
const sources = document.querySelector('#detail-sources');
const mapScroll = document.querySelector('.map-scroll');
const detailControls = detail.querySelectorAll('.detail-info, .detail-time, #back');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const zoomDuration = 780;
const detailFadeDuration = 130;

const bodyIds = ['sun', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
const solarDayIds = new Set(['mercury', 'venus', 'earth', 'mars', 'pluto']);
const factFields = [
  ['diameterKm', 'Diámetro', 'km'],
  ['distanceFromSunKm', 'Distancia al Sol', 'km'],
  ['gravityMs2', 'Gravedad', 'm/s²'],
  ['rotationHours', 'Período de rotación sideral', 'h'],
  ['solarDayHours', 'Día solar', 'h'],
  ['orbitalPeriodDays', 'Período orbital', 'días terrestres'],
  ['temperatureC', 'Temperatura de referencia', '°C'],
  ['ageYears', 'Edad estimada', 'años'],
  ['coreTemperatureC', 'Temperatura del núcleo', '°C'],
];
const numberFormat = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 5 });
const bodiesById = new Map();
let selectedButton;
let selectedBody;
let curiosityIndex = 0;
let view = 'overview';
let savedScroll;
let savedFloatTime;

const isText = (value) => typeof value === 'string' && value.trim().length > 0;

function isValidBody(body) {
  if (!body || Object.keys(body).length !== 16 || !bodyIds.includes(body.id)) return false;
  return ['name', 'classification', 'description', 'notes'].every((key) => isText(body[key]))
    && factFields.every(([key]) => body[key] === null || Number.isFinite(body[key]))
    && Number.isFinite(body[solarDayIds.has(body.id) ? 'solarDayHours' : 'rotationHours'])
    && Array.isArray(body.curiosities) && body.curiosities.length === 3 && body.curiosities.every(isText)
    && Array.isArray(body.sources) && body.sources.length > 0
    && body.sources.every((source) => typeof source === 'string'
      && /^https:\/\/(?:[a-z0-9-]+\.)*nasa\.gov\//i.test(source));
}

function spritePath(id) {
  return `./assets/planets/${id}.png`;
}

function formatDuration(hours) {
  if (hours >= 24) {
    const days = hours / 24;
    const rounded = Math.round(days * 100) / 100;
    const unit = rounded === 1 ? 'día terrestre' : 'días terrestres';
    return `${days === rounded ? '' : '≈ '}${numberFormat.format(rounded)} ${unit}`;
  }

  const minutes = Math.round(hours * 60);
  const wholeHours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  const parts = [];
  if (wholeHours) parts.push(`${wholeHours} h`);
  if (remainingMinutes || !wholeHours) parts.push(`${remainingMinutes} min`);
  return `${hours * 60 === minutes ? '' : '≈ '}${parts.join(' ')}`;
}

function renderCuriosity() {
  document.querySelector('#curiosity-text').textContent = selectedBody.curiosities[curiosityIndex];
  document.querySelector('#curiosity-position').textContent =
    `${curiosityIndex + 1}/${selectedBody.curiosities.length}`;
}

function populateDetail(body) {
  selectedBody = body;
  curiosityIndex = 0;

  detailName.textContent = body.name;
  document.querySelector('#detail-class').textContent = body.classification;
  document.querySelector('#detail-description').textContent = body.description;
  document.querySelector('#detail-notes').textContent = body.notes;
  references.open = false;

  detailSprite.hidden = false;
  detailSprite.alt = `Ilustración pixel art de ${body.name}`;
  spriteError.hidden = true;
  detailSprite.src = spritePath(body.id);

  const solarDay = solarDayIds.has(body.id);
  const timeLabel = body.id === 'sun' ? 'Rotación ecuatorial' :
    solarDay ? 'Duración del día' : 'Período de rotación';
  const duration = formatDuration(solarDay ? body.solarDayHours : body.rotationHours);
  document.querySelector('#time-label').textContent = timeLabel;
  document.querySelector('#time-value').textContent =
    body.id === 'sun' ? `${duration} (aprox.)` : duration;

  facts.replaceChildren();
  for (const [key, label, unit] of factFields) {
    if (body[key] === null) continue;
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const value = document.createElement('dd');
    term.textContent = body.id === 'sun' && key === 'rotationHours' ? 'Rotación ecuatorial de referencia' : label;
    value.textContent = `${numberFormat.format(body[key])} ${unit}`;
    row.append(term, value);
    facts.append(row);
  }

  sources.replaceChildren();
  for (const source of body.sources) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = source;
    link.textContent = source;
    item.append(link);
    sources.append(item);
  }

  renderCuriosity();
}

function animateSprite(source, from, to) {
  const sprite = source.cloneNode();
  sprite.removeAttribute('id');
  sprite.className = 'zoom-sprite';
  sprite.setAttribute('aria-hidden', 'true');
  Object.assign(sprite.style, {
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
  });
  document.body.append(sprite);

  const animation = sprite.animate([
    { transform: 'translate(0, 0) scale(1)' },
    { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})` },
  ], { duration: zoomDuration, easing: 'steps(6, end)', fill: 'forwards' });
  // Settle into the new layout if the viewport changes during a zoom.
  const finish = () => animation.finish();
  window.addEventListener('resize', finish, { once: true });
  animation.finished.then(() => window.removeEventListener('resize', finish));
  return animation;
}

function fade(element, from, to, duration) {
  return element.animate([{ opacity: from }, { opacity: to }], { duration, fill: 'forwards' });
}

function finishDetail() {
  overview.hidden = true;
  detail.hidden = false;
  detail.inert = false;
  view = 'detail';
  window.scrollTo(0, 0);
  detailName.focus({ preventScroll: true });
}

async function showDetail(body, button) {
  view = 'entering';
  selectedButton = button;
  savedScroll = { map: mapScroll.scrollLeft, page: window.scrollY, width: mapScroll.clientWidth };
  savedFloatTime = undefined;
  populateDetail(body);
  const source = button.querySelector('img');
  if (reducedMotion.matches || !source.naturalWidth) {
    finishDetail();
    return;
  }

  const art = source.closest('.body-art');
  art.classList.add('is-paused');
  savedFloatTime = art.getAnimations()[0]?.currentTime;
  const from = source.getBoundingClientRect();

  // Measure the detail in its final layout before the browser paints.
  overview.hidden = true;
  detail.hidden = false;
  window.scrollTo(0, 0);
  const to = detailSprite.getBoundingClientRect();
  detail.hidden = true;
  overview.hidden = false;
  mapScroll.scrollLeft = savedScroll.map;
  window.scrollTo(0, savedScroll.page);
  overview.inert = true;

  button.classList.add('is-selecting');
  source.classList.add('is-zooming');
  const zoom = animateSprite(source, from, to);
  const mapFade = fade(overview, 1, 0, zoomDuration);
  await zoom.finished;
  finishDetail();
  overview.inert = false;
  zoom.effect.target.remove();
  mapFade.cancel();
  button.classList.remove('is-selecting');
  source.classList.remove('is-zooming');
}

function restoreOverview() {
  detail.hidden = true;
  overview.hidden = false;
  mapScroll.scrollLeft = savedScroll.map;
  if (mapScroll.clientWidth !== savedScroll.width) {
    selectedButton.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  window.scrollTo(0, savedScroll.page);
}

async function returnToOverview() {
  if (view !== 'detail') return;
  view = 'returning';
  detail.inert = true;
  const art = selectedButton.querySelector('.body-art');
  const target = art.querySelector('img');

  if (!reducedMotion.matches && detailSprite.naturalWidth && target.naturalWidth) {
    const controlsFade = [...detailControls].map((item) => fade(item, 1, 0, detailFadeDuration));
    await Promise.all(controlsFade.map((animation) => animation.finished));
    const from = detailSprite.getBoundingClientRect();
    overview.inert = true;
    art.classList.add('is-zooming');
    restoreOverview();
    const flotation = art.getAnimations()[0];
    if (flotation && savedFloatTime != null) flotation.currentTime = savedFloatTime;
    const returnWidth = mapScroll.clientWidth;
    const zoom = animateSprite(target, from, target.getBoundingClientRect());
    const mapFade = fade(overview, 0, 1, zoomDuration);
    controlsFade.forEach((animation) => animation.cancel());
    await zoom.finished;
    if (mapScroll.clientWidth !== returnWidth) restoreOverview();
    zoom.effect.target.remove();
    mapFade.cancel();
    art.classList.remove('is-zooming');
  } else {
    restoreOverview();
  }

  art.classList.remove('is-paused');
  overview.inert = false;
  selectedButton.focus({ preventScroll: true });
  view = 'overview';
}

detailSprite.addEventListener('error', () => {
  detailSprite.hidden = true;
  spriteError.hidden = false;
});

bodyList.addEventListener('click', (event) => {
  const button = event.target.closest('.celestial-body');
  if (!button || view !== 'overview') return;
  const { body: id } = button.closest('.body-position').dataset;
  showDetail(bodiesById.get(id), button);
});

bodyList.addEventListener('focusin', (event) => {
  if (view === 'overview' && event.target.matches(':focus-visible')) {
    event.target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
});

document.querySelector('#back').addEventListener('click', returnToOverview);

document.querySelector('#next-curiosity').addEventListener('click', () => {
  if (view !== 'detail') return;
  curiosityIndex = (curiosityIndex + 1) % selectedBody.curiosities.length;
  renderCuriosity();
});

function showMapError(message) {
  mapError.textContent = message;
  mapError.hidden = false;
}

async function renderSolarSystem() {
  let response;
  try {
    response = await fetch('./data/planets.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
  } catch {
    showMapError('No se pudieron cargar los datos. Abrí PSBits desde un servidor HTTP local y recargá la página.');
    return;
  }

  let records;
  try {
    records = await response.json();
  } catch {
    showMapError('El archivo de datos contiene JSON inválido. Revisá data/planets.json y recargá la página.');
    return;
  }
  if (!Array.isArray(records)) {
    showMapError('El archivo de datos debe contener una lista de cuerpos.');
    return;
  }

  const ids = records.map((record) => record?.id);
  for (const record of records) {
    if (isValidBody(record) && ids.indexOf(record.id) === ids.lastIndexOf(record.id)) {
      bodiesById.set(record.id, record);
    }
  }
  if (records.length !== bodyIds.length || bodiesById.size !== bodyIds.length) {
    showMapError('Hay datos incompletos, duplicados o inválidos. Se muestran los cuerpos con una ficha válida.');
  }

  const items = document.createDocumentFragment();
  const curves = document.createDocumentFragment();
  for (const id of bodyIds) {
    const body = bodiesById.get(id);
    if (!body) continue;

    const item = bodyTemplate.content.cloneNode(true);
    const button = item.querySelector('button');
    const image = item.querySelector('img');
    const art = item.querySelector('.body-art');
    const placeholder = item.querySelector('.sprite-placeholder');

    item.firstElementChild.dataset.body = id;
    if (id !== 'sun') {
      const curve = orbitTemplate.content.firstElementChild.cloneNode(true);
      curve.dataset.body = id;
      curves.append(curve);
    }
    const index = bodyIds.indexOf(id);
    art.style.setProperty('--float-period', `${7 + (index * 7 % 6) * 0.8}s`);
    art.style.setProperty('--float-delay', `${-index * 0.73}s`);
    art.style.setProperty('--float-rise', `${-3 - index % 4}px`);
    button.setAttribute('aria-label', body.name);
    item.querySelector('.body-name').textContent = body.name;
    image.addEventListener('error', () => {
      image.hidden = true;
      placeholder.hidden = false;
      button.title = `Sprite no disponible: ${body.name}`;
      button.classList.add('missing-sprite');
    });
    image.src = spritePath(id);
    items.append(item);
  }

  bodyList.append(items);
  orbits.append(curves);
}

renderSolarSystem();

const stars = document.querySelector('.twinkling-stars');
const meteor = document.querySelector('.shooting-star');
let meteorTimer;

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

for (let i = 0; i < 26; i++) {
  const star = document.createElement('span');
  star.className = 'twinkling-star';
  star.style.left = `${randomBetween(1, 98)}%`;
  star.style.top = `${randomBetween(1, 98)}%`;
  star.style.setProperty('--star-size', i % 4 === 0 ? '3px' : '2px');
  star.style.setProperty('--star-color', i % 3 === 0 ? '#c8b8f3' : '#f4f2ff');
  star.style.setProperty('--star-period', `${randomBetween(5, 11)}s`);
  star.style.setProperty('--star-delay', `${-randomBetween(0, 11)}s`);
  star.style.setProperty('--star-brightness', randomBetween(0.32, 0.75));
  stars.append(star);
}

function scheduleMeteor() {
  clearTimeout(meteorTimer);
  if (document.hidden || reducedMotion.matches) {
    meteor.classList.remove('is-crossing');
    return;
  }

  meteorTimer = setTimeout(() => {
    const eastward = Math.random() > 0.5;
    const x = randomBetween(95, 165) * (eastward ? 1 : -1);
    const y = randomBetween(42, 95);
    meteor.style.left = `${randomBetween(18, 78)}%`;
    meteor.style.top = `${randomBetween(6, 69)}%`;
    meteor.style.setProperty('--star-x', `${x}px`);
    meteor.style.setProperty('--star-y', `${y}px`);
    meteor.style.setProperty('--star-angle', `${Math.atan2(y, x)}rad`);
    meteor.classList.add('is-crossing');
    scheduleMeteor();
  }, randomBetween(8000, 15000));
}

meteor.addEventListener('animationend', () => meteor.classList.remove('is-crossing'));
document.addEventListener('visibilitychange', scheduleMeteor);
reducedMotion.addEventListener('change', scheduleMeteor);
scheduleMeteor();
