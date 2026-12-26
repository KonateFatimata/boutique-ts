import type { LignePanier, Produit, Resume, Tri } from "./types";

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

export function normaliserCodePromo(code: string): string {
  return code.trim().toUpperCase();
}

export function calculerResume(lignes: LignePanier[], codePromo: string): Resume {
  const sousTotal = lignes.reduce((total, ligne) => total + ligne.produit.prix * ligne.quantite, 0);
  const code = normaliserCodePromo(codePromo);
  const remise = code === "TERANGA10" ? Math.round(sousTotal * 0.1) : 0;
  const apresRemise = sousTotal - remise;
  let livraison = 0;
  if (sousTotal === 0) {
    livraison = 0;
  } else if (apresRemise >= 30000) {
    livraison = 0;
  } else {
    livraison = 2000;
  }
  const total = apresRemise + livraison;
  return { sousTotal, remise, livraison, total };
}