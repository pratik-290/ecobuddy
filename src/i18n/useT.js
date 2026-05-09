import { T } from "./translations";

export function useT(lang) {
  return T[lang] || T.en;
}