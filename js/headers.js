// Kopf- und Fusszeile aus dem versteckten #header einfuegen
const header = document.getElementById('header').innerHTML;
const isPrint = /print-pdf|view=print/i.test(window.location.search);

if (isPrint) {
  Reveal.on('ready', () => {
    document.querySelectorAll('.slide-background').forEach((bg) => bg.insertAdjacentHTML('beforeend', header));
  });
} else {
  document.querySelector('div.reveal').insertAdjacentHTML('beforeend', header);
}
