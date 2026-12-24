 import type { LignePanier, Produit } from "./types";
export function quantiteDans(panier: LignePanier[], produitId: number): number {
  const ligne = panier.find((l) => l.produit.id === produitId);
  return ligne ? ligne.quantite : 0;
}
export function ajouterAuPanier(panier: LignePanier[], produit: Produit): LignePanier[] { 
  if (quantiteDans(panier, produit.id) >= produit.stock) {
    return panier;
  }
  const ligne = panier.find((l) => l.produit.id === produit.id);
  if (ligne) {
    return panier.map((l) =>
      l.produit.id === produit.id ? { ...l, quantite: l.quantite + 1 } : l
    );
  }
  return [...panier, { produit, quantite: 1 }];
}

export function retirerDuPanier(panier: LignePanier[], produitId: number): LignePanier[] {
  return panier.filter((l) => l.produit.id !== produitId);
}

export function totalPanier(panier: LignePanier[]): number {
  return panier.reduce((total, ligne) => total + ligne.produit.prix * ligne.quantite, 0);
}

export function nombreArticles(panier: LignePanier[]): number {
  return panier.reduce((total, ligne) => total + ligne.quantite, 0);
}
export function changerQuantite(panier: LignePanier[], produitId: number, ecart: number): LignePanier[] {
  return panier
    .map((l) =>
      l.produit.id === produitId
        ? { ...l, quantite: Math.min(l.quantite + ecart, l.produit.stock) }
        : l
    )
    .filter((l) => l.quantite > 0);
}