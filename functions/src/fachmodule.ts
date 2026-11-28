// pur-system/functions/src/fachmodule.ts

import { HttpsError } from 'firebase-functions/v2/https';

export const FACHMODULE = [
  'personalplanung', 'zeiterfassung', 'filialkasse', 'technikerkasse', 'sozialkonzept', 'oasis',
] as const;
export type TFachmodul = (typeof FACHMODULE)[number];

/**
 * Validiert und normalisiert Fachmodule für die Benutzerrolle.
 */
export function parseFachmodule(value: unknown, rolle: string): TFachmodul[] {
  if (
    !Array.isArray(value) ||
    value.some((modul) => typeof modul !== 'string' || !FACHMODULE.includes(modul as TFachmodul))
  ) {
    throw new HttpsError('invalid-argument', 'Die erlaubten Fachmodule sind ungültig.');
  }
  if (rolle === 'master') return [...FACHMODULE];
  return FACHMODULE.filter((modul) => value.includes(modul));
}
