// pur-system/src/app/services/domain/benutzer.service.spec.ts

import { TestBed } from '@angular/core/testing';

import { IBenutzerProfilDokument } from '../../commons/models/domain/benutzer';
import { BenutzerService } from './benutzer.service';
import { FirestoreDbService } from '../firebase/firestore-db.service';

describe('BenutzerService', () => {
  const firestoreDbServiceMock = {
    createServerTimestamp: vi.fn(),
    loadCollection: vi.fn(),
    loadDocument: vi.fn(),
    observeDocument: vi.fn(),
    replaceDocumentFields: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    firestoreDbServiceMock.loadCollection.mockResolvedValue([]);
    firestoreDbServiceMock.loadDocument.mockResolvedValue(null);
    firestoreDbServiceMock.observeDocument.mockReturnValue(vi.fn());
    firestoreDbServiceMock.createServerTimestamp.mockReturnValue('server-timestamp');
    firestoreDbServiceMock.replaceDocumentFields.mockResolvedValue(undefined);

    TestBed.configureTestingModule({
      providers: [
        BenutzerService,
        { provide: FirestoreDbService, useValue: firestoreDbServiceMock },
      ],
    });
  });

  it('should load an existing user profile', async () => {
    const profil: IBenutzerProfilDokument = {
      anmeldename: 'test-office',
      anzeigename: 'Test',
      email: 'test@example.com',
      aktiv: true,
      userRole: 'office',
      erlaubteFachmodule: [],
      zugriffe: { 'u-1': { 'f-1': ['b-1'] } },
    };
    firestoreDbServiceMock.loadDocument.mockResolvedValue({
      id: 'benutzer-123',
      daten: profil,
    });
    const service = TestBed.inject(BenutzerService);

    const result = await service.getBenutzerProfil('benutzer-123');

    expect(firestoreDbServiceMock.loadDocument).toHaveBeenCalledWith(
      'benutzerprofil/benutzer-123',
      'networkOnly',
    );
    expect(result).toEqual(profil);
  });

  it('unterscheidet ein fehlendes Fachmodulfeld von einer gespeicherten leeren Auswahl', async () => {
    const daten = { email: 'test@example.com', anzeigename: 'Test', aktiv: true, userRole: 'office', zugriffe: {} };
    const service = TestBed.inject(BenutzerService);
    firestoreDbServiceMock.loadDocument.mockResolvedValue({ id: 'alt', daten });
    expect(await service.getBenutzerProfil('alt')).not.toHaveProperty('erlaubteFachmodule');
    firestoreDbServiceMock.loadDocument.mockResolvedValue({ id: 'neu', daten: { ...daten, erlaubteFachmodule: [] } });
    expect(await service.getBenutzerProfil('neu')).toHaveProperty('erlaubteFachmodule', []);
  });

  it.each([
    ['technikerkasse', 'personalplanung'],
    ['technikerkasse', 'geraetedaten', 'personalplanung'],
  ])('ordnet bestehende Technikerkassenfreigaben beim Laden Gerätedaten zu: %j', async (...fachmodule) => {
    const daten = {
      email: 'test@example.com', anzeigename: 'Test', aktiv: true, userRole: 'office',
      erlaubteFachmodule: fachmodule, zugriffe: {},
    };
    firestoreDbServiceMock.loadDocument.mockResolvedValue({ id: 'office', daten });
    const service = TestBed.inject(BenutzerService);
    await expect(service.getBenutzerProfil('office')).resolves.toMatchObject({
      erlaubteFachmodule: ['personalplanung', 'geraetedaten'],
    });
    expect(daten.erlaubteFachmodule).toContain('technikerkasse');
  });

  it('should normalize legacy array access without granting data access', async () => {
    firestoreDbServiceMock.loadDocument.mockResolvedValue({
      id: 'alt',
      daten: {
        email: 'alt@example.com',
        anzeigename: 'Altprofil',
        aktiv: true,
        userRole: 'master',
        erlaubteFachmodule: [],
        zugriffe: [],
      },
    });
    const service = TestBed.inject(BenutzerService);

    await expect(service.getBenutzerProfil('alt')).resolves.toMatchObject({
      erlaubteFachmodule: [],
      zugriffe: {},
    });
  });

  it('should discard malformed and empty access entries', async () => {
    firestoreDbServiceMock.loadDocument.mockResolvedValue({
      id: 'test',
      daten: {
        email: 'test@example.com',
        anzeigename: 'Test',
        aktiv: true,
        userRole: 'office',
        erlaubteFachmodule: [],
        zugriffe: { u: { leer: [], falsch: 'b', gueltig: ['b'] } },
      },
    });
    const service = TestBed.inject(BenutzerService);

    await expect(service.getBenutzerProfil('test')).resolves.toMatchObject({
      erlaubteFachmodule: [],
      zugriffe: { u: { gueltig: ['b'] } },
    });
  });

  it('should preserve an employee company reference with an empty branch list', async () => {
    firestoreDbServiceMock.loadDocument.mockResolvedValue({
      id: 'mitarbeiter-user',
      daten: {
        email: 'mitarbeiter@example.com',
        anzeigename: 'Mia Mitarbeiter',
        aktiv: true,
        userRole: 'mitarbeiter',
        erlaubteFachmodule: [],
        zugriffe: { u: { f: [] } },
        firmaMitarbeiterId: 'm-1',
      },
    });
    const service = TestBed.inject(BenutzerService);

    await expect(service.getBenutzerProfil('mitarbeiter-user')).resolves.toMatchObject({
      zugriffe: { u: { f: [] } },
      firmaMitarbeiterId: 'm-1',
    });
  });

  it('should return null when the user profile does not exist', async () => {
    const service = TestBed.inject(BenutzerService);

    const result = await service.getBenutzerProfil('benutzer-123');

    expect(result).toBeNull();
  });

  it('should observe and normalize the user profile', () => {
    const next = vi.fn();
    const error = vi.fn();
    const unsubscribe = vi.fn();
    firestoreDbServiceMock.observeDocument.mockReturnValue(unsubscribe);
    const service = TestBed.inject(BenutzerService);

    const result = service.observeBenutzerProfil('benutzer-123', next, error);
    const [, dokumentNext, dokumentError] = firestoreDbServiceMock.observeDocument.mock.calls[0];
    dokumentNext({
      id: 'benutzer-123',
      daten: {
        anmeldename: 'test-office',
        anzeigename: 'Test',
        email: 'test@example.com',
        aktiv: false,
        userRole: 'office',
        erlaubteFachmodule: [],
        zugriffe: [],
      },
    });
    dokumentNext(null);
    const listenerError = { code: 'permission-denied' };
    dokumentError(listenerError);

    expect(firestoreDbServiceMock.observeDocument).toHaveBeenCalledWith(
      'benutzerprofil/benutzer-123',
      expect.any(Function),
      error,
    );
    expect(next).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        aktiv: false,
        erlaubteFachmodule: [],
        zugriffe: {},
      }),
    );
    expect(next).toHaveBeenNthCalledWith(2, null);
    expect(error).toHaveBeenCalledWith(listenerError);
    expect(result).toBe(unsubscribe);
  });

  it('should load, normalize and sort all user profiles', async () => {
    firestoreDbServiceMock.loadCollection.mockResolvedValue([
      {
        id: 'z',
        daten: {
          anmeldename: 'zulu-office',
          email: 'z@example.com',
          anzeigename: 'Zulu',
          aktiv: true,
          userRole: 'office',
          erlaubteFachmodule: [],
          zugriffe: { u: { f: ['b'] } },
        },
      },
      {
        id: 'a',
        daten: {
          anmeldename: 'alpha-filiale',
          email: 'a@example.com',
          anzeigename: 'Alpha',
          aktiv: true,
          userRole: 'filiale',
          erlaubteFachmodule: [],
          zugriffe: [],
        },
      },
    ]);
    const service = TestBed.inject(BenutzerService);

    await expect(service.loadBenutzerProfile()).resolves.toEqual([
      expect.objectContaining({
        uid: 'a',
        anmeldename: 'alpha-filiale',
        anzeigename: 'Alpha',
        zugriffe: {},
      }),
      expect.objectContaining({
        uid: 'z',
        anmeldename: 'zulu-office',
        anzeigename: 'Zulu',
        zugriffe: { u: { f: ['b'] } },
      }),
    ]);
    expect(firestoreDbServiceMock.loadCollection).toHaveBeenCalledWith(
      'benutzerprofil',
      'networkOnly',
    );
  });
});
