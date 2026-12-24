const buttonPlus = document.getElementById("plus");
const buttonMoins = document.getElementById("moins");
const buttonRest = document.getElementById("reset");
const elementCompteur = document.getElementById("compteur");

let compteur = 0;
buttonRest.addEventListener("click", () => {
  elementCompteur.textContent = 0;
});

buttonPlus.addEventListener("click", () => {
  elementCompteur.textContent = ++compteur;
});

buttonMoins.addEventListener("click", () => {
  elementCompteur.textContent = --compteur;
});
