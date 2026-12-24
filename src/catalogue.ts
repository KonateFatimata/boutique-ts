import type { Produit } from "./types.ts";

export const catalogue: Produit[] = [
  { id: 1, nom: "Boubou brodé", prix: 25000, categorie: "vetements", stock: 5 },
  { id: 2, nom: "Chemise en wax", prix: 15000, categorie: "vetements", stock: 8 },
  { id: 3, nom: "Sandales en cuir", prix: 12000, categorie: "chaussures", stock: 10 },
  { id: 4, nom: "Babouches", prix: 8000, categorie: "chaussures", stock: 0 },
  { id: 5, nom: "Sac en wax", prix: 9500, categorie: "accessoires", stock: 7 },
  { id: 6, nom: "Panier tressé", prix: 6000, categorie: "accessoires", stock: 4 },
];
export function filtrerProduits(
  produits: Produit[],
  recherche: string,
  categorie: string
): Produit[] {
  const texte = recherche
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

  return produits.filter((produit) => {
    const nom = produit.nom
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "");
    const rechercheOk = nom.includes(texte);
    const categorieOk = categorie === "toutes" || produit.categorie === categorie;
    return rechercheOk && categorieOk;
  });
}