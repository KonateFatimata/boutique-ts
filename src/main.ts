import { catalogue } from "./catalogue";
import { formatPrix } from "./outils";
import type { Produit } from "./types";
import { trouver } from "./dom";

const zoneCatalogue = trouver<HTMLDivElement>("catalogue");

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

  article.append(titre, prix, bouton);
  return article;
}

function afficherCatalogue(): void {
  zoneCatalogue.replaceChildren(...catalogue.map(creerCarte));
}

afficherCatalogue();