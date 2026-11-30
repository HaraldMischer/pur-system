// pur-system/src/app/commons/constants/navigation.constants.ts

import { INavigationGruppe, INavigationLink, IRollenNavigation } from '../models/app/navigation';
import { TUserRole } from '../models/domain/benutzer';

const DASHBOARD_NAVIGATION: INavigationLink = {
  typ: 'link',
  id: 'dashboard',
  label: 'Dashboard',
  icon: 'dashboard',
  route: '/dashboard',
  bereich: 'dashboard',
};

const DIENSTPLAN_ANSICHT_NAVIGATION: INavigationLink = {
  typ: 'link',
  id: 'dienstplanansicht',
  label: 'Dienstplan',
  icon: 'visibility',
  route: '/schichtplan/ansicht',
  bereich: 'schichtplan',
};

const SCHICHTPLAN_NAVIGATION: INavigationGruppe = {
  typ: 'gruppe',
  id: 'schichtplan',
  label: 'Personal',
  icon: 'groups',
  kinder: [
    DIENSTPLAN_ANSICHT_NAVIGATION,
    {
      typ: 'link',
      id: 'dienstplanplanung',
      label: 'Dienstplanung',
      icon: 'edit_calendar',
      route: '/schichtplan/planung',
      bereich: 'schichtplan',
    },
  ],
};

const SCHICHTPLAN_ANSICHT_NAVIGATION: INavigationGruppe = {
  typ: 'gruppe',
  id: 'schichtplan',
  label: 'Personal',
  icon: 'groups',
  kinder: [DIENSTPLAN_ANSICHT_NAVIGATION],
};

const MITARBEITER_NAVIGATION: INavigationGruppe = {
  typ: 'gruppe',
  id: 'mitarbeiter',
  label: 'Stammdaten',
  icon: 'source',
  kinder: [
    {
      typ: 'link',
      id: 'mitarbeiterliste',
      label: 'Mitarbeiter',
      icon: 'manage_accounts',
      route: '/mitarbeiter/liste',
      bereich: 'mitarbeiter',
    },
  ],
};

const EINSTELLUNGEN_NAVIGATION: INavigationGruppe = {
  typ: 'gruppe',
  id: 'einstellungen',
  label: 'Einstellungen',
  icon: 'settings',
  kinder: [
    {
      typ: 'link',
      id: 'oeffnungszeiten',
      label: 'Öffnungszeiten',
      icon: 'schedule',
      route: '/einstellungen/oeffnungszeiten',
      bereich: 'einstellungen',
    },
  ],
};

const EINSTELLUNGEN_PLANUNG_NAVIGATION: INavigationGruppe = {
  ...EINSTELLUNGEN_NAVIGATION,
  kinder: [
    ...EINSTELLUNGEN_NAVIGATION.kinder,
    {
      typ: 'link',
      id: 'schichtmodelle',
      label: 'Schichtmodelle',
      icon: 'tune',
      route: '/schichtplan/einstellungen',
      bereich: 'schichtplan',
    },
  ],
};

const SYSTEM_NAVIGATION: INavigationGruppe = {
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
    {
      typ: 'link',
      id: 'strukturanlage',
      label: 'Struktur anlegen',
      icon: 'account_tree',
      route: '/system/struktur/anlegen',
      bereich: 'system',
    },
    {
      typ: 'link',
      id: 'strukturverwaltung',
      label: 'Struktur verwalten',
      icon: 'edit_note',
      route: '/system/struktur/bearbeiten',
      bereich: 'system',
    },
    {
      typ: 'link',
      id: 'datenmigration',
      label: 'Datenmigration',
      icon: 'sync_alt',
      route: '/system/datenmigration',
      bereich: 'system',
    },
  ],
};

export const NAVIGATION_NACH_ROLLE = {
  master: {
    darstellung: 'nested',
    eintraege: [
      DASHBOARD_NAVIGATION,
      SCHICHTPLAN_NAVIGATION,
      MITARBEITER_NAVIGATION,
      EINSTELLUNGEN_PLANUNG_NAVIGATION,
      SYSTEM_NAVIGATION,
    ],
  },
  office: {
    darstellung: 'nested',
    eintraege: [
      DASHBOARD_NAVIGATION,
      SCHICHTPLAN_NAVIGATION,
      MITARBEITER_NAVIGATION,
      EINSTELLUNGEN_PLANUNG_NAVIGATION,
    ],
  },
  filiale: {
    darstellung: 'nested',
    eintraege: [
      DASHBOARD_NAVIGATION,
      SCHICHTPLAN_ANSICHT_NAVIGATION,
      MITARBEITER_NAVIGATION,
      EINSTELLUNGEN_NAVIGATION,
    ],
  },
  mitarbeiter: {
    darstellung: 'flat',
    eintraege: [DASHBOARD_NAVIGATION, DIENSTPLAN_ANSICHT_NAVIGATION],
  },
} as const satisfies Readonly<Record<TUserRole, IRollenNavigation>>;
