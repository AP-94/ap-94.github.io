const home = document.querySelector('.home');
const launchpad = document.querySelector('.launchpad');
const preview = document.querySelector('.quick-look');
const back = preview.querySelector('.home-button');
const previewTitle = preview.querySelector('h2');
const previewShot = preview.querySelector('.preview-shot');
const previewLink = preview.querySelector('a');
let lastLauncher;

for (const project of document.querySelectorAll('[data-preview]')) {
  const title = project.querySelector('h3').textContent.replace('↗', '').trim();
  const link = project.querySelector('a');
  const icon = project.dataset.icon
    ? 'assets/portfolio/' + project.dataset.icon + '.webp'
    : project.querySelector('img').getAttribute('src');

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'app-icon';
  button.setAttribute('aria-label', 'Preview ' + title);
  const image = new Image(42, 42);
  image.src = icon;
  image.alt = '';
  const label = document.createElement('span');
  label.textContent = project.dataset.label;
  button.append(image, label);
  launchpad.append(button);

  button.addEventListener('click', () => {
    lastLauncher = button;
    const origin = button.getBoundingClientRect();
    const screen = home.getBoundingClientRect();
    preview.style.transformOrigin = (origin.x - screen.x + origin.width / 2) + 'px ' +
      (origin.y - screen.y + origin.height / 2) + 'px';
    previewTitle.textContent = title;
    preview.querySelector('.preview-icon').src = icon;
    preview.querySelector('.preview-copy').textContent = project.querySelector('p').textContent;
    previewLink.href = link.href;
    previewLink.textContent = link.hostname === 'apps.apple.com' ? 'View on App Store ↗' : 'Visit project site ↗';
    previewShot.src = 'assets/portfolio/' + project.dataset.preview + '.webp';
    previewShot.alt = title + ' app preview';
    home.hidden = true;
    preview.hidden = false;
    preview.querySelector('.preview-main').scrollTop = 0;
    back.focus({ preventScroll: true });
  });
}

function returnHome() {
  preview.hidden = true;
  home.hidden = false;
  lastLauncher?.focus({ preventScroll: true });
}
back.addEventListener('click', returnHome);
preview.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    returnHome();
  }
});

document.querySelector('.device-hint').hidden = false;
const madridTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit'
});
const madridDate = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Madrid', weekday: 'long', month: 'short', day: 'numeric'
});
function updateClock() {
  const now = new Date();
  const time = madridTime.format(now);
  document.querySelector('.local-time').textContent = time;
  document.querySelector('.local-date').textContent = madridDate.format(now);
  document.querySelector('.time').textContent = time;
}
updateClock();
setInterval(updateClock, 15000);
