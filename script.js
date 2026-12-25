// Met en avant le tarif en cours selon la date du jour.
const jour = (texte) => {
  const [annee, mois, j] = texte.split('-').map(Number);
  return new Date(annee, mois - 1, j);
};
const maintenant = new Date();
document.querySelectorAll('.prices li').forEach((li) => {
  const actuel = maintenant >= jour(li.dataset.debut) && maintenant < jour(li.dataset.fin);
  li.classList.toggle('actuel', actuel);
});

// Referme le menu mobile après un clic sur un lien ou avec Échap.
const menu = document.querySelector('.menu');
menu.addEventListener('click', (e) => {
  if (e.target.closest('nav a')) menu.open = false;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
