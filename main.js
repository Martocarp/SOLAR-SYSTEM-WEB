const bodyList = document.querySelector('.bodies');
const bodyTemplate = document.querySelector('#body-template');
const mapError = document.querySelector('.map-error');

bodyList.addEventListener('focusin', (event) => {
  if (event.target.matches(':focus-visible')) {
    event.target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
});

async function renderSolarSystem() {
  try {
    const response = await fetch('./data/planets.json');

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const bodies = await response.json();
    const items = document.createDocumentFragment();

    for (const { id, name } of bodies) {
      const item = bodyTemplate.content.cloneNode(true);
      const button = item.querySelector('button');

      item.firstElementChild.dataset.body = id;
      button.setAttribute('aria-label', name);
      item.querySelector('img').src = `./assets/planets/${id}.png`;
      item.querySelector('.body-name').textContent = name;
      items.append(item);
    }

    bodyList.append(items);
  } catch (error) {
    console.error('Error al cargar el mapa del sistema solar:', error);
    mapError.textContent = 'No se pudo cargar el mapa. Abrí PSBits desde un servidor HTTP local y recargá la página.';
    mapError.hidden = false;
  }
}

renderSolarSystem();
