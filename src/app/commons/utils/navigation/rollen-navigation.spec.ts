// pur-system/src/app/commons/utils/navigation/rollen-navigation.spec.ts

import { TNavigationEintrag } from '../../models/app/navigation';
import { IBenutzerProfilDokument, TUserRole } from '../../models/domain/benutzer';
import { getNavigationLinks, getSichtbareRollenNavigation } from './rollen-navigation';

function createProfil(
  userRole: TUserRole,
  erlaubteFachmodule: IBenutzerProfilDokument['erlaubteFachmodule'],
  aktiv = true,
): IBenutzerProfilDokument {
  return {
    email: 'test@example.com',
    anzeigename: 'Test',
    aktiv,
    userRole,
    erlaubteFachmodule,
    zugriffe: { 'u-1': { 'f-1': ['b-1'] } },
  };
}

describe('rollen-navigation', () => {
  it('zeigt Mitarbeitern mit Personalplanung ausschließlich die Dienstplanansicht', () => {
    const links = getNavigationLinks(getSichtbareRollenNavigation(createProfil('mitarbeiter', ['personalplanung'])).eintraege);
    expect(links.map((link) => link.id)).toEqual(['dashboard', 'dienstplanansicht']);
  });

  it('should combine the role navigation with the allowed areas', () => {
    const navigation = getSichtbareRollenNavigation(
      createProfil('office', ['personalplanung']),
    );

    expect(navigation.darstellung).toBe('nested');
    expect(navigation.eintraege.map((eintrag) => eintrag.id)).toEqual(['dashboard', 'schichtplan', 'mitarbeiter', 'einstellungen']);
  });

  it('should preserve the configured nested renderer for master', () => {
    const navigation = getSichtbareRollenNavigation(
      createProfil('master', []),
    );

    expect(navigation.darstellung).toBe('nested');
    expect(navigation.eintraege.map((eintrag) => eintrag.id)).toEqual([
      'dashboard',
      'schichtplan',
      'mitarbeiter',
      'einstellungen',
      'system',
    ]);
  });

  it.each(['office', 'filiale'] as const)(
    'should show the nested employee list only with a valid data scope for %s',
    (userRole) => {
      const profil = createProfil(userRole, ['personalplanung']);

      expect(getSichtbareRollenNavigation(profil)).toMatchObject({
        darstellung: 'nested',
        eintraege: [
          { id: 'dashboard' },
          expect.objectContaining({ id: 'schichtplan' }),
          { id: 'mitarbeiter', kinder: [{ id: 'mitarbeiterliste' }] },
          expect.objectContaining({ id: 'einstellungen' }),
        ],
      });

      expect(
        getSichtbareRollenNavigation({ ...profil, zugriffe: { 'u-1': { 'f-1': [] } } }).eintraege,
      ).not.toEqual(expect.arrayContaining([expect.objectContaining({ id: 'mitarbeiter' })]));
    },
  );

  it('should show the assigned employee area for master without a data scope', () => {
    const navigation = getSichtbareRollenNavigation({
      ...createProfil('master', []),
      zugriffe: {},
    });

    expect(navigation.eintraege.map((eintrag) => eintrag.id)).toEqual([
      'dashboard',
      'schichtplan',
      'mitarbeiter',
      'einstellungen',
      'system',
    ]);
  });

  it('should provide no entries for an inactive profile', () => {
    const navigation = getSichtbareRollenNavigation(
      createProfil('master', [], false),
    );

    expect(navigation.eintraege).toEqual([]);
  });

  it('should flatten nested navigation links in their configured order', () => {
    const eintraege: readonly TNavigationEintrag[] = [
      {
        typ: 'link',
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'dashboard',
        route: '/dashboard',
        bereich: 'dashboard',
      },
      {
        typ: 'gruppe',
        id: 'system',
        label: 'System',
        icon: 'admin_panel_settings',
        kinder: [
          {
            typ: 'link',
            id: 'benutzeranlage',
            label: 'Benutzer anlegen',
            icon: 'person_add',
            route: '/system/benutzer/anlegen',
            bereich: 'system',
          },
          {
            typ: 'link',
            id: 'benutzerverwaltung',
            label: 'Benutzer verwalten',
            icon: 'manage_accounts',
            route: '/system/benutzer/verwalten',
            bereich: 'system',
          },
        ],
      },
    ];

    expect(getNavigationLinks(eintraege).map((eintrag) => eintrag.id)).toEqual([
      'dashboard',
      'benutzeranlage',
      'benutzerverwaltung',
    ]);
  });
});
