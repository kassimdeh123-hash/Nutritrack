
/* ==================================
   NUTRITRACK 2.0
   ================================== */

// 1. CONFIGURATION SUPABASE
// Remplace les deux valeurs ci-dessous
// par celles enregistrées dans tes Notes.

const SUPABASE_URL = "COLLE_ICI_TON_PROJECT_URL";
const SUPABASE_KEY = "COLLE_ICI_TA_PUBLISHABLE_KEY";

// La connexion cloud sera activée après
// l'ajout de la bibliothèque Supabase
// et la configuration de la base de données.

let supabaseClient = null;

// 2. DONNÉES DE L'APPLICATION

let aliments = JSON.parse(
  localStorage.getItem("nutritrack_aliments") || "[]"
);

let nombreVerres = Number(
  localStorage.getItem("nutritrack_eau") || 0
);

// 3. SAUVEGARDE LOCALE

function sauvegarder() {
  localStorage.setItem(
    "nutritrack_aliments",
    JSON.stringify(aliments)
  );

  localStorage.setItem(
    "nutritrack_eau",
    nombreVerres
  );
}

// 4. AFFICHAGE DES MESSAGES

function showMessage(message) {
  const zone = document.getElementById("message");

  if (zone) {
    zone.textContent = message;
  }
}

// 5. JOURNAL ALIMENTAIRE

function ajouterAliment() {
  const champ = document.getElementById("aliment");
  const moment = document.getElementById("moment");
  const liste = document.getElementById("listeAliments");

  if (!champ || !moment || !liste) return;

  const nom = champ.value.trim();

  if (!nom) {
    showMessage("Entre le nom d'un aliment.");
    return;
  }

  aliments.push({
    id: Date.now(),
    nom: nom,
    moment: moment.value,
    date: new Date().toLocaleDateString("fr-FR")
  });

  sauvegarder();
  afficherAliments();

  champ.value = "";
  showMessage("Aliment ajouté ! 🌱");
}

function afficherAliments() {
  const liste = document.getElementById("listeAliments");

  if (!liste) return;

  liste.innerHTML = "";

  aliments.forEach((aliment) => {
    const ligne = document.createElement("li");

    const texte = document.createElement("span");
    texte.textContent =
      `${aliment.nom} — ${aliment.moment}`;

    const bouton = document.createElement("button");
    bouton.textContent = "Supprimer";
    bouton.type = "button";
    bouton.onclick = () => supprimerAliment(aliment.id);

    ligne.appendChild(texte);
    ligne.appendChild(bouton);

    liste.appendChild(ligne);
  });
}

function supprimerAliment(id) {
  aliments = aliments.filter(
    aliment => aliment.id !== id
  );

  sauvegarder();
  afficherAliments();
  showMessage("Aliment supprimé.");
}

// 6. HYDRATATION

function afficherCompteurEau() {
  const compteur = document.getElementById("compteurEau");

  if (compteur) {
    compteur.textContent =
      `${nombreVerres} verre(s) enregistré(s) 💧`;
  }
}

function ajouterEau() {
  nombreVerres++;
  sauvegarder();
  afficherCompteurEau();
}

function retirerEau() {
  if (nombreVerres > 0) {
    nombreVerres--;
    sauvegarder();
    afficherCompteurEau();
  }
}

// 7. RECHERCHE ALIMENTAIRE
// Informations indicatives : elles peuvent varier
// selon les marques et les portions.

const baseAliments = {
  pomme: "La pomme apporte notamment des fibres et de l'eau.",
  banane: "La banane apporte notamment des glucides et du potassium.",
  riz: "Le riz est une source de glucides.",
  oeuf: "L'œuf apporte des protéines et plusieurs nutriments.",
  yaourt: "Le yaourt apporte notamment des protéines et du calcium.",
  carotte: "La carotte apporte notamment des fibres et du bêta-carotène.",
  lentilles: "Les lentilles apportent des protéines végétales et des fibres.",
  pain: "Le pain apporte notamment des glucides et, selon le type, des fibres."
};

function rechercherAliment() {
  const champ = document.getElementById("rechercheAliment");

  if (!champ) {
    showMessage("La zone de recherche n'est pas encore présente dans le HTML.");
    return;
  }

  const recherche = champ.value.trim().toLowerCase();
  const resultat = document.getElementById("resultatRecherche");

  if (!resultat) return;

  if (!recherche) {
    resultat.textContent = "Entre un aliment à rechercher.";
    return;
  }

  const information = baseAliments[recherche];

  resultat.textContent = information ||
    "Aucune information disponible pour cet aliment.";
}

// 8. BILAN DE LA JOURNÉE

function afficherBilan() {
  const bilan = document.getElementById("bilan");

  if (!bilan) {
    showMessage(
      `${aliments.length} aliment(s) enregistré(s) et ${nombreVerres} verre(s) d'eau.`
    );
    return;
  }

  bilan.textContent =
    `Aujourd'hui : ${aliments.length} aliment(s) enregistré(s) et ${nombreVerres} verre(s) d'eau.`;
}

// 9. INITIALISATION

document.addEventListener("DOMContentLoaded", () => {
  afficherAliments();
  afficherCompteurEau();
  afficherBilan();

  console.log("NutriTrack est prêt ! 🌱");
});
