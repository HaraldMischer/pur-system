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
    { value: 'geraetedaten', label: 'Gerätedaten' },
    { value: 'sozialkonzept', label: 'Sozialkonzept' },
    { value: 'oasis', label: 'OASIS-Spielersperre' },
  ];
}

export const FACHMODULE = getFachmodule();

/**
 * Leitet die erreichbaren App-Bereiche aus Rolle und Fachmodulen ab.
 */
export function getErlaubteAppBereiche(
  rolle: TUserRole,
  fachmodule: readonly TFachmodul[] | undefined,
): TAppBereich[] {
  const bereiche: TAppBereich[] = ['dashboard'];
  if (fachmodule?.includes('personalplanung')) {
    bereiche.push('schichtplan');
    if (rolle === 'master' || rolle === 'office' || rolle === 'filiale') {
      bereiche.push('mitarbeiter', 'einstellungen');
    }
  }
  if (rolle === 'master') bereiche.push('system');
  return bereiche;
}
