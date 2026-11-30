// pur-system/src/app/commons/constants/navigation.constants.spec.ts

import { TUserRole } from '../models/domain/benutzer';
import { getNavigationLinks } from '../utils/navigation/rollen-navigation';
import { NAVIGATION_NACH_ROLLE } from './navigation.constants';

const USER_ROLES: readonly TUserRole[] = ['filiale', 'office', 'mitarbeiter', 'master'];

function getNavigationIds(userRole: TUserRole): string[] {
  return NAVIGATION_NACH_ROLLE[userRole].eintraege.map((eintrag) => eintrag.id);
}

describe('NAVIGATION_NACH_ROLLE', () => {
  it('should provide a navigation configuration for every user role', () => {
    expect(Object.keys(NAVIGATION_NACH_ROLLE).sort()).toEqual([...USER_ROLES].sort());
  });

  it('should use nested navigation for management roles and flat navigation for employees', () => {
    expect(NAVIGATION_NACH_ROLLE.master.darstellung).toBe('nested');
    expect(NAVIGATION_NACH_ROLLE.office.darstellung).toBe('nested');
    expect(NAVIGATION_NACH_ROLLE.filiale.darstellung).toBe('nested');
    expect(NAVIGATION_NACH_ROLLE.mitarbeiter.darstellung).toBe('flat');
  });

  it('should provide employees as a nested list route for the allowed management roles', () => {
    for (const userRole of ['master', 'office', 'filiale'] as const) {
      const mitarbeiter = NAVIGATION_NACH_ROLLE[userRole].eintraege.find(
        (eintrag) => eintrag.id === 'mitarbeiter',
      );

      expect(mitarbeiter?.typ).toBe('gruppe');
      if (mitarbeiter?.typ !== 'gruppe') continue;
      expect(mitarbeiter.kinder.map((eintrag) => eintrag.id)).toEqual(['mitarbeiterliste']);
      expect(getNavigationLinks(mitarbeiter.kinder).map((eintrag) => eintrag.route)).toEqual([
        '/mitarbeiter/liste',
      ]);
    }

    expect(getNavigationIds('mitarbeiter')).not.toContain('mitarbeiter');
  });

  it('should split the shift plan navigation according to the role', () => {
    for (const userRole of ['master', 'office'] as const) {
      const schichtplan = NAVIGATION_NACH_ROLLE[userRole].eintraege.find(
        (eintrag) => eintrag.id === 'schichtplan',
      );

      expect(schichtplan?.typ).toBe('gruppe');
      if (schichtplan?.typ !== 'gruppe') continue;
      expect(schichtplan.kinder.map((eintrag) => eintrag.id)).toEqual([
        'dienstplanansicht',
        'dienstplanplanung',
      ]);
    }

    const filialSchichtplan = NAVIGATION_NACH_ROLLE.filiale.eintraege.find(
      (eintrag) => eintrag.id === 'schichtplan',
    );
    expect(filialSchichtplan?.typ).toBe('gruppe');
    if (filialSchichtplan?.typ === 'gruppe') {
      expect(filialSchichtplan.kinder.map((eintrag) => eintrag.id)).toEqual(['dienstplanansicht']);
    }

    expect(getNavigationLinks(NAVIGATION_NACH_ROLLE.mitarbeiter.eintraege)).toContainEqual(
      expect.objectContaining({
        id: 'dienstplanansicht',
        route: '/schichtplan/ansicht',
      }),
    );
  });

  it('should provide system only for master', () => {
    expect(getNavigationIds('master')).toContain('system');
    expect(getNavigationIds('office')).not.toContain('system');
    expect(getNavigationIds('filiale')).not.toContain('system');
    expect(getNavigationIds('mitarbeiter')).not.toContain('system');
  });

  it('should provide settings with opening hours for management roles', () => {
    for (const userRole of ['master', 'office', 'filiale'] as const) {
      const einstellungen = NAVIGATION_NACH_ROLLE[userRole].eintraege.find(
        (eintrag) => eintrag.id === 'einstellungen',
      );
      expect(einstellungen?.typ).toBe('gruppe');
      if (einstellungen?.typ !== 'gruppe') continue;
      expect(einstellungen.kinder).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: 'oeffnungszeiten',
            route: '/einstellungen/oeffnungszeiten',
            bereich: 'einstellungen',
          }),
        ]),
      );
      const links = getNavigationLinks(einstellungen.kinder);
      expect(links.some((link) => link.route === '/schichtplan/einstellungen')).toBe(
        userRole !== 'filiale',
      );
    }
    expect(getNavigationIds('mitarbeiter')).not.toContain('einstellungen');
  });

  it('should provide administration as a group with separate child routes', () => {
    const system = NAVIGATION_NACH_ROLLE.master.eintraege.find(
      (eintrag) => eintrag.id === 'system',
    );

    expect(system?.typ).toBe('gruppe');
    if (system?.typ !== 'gruppe') return;

    const kinder = getNavigationLinks(system.kinder).map((eintrag) => ({
      id: eintrag.id,
      route: eintrag.route,
    }));
    expect(kinder).toEqual([
      { id: 'benutzeranlage', route: '/system/benutzer/anlegen' },
      { id: 'benutzerverwaltung', route: '/system/benutzer/verwalten' },
      { id: 'strukturanlage', route: '/system/struktur/anlegen' },
      { id: 'strukturverwaltung', route: '/system/struktur/bearbeiten' },
      { id: 'datenmigration', route: '/system/datenmigration' },
    ]);
  });

  it('should provide complete link data for every configured entry', () => {
    for (const userRole of USER_ROLES) {
      const links = getNavigationLinks(NAVIGATION_NACH_ROLLE[userRole].eintraege);
      for (const eintrag of links) {
        expect(eintrag.id).not.toBe('');
        expect(eintrag.label).not.toBe('');
        expect(eintrag.icon).not.toBe('');
        expect(eintrag.route).toMatch(/^\//);
        expect(eintrag.bereich).not.toBe('');
      }
    }
  });
});
