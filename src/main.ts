import "./style.css";
import { trouver } from "./dom.ts";

const zoneCatalogue = trouver<HTMLDivElement>("#catalogue");
const listePanier = trouver<HTMLUListElement>("#lignes-panier");
const zoneTotal = trouver<HTMLElement>("#total");
const compteur = trouver<HTMLSpanElement>("#compteur");
const champRecherche = trouver<HTMLInputElement>("#recherche");
const filtreCategorie = trouver<HTMLSelectElement>("#filtre-categorie");

console.log("La boutique démarre");
console.log(zoneCatalogue, listePanier, zoneTotal, compteur, champRecherche, filtreCategorie);