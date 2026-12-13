let compteur = 0;
const increment = document.querySelector('#increment');
const charger = document.querySelector('#charger');
const resultat = document.querySelector('#resultat');
increment.addEventListener('click', () => {
  document.querySelector('#compteur').textContent = String(++compteur);
});
charger.addEventListener('click', async () => {
  charger.disabled = true;
  resultat.textContent = 'Chargement…';
  try {
    const response = await fetch('./donnees.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    resultat.textContent = `${data.ville} : ${data.temperature} °C (donnée fictive)`;
  } catch (e) {
    resultat.textContent = 'Lecture impossible. Lancez le serveur HTTP local.';
  } finally { charger.disabled = false; }
});
