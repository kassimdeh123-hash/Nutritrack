

function showMessage(section) {
  document.getElementById("message").textContent =
    "Bienvenue dans : " + section + " 🌿";
}

function ajouterAliment() {
  const champ = document.getElementById("aliment");
  const moment = document.getElementById("moment");
  const liste = document.getElementById("listeAliments");

  const nom = champ.value.trim();

  if (nom === "") {
    alert("Écris d'abord le nom d'un aliment 😊");
    return;
  }

  const element = document.createElement("li");
  element.textContent = nom + " — " + moment.value;
  liste.appendChild(element);

  champ.value = "";
  champ.focus();
}

let nombreVerres = 0;

function ajouterEau() {
  nombreVerres++;

  document.getElementById("compteurEau").textContent =
    nombreVerres + (nombreVerres > 1 ? " verres enregistrés 💧" : " verre enregistré 💧");
}

function retirerEau() {
  if (nombreVerres > 0) {
    nombreVerres--;
  }

  document.getElementById("compteurEau").textContent =
    nombreVerres + (nombreVerres > 1 ? " verres enregistrés 💧" : " verre enregistré 💧");
}
