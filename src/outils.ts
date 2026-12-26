import type { LignePanier, Produit, Resume, Tri } from "./types.ts";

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


export function panierVersTexte(panier: LignePanier[]): string {
  const aSauver = panier.map((ligne) => ({
    id: ligne.produit.id,
    quantite: ligne.quantite,
  }));
  return JSON.stringify(aSauver);
}

export function texteVersPanier(texte: string, catalogue: Produit[]): LignePanier[] {
  let inconnu: unknown;
  try {
    inconnu = JSON.parse(texte);
  } catch {
    return [];
  }

  if (!Array.isArray(inconnu)) return [];

  const resultat: LignePanier[] = [];
  const dejaVus = new Set<number>();

  for (const element of inconnu) {
    if (typeof element !== "object" || element === null) continue;
    if (Array.isArray(element)) continue;

    const obj = element as Record<string, unknown>;
    const id = obj.id;
    const quantite = obj.quantite;

    if (typeof id !== "number" || !Number.isInteger(id)) continue;
    if (typeof quantite !== "number" || !Number.isInteger(quantite)) continue;
    if (dejaVus.has(id)) continue;

    const produit = catalogue.find((p) => p.id === id);
    if (!produit) continue;

    // quantite doit etre valide : 1 <= quantite <= stock
    if (quantite < 1 || quantite > produit.stock) continue;

    dejaVus.add(id);
    resultat.push({ produit, quantite });
  }

  return resultat;
}