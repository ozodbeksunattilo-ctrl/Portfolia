import { createContext, useContext } from "react";
import uz from "../i18n/uz";
import en from "../i18n/en";
import ru from "../i18n/ru";

export const LanguageContext = createContext();

export const texts = { UZ: uz, EN: en, RU: ru };
export const LANGS = ["UZ", "EN", "RU"];

export function useLanguage() {
  return useContext(LanguageContext);
}
