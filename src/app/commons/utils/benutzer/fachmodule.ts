// pur-system/src/app/commons/utils/benutzer/fachmodule.ts

import { TFachmodul, TUserRole } from '../../models/domain/benutzer';
import { TAppBereich } from '../../models/app/app-bereich';

/**
 * Liefert die verfügbaren Fachmodule mit ihren Beschriftungen.
 */
export function getFachmodule(): ReadonlyArray<{ value: TFachmodul; label: string }> {
  return [
    { value: 'personalplanung', label: 'Personalplanung' },
    { value: 'zeiterfassung', label: 'Zeiterfassung' },
    { value: 'filialkasse', label: 'Filialkasse' },
    { value: 'technikerkasse', label: 'Technikerkasse' },
    { value: 'sozialkonzept', label: 'Sozialkonzept' },
    { value: 'oasis', label: 'OASIS-Spielersperre' },
  ];
}

export const FACHMODULE = getFachmodule();

/**
 * Prüft, ob ein Fachmodul für die Rolle aktuell auswählbar ist.
 */
export function istFachmodulWaehlbar(rolle: TUserRole, fachmodul: TFachmodul): boolean {
  return rolle !== 'master' && getFachmodule().some((modul) => modul.value === fachmodul);
}

/**
 * Leitet die erreichbaren App-Bereiche aus Rolle und Fachmodulen ab.
 */
export function getErlaubteAppBereiche(
  rolle: TUserRole,
  fachmodule: readonly TFachmodul[] | undefined,
): TAppBereich[] {
  if (rolle === 'master') {
    return ['dashboard', 'schichtplan', 'mitarbeiter', 'einstellungen', 'system'];
  }
  if ((rolle === 'office' || rolle === 'filiale') && fachmodule?.includes('personalplanung')) {
    return ['dashboard', 'schichtplan', 'mitarbeiter', 'einstellungen'];
  }
  if (rolle === 'mitarbeiter' && fachmodule?.includes('personalplanung')) {
    return ['dashboard', 'schichtplan'];
  }
  return ['dashboard'];
}
