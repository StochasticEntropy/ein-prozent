// Zusätzliche Wegweiser für den Titel. Die Spiel- und Tonknöpfe behalten
// ihre ursprünglichen Elemente, Beschriftungen und Ereignisse.
const title = document.querySelector('#title');
const settings = title.querySelector('#title-settings');
const solo = title.querySelector('#btn-solo');

const marks = {
  solo: '<path fill="currentColor" stroke="none" d="M5 4a1.6 1.6 0 0 1 2.4-1.4l14 8a1.6 1.6 0 0 1 0 2.8l-14 8A1.6 1.6 0 0 1 5 20Z"/>',
  studio: '<rect x="1.5" y="3" width="18" height="13" rx="2"/><path d="M10 16v4m-4 0h8M15 10h7v11h-7z" fill="var(--screen)" />',
  pass: '<path d="M2 8h19l-4-4M22 16H3l4 4"/>',
  settings: '<path d="M2 7h3m6 0h11M2 17h11m6 0h3"/><circle cx="8" cy="7" r="3"/><circle cx="16" cy="17" r="3"/>',
  up: '<path d="M5 11l7-7 7 7M12 4v17"/>'
};
function icon(name) {
  return `<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute"
    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
    stroke-linejoin="round" stroke-linecap="round">${marks[name]}</svg>`;
}

for (const mode of ['solo', 'studio', 'pass']) {
  title.querySelector('#btn-' + mode).insertAdjacentHTML('afterbegin', icon(mode));
}

// Sprungziele bleiben auch nach dem Neuaufbau der Einstellungen gültig.
function jump(name, text, target, focus) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 't-jump';
  button.style.display = 'var(--entrance-jump, none)';
  button.setAttribute('aria-controls', target.id);
  button.setAttribute('aria-label', text);
  button.innerHTML = icon(name) + '<span>' + text + '</span>';
  button.onclick = () => {
    focus()?.focus({preventScroll: true});
    target.scrollIntoView({block: 'start'});
  };
  return button;
}
title.querySelector('.ton').before(jump('settings', 'Einstellungen', settings, () => settings.querySelector('.seg-btn.on')));
settings.after(jump('up', 'Zur Spielwahl', solo, () => solo));

const subtitle = title.querySelector('h1.logo > span');
const mit = document.createElement('b');
const word = subtitle.firstChild;
if (word?.nodeType === Node.TEXT_NODE && word.data.startsWith('MIT ')) {
  word.splitText(3);
  word.before(mit);
  mit.append(word);
}

// Auf schmalen Pulten stehen die Prozentangaben zusammen. Der Jackpot
// wechselt in die nächste Zeile, ohne einen Trenner am Zeilenende.
const claim = title.querySelector('.claim');
const split = claim.textContent.lastIndexOf(' · ');
if (split > 0) {
  const jackpot = document.createElement('span');
  const divider = document.createElement('i');
  divider.textContent = ' · ';
  jackpot.textContent = claim.textContent.slice(split + 3);
  claim.replaceChildren(claim.textContent.slice(0, split), divider, jackpot);
}
