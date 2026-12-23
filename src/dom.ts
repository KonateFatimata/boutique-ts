export function trouver<T extends HTMLElement>(selecteur: string): T {
  const element = document.querySelector("#" + selecteur);
  if (!element) {
    throw new Error("Élément " + selecteur + " introuvable : vérifiez index.html");
  }
  return element as T;
}