import path from "node:path";
import { fileURLToPath } from "node:url";

export const OUTILS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const RACINE = path.resolve(OUTILS, "../..");
export const SITE = "https://www.kolya.fr";
