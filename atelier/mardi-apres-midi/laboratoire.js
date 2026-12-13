const originalHTML = "<main>\n  <h1>Découvrez les activités</h1>\n  <p>Choisissez une activité près de chez vous.</p>\n  <a class=\"action\" href=\"#activites\">Voir les activités</a>\n  <section id=\"activites\">\n    <h2>Activités fictives</h2>\n    <article><h3>Atelier sciences</h3><p>Une expérience à découvrir.</p></article>\n    <article><h3>Atelier dessin</h3><p>Imaginez une affiche originale.</p></article>\n  </section>\n</main>";
const originalCSS = "* { box-sizing: border-box; }\nbody { margin: 0; font: 18px/1.5 system-ui, sans-serif; color: #14265b; background: #eff5fc; }\nmain { max-width: 760px; margin: auto; padding: 28px; }\nh1 { font-size: 32px; line-height: 1.2; }\n.action { display: inline-block; background-color: #0868bd; color: white; padding: 12px 20px; border-radius: 8px; text-decoration: none; }\na:focus-visible { outline: 3px solid #14265b; outline-offset: 4px; }\narticle { background: white; padding: 16px; border: 1px solid #c9d8e9; border-radius: 10px; margin: 12px 0; }\nh2 { font-size: 24px; }\n";
const $ = id => document.getElementById(id);
const htmlInput = $('html'), cssInput = $('css'), preview = $('preview');
function documentSource() {
  const safeStyle = cssInput.value.replace(/<\/style/gi, '<\\/style');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'"><title>Prototype pédagogique</title><style>${safeStyle}</style></head><body>${htmlInput.value}</body></html>`;
}
function render(message) { preview.srcdoc = documentSource(); $('status').textContent = message; }
function reset() { htmlInput.value = originalHTML; cssInput.value = originalCSS; render('Exemple initial restauré.'); }
$('apply').addEventListener('click', () => render('Aperçu actualisé.'));
$('reset').addEventListener('click', reset);
$('download').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([documentSource()], {type:'text/html;charset=utf-8'}));
  const a = document.createElement('a'); a.href = url; a.download = 'prototype-pedagogique.html'; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $('status').textContent = 'Téléchargement de la page demandé.';
});
reset();
