import { catalogue, filtrerProduits } from "./catalogue";
import { calculerResume, formatPrix, estTri, normaliserCodePromo, trierProduits, panierVersTexte, texteVersPanier } from "./outils.ts";
import type { Tri } from "./types.ts";
import type { Produit, LignePanier } from "./types";
import { trouver } from "./dom";
import { ajouterAuPanier, retirerDuPanier, nombreArticles, quantiteDans, changerQuantite } from "./panier";

const zoneCatalogue = trouver<HTMLDivElement>("catalogue");
const listePanier = trouver<HTMLUListElement>("lignes-panier");
const zoneTotal = trouver<HTMLParagraphElement>("total");
const champRecherche = trouver<HTMLInputElement>("recherche");
const filtreCategorie = trouver<HTMLSelectElement>("filtre-categorie");
const selectTri = trouver<HTMLSelectElement>("tri");
let tri: Tri = "catalogue";
const compteur = trouver<HTMLSpanElement>("compteur");
const messagePanierVide = trouver<HTMLParagraphElement>("panier-vide");
const boutonVider = trouver<HTMLButtonElement>("vider-panier"); 
const zoneSousTotal = trouver<HTMLParagraphElement>("sous-total");
const zoneRemise = trouver<HTMLParagraphElement>("remise");
const zoneLivraison = trouver<HTMLParagraphElement>("livraison");
const champCodePromo = trouver<HTMLInputElement>("code-promo");
const boutonPromo = trouver<HTMLButtonElement>("appliquer-promo");
const messagePromo = trouver<HTMLParagraphElement>("message-promo");
let codePromoApplique = "";

let panier: LignePanier[] = [];
const panierSauve = localStorage.getItem("boutique-panier");
if (panierSauve !== null) {
  panier = texteVersPanier(panierSauve, catalogue);
}

function sauvegarderPanier(): void {
  if (panier.length === 0) {
    localStorage.removeItem("boutique-panier");
  } else {
    localStorage.setItem("boutique-panier", panierVersTexte(panier));
  }
}
function creerCarte(produit: Produit): HTMLElement {
  const article = document.createElement("article");
  article.className = "carte";

  const titre = document.createElement("h3");
  titre.textContent = produit.nom;

  const prix = document.createElement("p");
  prix.className = "prix";
  prix.textContent = formatPrix(produit.prix);

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = "Ajouter au panier";
  if (produit.stock === 0) {
    bouton.textContent = "Épuisé";
    bouton.disabled = true;
  }
  if (produit.stock > 0 && quantiteDans(panier, produit.id) >= produit.stock) {
    bouton.textContent = "Stock atteint";
    bouton.disabled = true;
  }

  bouton.addEventListener("click", () => {
    panier = ajouterAuPanier(panier, produit);
    afficherPanier();
    appliquerFiltres();
  });

  article.append(titre, prix, bouton);
  return article;
}

function creerLignePanier(ligne: LignePanier): HTMLLIElement {
  const li = document.createElement("li");
  li.textContent = `${ligne.produit.nom} : ${ligne.produit.prix * ligne.quantite} $`;

  const boutonMoins = document.createElement("button");
  boutonMoins.textContent = "-";
  boutonMoins.addEventListener("click", () => {
    panier = changerQuantite(panier, ligne.produit.id, -1);
    afficherPanier();
    appliquerFiltres();
  });

  const spanQuantite = document.createElement("span");
  spanQuantite.textContent = ` ${ligne.quantite} `;

  const boutonPlus = document.createElement("button");
  boutonPlus.textContent = "+";
  boutonPlus.disabled = ligne.quantite >= ligne.produit.stock;
  boutonPlus.addEventListener("click", () => {
    panier = changerQuantite(panier, ligne.produit.id, 1);
    afficherPanier();
    appliquerFiltres();
  });

  const boutonRetirer = document.createElement("button");
  boutonRetirer.textContent = "Retirer";
  boutonRetirer.addEventListener("click", () => {
    panier = retirerDuPanier(panier, ligne.produit.id);
    afficherPanier();
    appliquerFiltres();
  });

  li.append(boutonMoins, spanQuantite, boutonPlus, boutonRetirer);
  return li;
}


function afficherPanier(): void {
  sauvegarderPanier();
  listePanier.innerHTML = "";
  panier.forEach((ligne) => {
    listePanier.appendChild(creerLignePanier(ligne));
  });

  const resume = calculerResume(panier, codePromoApplique);
zoneSousTotal.textContent = formatPrix(resume.sousTotal);
zoneRemise.textContent = formatPrix(resume.remise);
zoneLivraison.textContent = formatPrix(resume.livraison);
zoneTotal.textContent = formatPrix(resume.total);
  compteur.textContent = String(nombreArticles(panier));
messagePanierVide.hidden = panier.length !== 0;
  boutonVider.disabled = panier.length === 0;}

function afficherCatalogue(produitsAffiches: Produit[]): void {
  zoneCatalogue.innerHTML = "";
  if (produitsAffiches.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Aucun produit ne correspond à votre recherche.";
    zoneCatalogue.appendChild(message);
    return;
  }
  produitsAffiches.forEach((produit) => {
    zoneCatalogue.appendChild(creerCarte(produit)); 
  });                            
}        
function appliquerFiltres(): void {
  const produitsFiltres = filtrerProduits(
    catalogue,                            
    champRecherche.value,
    filtreCategorie.value
  );
  const produitsTries = trierProduits(produitsFiltres, tri);
afficherCatalogue(produitsTries);
}

champRecherche.addEventListener("input", appliquerFiltres);
selectTri.addEventListener("change", () => {
  if (estTri(selectTri.value)) {
    tri = selectTri.value;
    appliquerFiltres();
  }
});
filtreCategorie.addEventListener("change", appliquerFiltres);
boutonVider.addEventListener("click", () => {
  if (confirm("Voulez-vous vraiment vider le panier ?")) {
    panier = [];
    afficherPanier();
    appliquerFiltres();
  }
});
boutonPromo.addEventListener("click", () => {
  const code = normaliserCodePromo(champCodePromo.value);
  if (code === "TERANGA10") {
    codePromoApplique = code;
    messagePromo.textContent = "Code appliqué : -10%";
  } else {
    codePromoApplique = "";
    messagePromo.textContent = "Code invalide";
  }
  afficherPanier();
});

afficherCatalogue(catalogue);
afficherPanier();