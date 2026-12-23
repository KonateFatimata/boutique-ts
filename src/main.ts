import { catalogue } from "./catalogue";
import { formatPrix } from "./outils";
import type { Produit, LignePanier } from "./types";
import { trouver } from "./dom";
import { ajouterAuPanier, retirerDuPanier, totalPanier, nombreArticles } from "./panier";

const zoneCatalogue = trouver<HTMLDivElement>("catalogue");
const listePanier = trouver<HTMLUListElement>("lignes-panier");
const zoneTotal = trouver<HTMLParagraphElement>("total");
const compteur = trouver<HTMLSpanElement>("compteur");

let panier: LignePanier[] = [];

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

  bouton.addEventListener("click", () => {
    panier = ajouterAuPanier(panier, produit);
    afficherPanier();
  });

  article.append(titre, prix, bouton);
  return article;
}

function creerLignePanier(ligne: LignePanier): HTMLLIElement {
  const li = document.createElement("li");
  li.textContent = `${ligne.quantite} x ${ligne.produit.nom} : ${ligne.produit.prix * ligne.quantite} F CFA`;

  const boutonRetirer = document.createElement("button");
  boutonRetirer.textContent = "Retirer";
  boutonRetirer.addEventListener("click", () => {
    panier = retirerDuPanier(panier, ligne.produit.id);
    afficherPanier();
  });

  li.appendChild(boutonRetirer);
  return li;
}

function afficherPanier(): void {
  listePanier.innerHTML = "";
  panier.forEach((ligne) => {
    listePanier.appendChild(creerLignePanier(ligne));
  });

  zoneTotal.textContent = `${totalPanier(panier)} F CFA`;
  compteur.textContent = String(nombreArticles(panier));
}

function afficherCatalogue(): void {
  catalogue.forEach((produit) => {
    zoneCatalogue.appendChild(creerCarte(produit));
  });
}

afficherCatalogue();
afficherPanier();