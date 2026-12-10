import java.util.Scanner; // Permet de lire ce que l'utilisateur tape au clavier

public class BibliothequeScolaire {

    // Cherche un titre dans le tableau. Retourne sa position, ou -1 s'il n'existe pas
    static int rechercher(String[] titres, String titre) {
        for (int i = 0; i < titres.length; i++) {
            // equalsIgnoreCase compare deux textes sans tenir compte des majuscules.
            // (On n'utilise pas == pour comparer des String en Java)
            if (titres[i].equalsIgnoreCase(titre)) {
                return i; // trouvé : on renvoie l'indice et on sort de la méthode
            }
        }
        return -1; // on a tout parcouru sans rien trouver
    }

    // Compte combien de cases du tableau valent true (livres disponibles)
    static int compterDisponibles(boolean[] d) {
        int nb = 0; // compteur
        for (int i = 0; i < d.length; i++) {
            if (d[i]) { // équivaut à d[i] == true
                nb++;   // nb = nb + 1
            }
        }
        return nb;
    }

    // Affiche tous les livres avec leur état
    static void afficherLivres(String[] t, boolean[] d) {
        for (int i = 0; i < t.length; i++) {
            // i + 1 : on affiche 1, 2, 3... au lieu de 0, 1, 2...
            if (d[i]) {
                System.out.println((i + 1) + ". " + t[i] + " : disponible");
            } else {
                System.out.println((i + 1) + ". " + t[i] + " : emprunté");
            }
        }
    }

    // SURCHARGE : même nom que la méthode précédente mais avec un paramètre en plus.
    // Java choisit automatiquement la bonne version selon les arguments donnés.
    static void afficherLivres(String[] t, boolean[] d, boolean seulementDisponibles) {
        if (!seulementDisponibles) {   // ! = "non" : si on ne veut pas filtrer
            afficherLivres(t, d);      // on réutilise la première version
            return;                    // et on quitte la méthode
        }
        boolean trouve = false;        // pour savoir si on a affiché au moins un livre
        for (int i = 0; i < t.length; i++) {
            if (d[i]) {
                System.out.println((i + 1) + ". " + t[i]);
                trouve = true;
            }
        }
        if (!trouve) {
            System.out.println("Aucun livre disponible.");
        }
    }

    // Simule un emprunt : le livre passe de disponible (true) à emprunté (false)
    static void emprunter(String[] titres, boolean[] d, String titre) {
        int i = rechercher(titres, titre); // on récupère la position du livre
        if (i == -1) {
            System.out.println("Titre inconnu : aucune modification.");
        } else if (!d[i]) { // le livre n'est pas disponible
            System.out.println("Ce livre est indisponible, emprunt impossible.");
        } else {
            d[i] = false;   // on le marque comme emprunté
            System.out.println("Emprunt effectué : " + titres[i]);
        }
    }

    // Simule un retour : le livre passe de emprunté (false) à disponible (true)
    static void retourner(String[] titres, boolean[] d, String titre) {
        int i = rechercher(titres, titre);
        if (i == -1) {
            System.out.println("Titre inconnu : aucune modification.");
        } else if (d[i]) { // déjà disponible, donc pas emprunté
            System.out.println("Ce livre n'est pas emprunté, retour impossible.");
        } else {
            d[i] = true;
            System.out.println("Retour effectué : " + titres[i]);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in); // System.in = le clavier

        // ----- Saisie du nombre de livres -----
        int n;
        do { // do...while : on répète tant que n < 3
            System.out.print("Nombre de livres (minimum 3) : ");
            // hasNextInt() vérifie que ce qui est tapé est bien un entier.
            // Si ce n'est pas le cas, sc.next() jette la saisie et on redemande.
            while (!sc.hasNextInt()) {
                sc.next();
                System.out.print("Entrez un nombre entier : ");
            }
            n = sc.nextInt();
        } while (n < 3);
        sc.nextLine(); // IMPORTANT : nextInt() laisse un "Entrée" dans le buffer,
                       // on le consomme pour ne pas fausser les nextLine() suivants

        // On crée les tableaux avec la taille choisie
        String[] titres = new String[n];
        boolean[] disponibles = new boolean[n];

        // ----- Saisie des titres et de la disponibilité -----
        for (int i = 0; i < n; i++) {
            System.out.print("Titre du livre " + (i + 1) + " : ");
            titres[i] = sc.nextLine(); // nextLine() lit toute la ligne (espaces compris)
            System.out.print("Disponible ? (o/n) : ");
            String rep = sc.nextLine();
            if (rep.equalsIgnoreCase("o")) {
                disponibles[i] = true;
            } else {
                disponibles[i] = false; // tout ce qui n'est pas "o" = indisponible
            }
        }

        // ----- Menu répété jusqu'à ce que l'utilisateur tape 0 -----
        int choix;
        do {
            System.out.println("\n===== Bibliothèque scolaire ====="); // \n = saut de ligne
            System.out.println("1. Lister tous les ouvrages");
            System.out.println("2. Lister les ouvrages disponibles");
            System.out.println("3. Rechercher un titre");
            System.out.println("4. Emprunter un livre");
            System.out.println("5. Retourner un livre");
            System.out.println("6. Compter les livres disponibles");
            System.out.println("0. Quitter");
            System.out.print("Votre choix : ");
            while (!sc.hasNextInt()) { // même protection contre les saisies non numériques
                sc.next();
                System.out.print("Entrez un nombre : ");
            }
            choix = sc.nextInt();
            sc.nextLine(); // on vide le buffer encore une fois

            if (choix == 1) {
                afficherLivres(titres, disponibles);        // version à 2 paramètres
            } else if (choix == 2) {
                afficherLivres(titres, disponibles, true);  // version surchargée (filtre)
            } else if (choix == 3) {
                System.out.print("Titre recherché : ");
                String titre = sc.nextLine();
                int pos = rechercher(titres, titre);
                if (pos == -1) {
                    System.out.println("Titre inconnu.");
                } else if (disponibles[pos]) {
                    System.out.println("Trouvé en position " + (pos + 1) + " : disponible.");
                } else {
                    System.out.println("Trouvé en position " + (pos + 1) + " : emprunté.");
                }
            } else if (choix == 4) {
                System.out.print("Titre à emprunter : ");
                emprunter(titres, disponibles, sc.nextLine());
            } else if (choix == 5) {
                System.out.print("Titre à retourner : ");
                retourner(titres, disponibles, sc.nextLine());
            } else if (choix == 6) {
                System.out.println("Livres disponibles : " + compterDisponibles(disponibles));
            } else if (choix == 0) {
                System.out.println("Au revoir !");
            } else {
                System.out.println("Choix invalide.");
            }
        } while (choix != 0); // on recommence tant que l'utilisateur ne tape pas 0

        sc.close(); // on ferme le Scanner
    }
}// ===== 1. LES DONNÉES : toutes les unités, par catégorie =====
// Pour chaque unité : [nom complet, facteur]. Le facteur dit combien vaut 1 unité dans l'unité de base de la catégorie.
const categories = { // On crée un objet "categories" qui contient toutes les catégories
  longueur: { // Catégorie longueur (unité de base : le mètre)
    nom: "Longueur", // Nom affiché dans les listes
    unites: { // Les unités de cette catégorie
      "mm": ["Millimètre", 0.001], // 1 mm = 0,001 m
      "cm": ["Centimètre", 0.01], // 1 cm = 0,01 m
      "m": ["Mètre", 1], // 1 m = 1 m (c'est la base)
      "km": ["Kilomètre", 1000], // 1 km = 1000 m
      "in": ["Pouce", 0.0254], // 1 pouce = 0,0254 m
      "ft": ["Pied", 0.3048], // 1 pied = 0,3048 m
      "yd": ["Yard", 0.9144], // 1 yard = 0,9144 m
      "mi": ["Mille", 1609.344] // 1 mille = 1609,344 m
    } // Fin des unités de longueur
  }, // Fin de la catégorie longueur
  masse: { // Catégorie masse (base : le kilogramme)
    nom: "Masse", // Nom affiché
    unites: { // Les unités de masse
      "mg": ["Milligramme", 0.000001], // 1 mg = 0,000001 kg
      "g": ["Gramme", 0.001], // 1 g = 0,001 kg
      "kg": ["Kilogramme", 1], // Base
      "t": ["Tonne", 1000], // 1 tonne = 1000 kg
      "oz": ["Once", 0.028349523], // 1 once = 0,0283 kg
      "lb": ["Livre", 0.45359237] // 1 livre = 0,4536 kg
    } // Fin des unités de masse
  }, // Fin de la catégorie masse
  temperature: { // Catégorie température (cas spécial : pas de simple facteur)
    nom: "Température", // Nom affiché
    unites: { // Les unités de température
      "°C": ["Celsius", null], // null car on n'utilise pas de facteur ici
      "°F": ["Fahrenheit", null], // Idem
      "K": ["Kelvin", null] // Idem
    } // Fin des unités de température
  }, // Fin de la catégorie température
  volume: { // Catégorie volume (base : le litre)
    nom: "Volume", // Nom affiché
    unites: { // Les unités de volume
      "mL": ["Millilitre", 0.001], // 1 mL = 0,001 L
      "L": ["Litre", 1], // Base
      "m³": ["Mètre cube", 1000], // 1 m³ = 1000 L
      "gal": ["Gallon US", 3.785411784], // 1 gallon US = 3,785 L
      "cup": ["Tasse US", 0.2365882365] // 1 tasse US = 0,2366 L
    } // Fin des unités de volume
  }, // Fin de la catégorie volume
  vitesse: { // Catégorie vitesse (base : mètre par seconde)
    nom: "Vitesse", // Nom affiché
    unites: { // Les unités de vitesse
      "m/s": ["Mètre par seconde", 1], // Base
      "km/h": ["Kilomètre par heure", 1 / 3.6], // 1 km/h = 0,2778 m/s
      "mph": ["Mille par heure", 0.44704], // 1 mph = 0,447 m/s
      "nd": ["Nœud", 0.514444] // 1 nœud = 0,5144 m/s
    } // Fin des unités de vitesse
  }, // Fin de la catégorie vitesse
  temps: { // Catégorie temps (base : la seconde)
    nom: "Temps", // Nom affiché
    unites: { // Les unités de temps
      "s": ["Seconde", 1], // Base
      "min": ["Minute", 60], // 1 minute = 60 s
      "h": ["Heure", 3600], // 1 heure = 3600 s
      "j": ["Jour", 86400], // 1 jour = 86400 s
      "sem": ["Semaine", 604800] // 1 semaine = 604800 s
    } // Fin des unités de temps
  }, // Fin de la catégorie temps
  surface: { // Catégorie surface (base : le mètre carré)
    nom: "Surface", // Nom affiché
    unites: { // Les unités de surface
      "cm²": ["Centimètre carré", 0.0001], // 1 cm² = 0,0001 m²
      "m²": ["Mètre carré", 1], // Base
      "ha": ["Hectare", 10000], // 1 hectare = 10000 m²
      "km²": ["Kilomètre carré", 1000000], // 1 km² = 1 000 000 m²
      "acre": ["Acre", 4046.8564224] // 1 acre = 4046,86 m²
    } // Fin des unités de surface
  }, // Fin de la catégorie surface
  donnees: { // Catégorie données informatiques (base : l'octet)
    nom: "Données", // Nom affiché
    unites: { // Les unités de données
      "o": ["Octet", 1], // Base
      "Ko": ["Kilooctet", 1000], // 1 Ko = 1000 octets
      "Mo": ["Mégaoctet", 1000000], // 1 Mo = 1 000 000 octets
      "Go": ["Gigaoctet", 1000000000], // 1 Go = 1 milliard d'octets
      "To": ["Téraoctet", 1000000000000] // 1 To = 1000 milliards d'octets
    } // Fin des unités de données
  }, // Fin de la catégorie données
  energie: { // Catégorie énergie (base : le joule)
    nom: "Énergie", // Nom affiché
    unites: { // Les unités d'énergie
      "J": ["Joule", 1], // Base
      "kJ": ["Kilojoule", 1000], // 1 kJ = 1000 J
      "cal": ["Calorie", 4.184], // 1 calorie = 4,184 J
      "kcal": ["Kilocalorie", 4184], // 1 kcal = 4184 J
      "kWh": ["Kilowattheure", 3600000] // 1 kWh = 3 600 000 J
    } // Fin des unités d'énergie
  }, // Fin de la catégorie énergie
  pression: { // Catégorie pression (base : le pascal)
    nom: "Pression", // Nom affiché
    unites: { // Les unités de pression
      "Pa": ["Pascal", 1], // Base
      "kPa": ["Kilopascal", 1000], // 1 kPa = 1000 Pa
      "bar": ["Bar", 100000], // 1 bar = 100 000 Pa
      "psi": ["Livre par pouce carré", 6894.757], // 1 psi = 6894,757 Pa
      "atm": ["Atmosphère", 101325] // 1 atmosphère = 101 325 Pa
    } // Fin des unités de pression
  } // Fin de la catégorie pression
}; // Fin de l'objet categories

// ===== 2. RÉCUPÉRER LES ÉLÉMENTS DE LA PAGE =====
const champValeur = document.getElementById("valeur"); // Récupère le champ où l'utilisateur tape le nombre
const listeDepart = document.getElementById("depart"); // Récupère la liste de l'unité de départ
const listeCible = document.getElementById("cible"); // Récupère la liste de l'unité cible
const zoneMessage = document.getElementById("message"); // Récupère la zone des messages
const zoneResultat = document.getElementById("resultat"); // Récupère la zone du résultat
const listeHistorique = document.getElementById("historique"); // Récupère la liste de l'historique

// ===== 3. L'HISTORIQUE (sauvegardé dans le navigateur) =====
let historique = JSON.parse(localStorage.getItem("historique") || "[]"); // Lit l'historique sauvegardé ; s'il n'y en a pas, commence avec une liste vide []

// ===== 4. REMPLIR LES LISTES DÉROULANTES =====
function remplirListes() { // Fonction qui ajoute toutes les unités dans les deux listes
  for (const cle in categories) { // Boucle : pour chaque catégorie (longueur, masse, ...)
    const groupeDepart = document.createElement("optgroup"); // Crée un groupe de titre pour la liste de départ
    groupeDepart.label = categories[cle].nom; // Le titre du groupe est le nom de la catégorie
    const groupeCible = document.createElement("optgroup"); // Crée le même groupe pour la liste cible
    groupeCible.label = categories[cle].nom; // Même titre

    for (const symbole in categories[cle].unites) { // Boucle : pour chaque unité de cette catégorie
      const nomComplet = categories[cle].unites[symbole][0]; // Récupère le nom complet (premier élément du tableau)
      const texte = nomComplet + " (" + symbole + ")"; // Construit le texte affiché, ex : "Mètre (m)"
      groupeDepart.appendChild(new Option(texte, symbole)); // Ajoute l'unité dans le groupe de départ (texte affiché, valeur = symbole)
      groupeCible.appendChild(new Option(texte, symbole)); // Ajoute l'unité dans le groupe cible
    } // Fin de la boucle des unités

    listeDepart.appendChild(groupeDepart); // Ajoute le groupe à la liste de départ
    listeCible.appendChild(groupeCible); // Ajoute le groupe à la liste cible
  } // Fin de la boucle des catégories

  listeDepart.value = "km"; // Unité de départ choisie par défaut : kilomètre
  listeCible.value = "m"; // Unité cible choisie par défaut : mètre
} // Fin de la fonction remplirListes

// ===== 5. TROUVER LA CATÉGORIE D'UNE UNITÉ =====
function trouverCategorie(symbole) { // Reçoit un symbole (ex : "kg") et renvoie sa catégorie (ex : "masse")
  for (const cle in categories) { // Parcourt chaque catégorie
    if (symbole in categories[cle].unites) { // Si le symbole existe dans les unités de cette catégorie
      return cle; // On a trouvé : on renvoie le nom de la catégorie
    } // Fin du if
  } // Fin de la boucle
  return null; // Si rien n'est trouvé, on renvoie "rien"
} // Fin de la fonction trouverCategorie

// ===== 6. LES FONCTIONS DE CONVERSION =====
function convertirTemperature(valeur, de, vers) { // Convertit une température : on passe toujours par le Celsius
  let celsius; // Variable qui contiendra la température en Celsius
  switch (de) { // Selon l'unité de départ...
    case "°C": // Si c'est Celsius
      celsius = valeur; // Rien à changer
      break; // Sort du switch
    case "°F": // Si c'est Fahrenheit
      celsius = (valeur - 32) * 5 / 9; // Formule Fahrenheit vers Celsius
      break; // Sort du switch
    case "K": // Si c'est Kelvin
      celsius = valeur - 273.15; // Formule Kelvin vers Celsius
      break; // Sort du switch
  } // Fin du switch de départ

  switch (vers) { // Selon l'unité cible...
    case "°C": // Si on veut des Celsius
      return celsius; // On renvoie directement
    case "°F": // Si on veut des Fahrenheit
      return celsius * 9 / 5 + 32; // Formule Celsius vers Fahrenheit
    case "K": // Si on veut des Kelvin
      return celsius + 273.15; // Formule Celsius vers Kelvin
  } // Fin du switch cible
} // Fin de la fonction convertirTemperature

function convertir(valeur, de, vers, categorie) { // Fonction principale de conversion
  if (categorie === "temperature") { // Si c'est une température
    return convertirTemperature(valeur, de, vers); // On utilise la fonction spéciale
  } // Fin du if
  const unites = categories[categorie].unites; // Récupère les unités de la catégorie
  const facteurDe = unites[de][1]; // Facteur de l'unité de départ (position 1 du tableau)
  const facteurVers = unites[vers][1]; // Facteur de l'unité cible
  return valeur * facteurDe / facteurVers; // Convertit vers l'unité de base puis vers l'unité cible
} // Fin de la fonction convertir

// ===== 7. VALIDER LA VALEUR SAISIE =====
function lireValeur(texte) { // Transforme le texte tapé en nombre, ou renvoie null si invalide
  const propre = texte.trim().replace(",", "."); // Enlève les espaces et remplace la virgule par un point (2,5 devient 2.5)
  if (propre === "" || isNaN(propre)) { // Si c'est vide ou si ce n'est pas un nombre
    return null; // Valeur invalide
  } // Fin du if
  const nombre = Number(propre); // Transforme le texte en vrai nombre
  if (!isFinite(nombre)) { // Si le nombre est infini
    return null; // Valeur invalide
  } // Fin du if
  return nombre; // Valeur valide : on la renvoie
} // Fin de la fonction lireValeur

// ===== 8. AFFICHAGE =====
function formater(nombre) { // Met un nombre en forme pour l'affichage
  if (nombre !== 0 && Math.abs(nombre) < 0.000001) { // Si le nombre est minuscule (mais pas zéro)
    return nombre.toExponential(4); // On l'écrit en notation scientifique, ex : 1.0000e-9
  } // Fin du if
  return nombre.toLocaleString("fr-FR", { maximumFractionDigits: 6 }); // Sinon format français avec 6 décimales maximum et espaces entre les milliers
} // Fin de la fonction formater

function afficherMessage(texte, type) { // Affiche un message ; type = "ok" ou "erreur"
  zoneMessage.textContent = texte; // Écrit le texte dans la zone de message
  zoneMessage.className = "message " + type; // Applique la classe CSS (couleur verte ou rouge)
} // Fin de la fonction afficherMessage

function afficherHistorique() { // Redessine la liste de l'historique
  listeHistorique.innerHTML = ""; // Vide la liste actuelle
  historique.forEach(function (ligne) { // Pour chaque conversion enregistrée
    const li = document.createElement("li"); // Crée une nouvelle ligne de liste
    li.textContent = ligne; // Met le texte de la conversion dedans
    listeHistorique.appendChild(li); // Ajoute la ligne à la liste
  }); // Fin de la boucle
} // Fin de la fonction afficherHistorique

// ===== 9. LANCER UNE CONVERSION =====
function lancerConversion() { // Fonction appelée quand l'utilisateur clique sur Convertir
  const valeur = lireValeur(champValeur.value); // Lit et valide ce que l'utilisateur a tapé
  const de = listeDepart.value; // Unité de départ choisie
  const vers = listeCible.value; // Unité cible choisie

  if (valeur === null) { // Si la valeur n'est pas valide
    afficherMessage("Erreur : veuillez entrer une valeur numérique valide.", "erreur"); // Message d'erreur
    zoneResultat.textContent = "Aucun résultat."; // Pas de résultat
    return; // On arrête la fonction ici
  } // Fin du if

  const catDe = trouverCategorie(de); // Catégorie de l'unité de départ
  const catVers = trouverCategorie(vers); // Catégorie de l'unité cible

  if (catDe !== catVers) { // Si les deux unités ne sont pas de la même catégorie
    afficherMessage("Erreur : impossible de convertir " + categories[catDe].nom.toLowerCase() + " vers " + categories[catVers].nom.toLowerCase() + ".", "erreur"); // Message clair
    zoneResultat.textContent = "Aucun résultat."; // Pas de résultat
    return; // On arrête la fonction ici
  } // Fin du if

  if (catDe === "temperature") { // Cas spécial : vérification du zéro absolu
    const enKelvin = convertirTemperature(valeur, de, "K"); // Convertit la valeur en Kelvin
    if (enKelvin < 0) { // Un Kelvin négatif est physiquement impossible
      afficherMessage("Erreur : température inférieure au zéro absolu.", "erreur"); // Message d'erreur
      zoneResultat.textContent = "Aucun résultat."; // Pas de résultat
      return; // On arrête la fonction ici
    } // Fin du if interne
  } // Fin du if température

  const resultat = convertir(valeur, de, vers, catDe); // Calcule la conversion
  const texte = formater(valeur) + " " + de + " = " + formater(resultat) + " " + vers; // Construit la phrase, ex : "2 km = 2 000 m"

  zoneResultat.textContent = texte; // Affiche le résultat
  afficherMessage("Conversion réussie.", "ok"); // Affiche le message de succès

  historique.unshift(texte); // Ajoute la conversion au début de l'historique
  historique = historique.slice(0, 10); // Garde seulement les 10 dernières
  localStorage.setItem("historique", JSON.stringify(historique)); // Sauvegarde l'historique dans le navigateur
  afficherHistorique(); // Met à jour l'affichage de l'historique
} // Fin de la fonction lancerConversion

// ===== 10. LES ÉVÉNEMENTS (réagir aux actions de l'utilisateur) =====
document.getElementById("btnConvertir").addEventListener("click", lancerConversion); // Au clic sur Convertir, on lance la conversion

champValeur.addEventListener("keydown", function (evenement) { // Quand l'utilisateur appuie sur une touche dans le champ
  if (evenement.key === "Enter") { // Si la touche est Entrée
    lancerConversion(); // On lance la conversion
  } // Fin du if
}); // Fin de l'événement

document.getElementById("btnInverser").addEventListener("click", function () { // Au clic sur le bouton ⇄
  const temporaire = listeDepart.value; // Garde l'unité de départ de côté
  listeDepart.value = listeCible.value; // L'unité de départ devient l'unité cible
  listeCible.value = temporaire; // L'unité cible devient l'ancienne unité de départ
}); // Fin de l'événement

document.getElementById("btnEffacer").addEventListener("click", function () { // Au clic sur Effacer
  historique = []; // Vide la liste de l'historique
  localStorage.removeItem("historique"); // Supprime la sauvegarde du navigateur
  afficherHistorique(); // Met à jour l'affichage
}); // Fin de l'événement

// ===== 11. DÉMARRAGE =====
remplirListes(); // Remplit les listes d'unités au chargement de la page
afficherHistorique(); // Affiche l'historique sauvegardé (s'il y en a un)