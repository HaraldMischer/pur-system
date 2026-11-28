// pur-system/src/app/commons/utils/benutzer/fachmodule.spec.ts

import { getErlaubteAppBereiche } from './fachmodule';

describe('getErlaubteAppBereiche', () => {
  it.each(['office', 'filiale'] as const)('gibt für %s die Bereiche der Personalplanung frei', (rolle) => {
    expect(getErlaubteAppBereiche(rolle, ['personalplanung'])).toEqual([
      'dashboard', 'schichtplan', 'mitarbeiter', 'einstellungen',
    ]);
  });

  it('beschränkt Mitarbeiter auf die Dienstplanansicht', () => {
    expect(getErlaubteAppBereiche('mitarbeiter', ['personalplanung'])).toEqual(['dashboard', 'schichtplan']);
  });

  it('gibt ohne Fachmodulfeld nur das Dashboard frei', () => {
    expect(getErlaubteAppBereiche('office', undefined)).toEqual(['dashboard']);
  });

  it('gibt Master unabhängig vom Fachmodulfeld alle Bereiche frei', () => {
    expect(getErlaubteAppBereiche('master', undefined)).toEqual([
      'dashboard', 'schichtplan', 'mitarbeiter', 'einstellungen', 'system',
    ]);
  });
});
