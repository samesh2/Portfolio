const menuButton = document.querySelector('.hamburger');
const menu = document.querySelector('#menu');
const links = [...menu.querySelectorAll('a'), document.querySelector('.talk')];
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('click', event => {
    if (!menuButton.contains(event.target)) setMenu(false);
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuButton.focus();
    }
});

document.addEventListener('focusin', event => {
    if (!event.target.closest('nav')) setMenu(false);
});
matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false));

let active;
function updateNavigation() {
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const index = atEnd ? links.length - 1 :
        sections.findLastIndex(section => section.getBoundingClientRect().top <= window.innerHeight * .32);
    const current = links[Math.max(0, index)];
    if (active === current) return;
    links.forEach(link => link.removeAttribute('aria-current'));
    current.setAttribute('aria-current', 'location');
    active = current;
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

// Visitors review the message in their own email app before sending it.
document.querySelector('.contact-form').addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(data.get('subject'));
    const body = encodeURIComponent(
        data.get('message') + '\r\n\r\n' + data.get('name') + ' <' + data.get('email') + '>'
    );
    window.location.href = 'mailto:wathosamuel@gmail.com?subject=' + subject + '&body=' + body;
});
