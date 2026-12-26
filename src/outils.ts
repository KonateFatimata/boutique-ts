import type { Produit, Tri } from "./types";

const formateur = new Intl.NumberFormat("fr-SN", { style: "currency", currency: "XOF" });

export function formatPrix(montant: number): string {
  return formateur.format(montant);
}

export function estTri(valeur: string): valeur is Tri {
  return valeur === "catalogue" || valeur === "prix-croissant" || valeur === "prix-decroissant" || valeur === "nom";
}

export function trierProduits(produits: Produit[], tri: Tri): Produit[] {
  const copie = [...produits];
  if (tri === "prix-croissant") {
    copie.sort((a, b) => a.prix - b.prix);
  } else if (tri === "prix-decroissant") {
    copie.sort((a, b) => b.prix - a.prix);
  } else if (tri === "nom") {
    copie.sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
  }
  return copie;
}