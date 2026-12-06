// Hue CSS demo: no dependencies.
(() => {
  'use strict';

  // [class name, uses light text (dark backdrop)]
  const GRADIENTS = [
    ['theBridge'], ['deepFocus'], ['blueHour', 1], ['darkAmber', 1], ['prelude'],
    ['saltAndPepper'], ['cashemere'], ['wolverine', 1], ['fullMoon'], ['flamingo'],
    ['earlyMorning'], ['nearLight'], ['mirror'], ['dementor', 1], ['underTheEarth', 1],
    ['backToAlaska'], ['flash'], ['unicorn'], ['tribute', 1], ['twinPeaks'],
    ['youngForest'], ['air'], ['tranquility'], ['silverLake'], ['amnesia'],
    ['silverStone', 1], ['greyConnection'], ['theCapsule'], ['hiddenGems'], ['nightSmoothie'],
    ['goldenLeaf'], ['floatingDream'], ['escape', 1], ['icarus', 1], ['flashlight', 1],
    ['milkyWay'], ['circular'], ['autumn'], ['northKingdom'], ['jupiter', 1],
    ['whiteNoise'], ['silverSurfer'], ['blackSands', 1], ['greyHound', 1], ['returnToAir'],
    ['graphite', 1], ['cosmos', 1], ['ice'], ['comet', 1],
  ];
  const NAMES = GRADIENTS.map(([name]) => name);
  const SOURCE = 'https://github.com/evankarageorgos/hue/blob/master/partials/_';

  const status = document.getElementById('status');

  async function copy(text, button) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API needs a secure context; fall back to a temporary selection.
      const area = Object.assign(document.createElement('textarea'), { value: text });
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;opacity:0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      if (!ok) {
        status.textContent = `Could not copy. The class is ${text}`;
        return;
      }
    }
    const label = button.dataset.label || (button.dataset.label = button.textContent);
    button.textContent = 'Copied!';
    button.dataset.copied = '';
    status.textContent = `Copied ${text} to the clipboard`;
    clearTimeout(button.timer);
    button.timer = setTimeout(() => {
      button.textContent = label;
      delete button.dataset.copied;
    }, 1500);
  }

  // ---- Full screen page ----
  const stage = document.getElementById('stage');
  if (stage) {
    const select = document.getElementById('gradient');
    let current = stage.dataset.gradient;

    select.append(...NAMES.map((name) => new Option(name, name)));

    const show = (name) => {
      if (!NAMES.includes(name) || name === current) return;
      stage.classList.replace(current, name);
      current = stage.dataset.gradient = select.value = name;
      history.replaceState(null, '', `#${name}`);
    };

    const step = (delta) => show(NAMES[(NAMES.indexOf(current) + delta + NAMES.length) % NAMES.length]);

    select.value = current;
    show(location.hash.slice(1));
    select.addEventListener('change', () => show(select.value));
    document.getElementById('prev').addEventListener('click', () => step(-1));
    document.getElementById('next').addEventListener('click', () => step(1));
    document.getElementById('copy').addEventListener('click', (e) => copy(current, e.currentTarget));
    addEventListener('hashchange', () => show(location.hash.slice(1)));
  }

  // ---- Grid page ----
  const tiles = document.getElementById('tiles');
  if (tiles) {
    const template = document.getElementById('tile');
    const fragment = document.createDocumentFragment();
    GRADIENTS.forEach(([name, dark], i) => {
      const tile = template.content.firstElementChild.cloneNode(true);
      tile.classList.add(name);
      tile.classList.toggle('tile--dark', Boolean(dark));
      tile.querySelector('.tile__number').textContent = i + 1;
      const link = tile.querySelector('.tile__link');
      link.href = `${SOURCE}${name.toLowerCase()}.scss`;
      link.textContent = name;
      const button = tile.querySelector('.btn');
      button.dataset.copy = name;
      button.setAttribute('aria-label', `Copy class ${name}`);
      fragment.append(tile);
    });
    tiles.append(fragment);
    tiles.addEventListener('click', (e) => {
      const button = e.target.closest('[data-copy]');
      if (button) copy(button.dataset.copy, button);
    });
  }
})();
