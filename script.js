
function showMessage(section) {
  const message = document.getElementById("message");
  if (message) {
    message.textContent = "Bienvenue dans : " + section + " 🌿";
  }
}

function ajouterAliment() {
  const champ = document.getElementById("aliment");
  const moment = document.getElementById("moment");
  const liste = document.getElementById("listeAliments");

  if (!champ || !moment || !liste) return;

  const nom = champ.value.trim();

  if (nom === "") {
    alert("Écris d'abord le nom d'un aliment 😊");
    return;
  }

  const element = document.createElement("li");
  element.textContent = nom + " — " + moment.value;
  liste.appendChild(element);

  champ.value = "";
}

let nombreVerres = 0;

function afficherCompteurEau() {
  const compteur = document.getElementById("compteurEau");

  if (compteur) {
    compteur.textContent =
      nombreVerres + (nombreVerres > 1
        ? " verres enregistrés 💧"
        : " verre enregistré 💧");
  }
}

function ajouterEau() {
  alert("Le bouton hydratation fonctionne !");
  nombreVerres++;
  afficherCompteurEau();
}

function retirerEau() {
  if (nombreVerres > 0) {
    nombreVerres--;
  }

  afficherCompteurEau();
}

