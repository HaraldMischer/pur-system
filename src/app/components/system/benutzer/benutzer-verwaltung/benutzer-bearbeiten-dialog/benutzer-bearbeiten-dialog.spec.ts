// pur-system/src/app/components/system/benutzer/benutzer-verwaltung/benutzer-bearbeiten-dialog/benutzer-bearbeiten-dialog.spec.ts

import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { IBenutzerProfilEintrag } from '../../../../../commons/models/domain/benutzer';
import { AuthService } from '../../../../../services/firebase/auth.service';
import { BenutzerVerwaltungStore } from '../../../../../stores/domain/benutzer-verwaltung.store';
import { BenutzerBearbeitenDialog } from './benutzer-bearbeiten-dialog';

describe('BenutzerBearbeitenDialog', () => {
  const profil: IBenutzerProfilEintrag = {
    uid: 'office-1',
    anmeldename: 'officebenutzer-office',
    email: 'office@example.com',
    anzeigename: 'Office Benutzer',
    aktiv: true,
    userRole: 'office',
    erlaubteFachmodule: ['personalplanung'],
    zugriffe: { u: { f: ['b'] } },
  };
  const aktualisiertesProfil = { ...profil, anzeigename: 'Office Neu' };
  const closeMock = vi.fn();
  const updateBenutzerProfilMock = vi.fn().mockResolvedValue(aktualisiertesProfil);
  const dialogRefMock = { close: closeMock, disableClose: false };
  const verwaltungStoreMock = {
    inProgress: signal(false),
    updateError: signal<string | null>(null),
    updateBenutzerProfil: updateBenutzerProfilMock,
  };
  const authServiceMock = {
    getAktuelleBenutzerId: vi.fn().mockReturnValue('master-1'),
  };
  beforeEach(async () => {
    vi.clearAllMocks();
    updateBenutzerProfilMock.mockResolvedValue(aktualisiertesProfil);
    dialogRefMock.disableClose = false;
    verwaltungStoreMock.inProgress.set(false);
    verwaltungStoreMock.updateError.set(null);
    authServiceMock.getAktuelleBenutzerId.mockReturnValue('master-1');

    await TestBed.configureTestingModule({
      imports: [BenutzerBearbeitenDialog, NoopAnimationsModule],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { profil } },
        { provide: MatDialogRef, useValue: dialogRefMock },
        { provide: AuthService, useValue: authServiceMock },
        { provide: BenutzerVerwaltungStore, useValue: verwaltungStoreMock },
      ],
    }).compileComponents();
  });

  it('should initialize the editable profile data without immutable account fields', () => {
    const fixture = TestBed.createComponent(BenutzerBearbeitenDialog);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    const dialogTitel = fixture.nativeElement.querySelector('[mat-dialog-title]') as HTMLElement;

    expect(component.benutzerForm.getRawValue()).toEqual({
      anzeigename: 'Office Benutzer',
      aktiv: true,
      erlaubteFachmodule: {
        personalplanung: true,
        zeiterfassung: false,
        filialkasse: false,
        geraetedaten: false,
        sozialkonzept: false,
        oasis: false,
      },
    });
    expect(fixture.nativeElement.querySelector('input[name="anmeldename"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('input[type="email"]')).toBeNull();
    expect(dialogTitel.textContent?.trim()).toBe('Office-Benutzer bearbeiten');
    expect(fixture.nativeElement.querySelector('input[name="benutzerrolle"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('app-benutzer-datenzuordnung')).toBeNull();
    expect(fixture.nativeElement.textContent).not.toContain('Benutzerkonto löschen');
    expect(
      (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
        'button[type="submit"]',
      )?.disabled,
    ).toBe(true);
  });

  it('should enable saving only while the profile differs from its initial value', () => {
    const component = TestBed.createComponent(BenutzerBearbeitenDialog).componentInstance;

    component.benutzerForm.controls.anzeigename.setValue('Office Neu');
    expect(component.hatAenderungen()).toBe(true);

    component.benutzerForm.controls.anzeigename.setValue('Office Benutzer');
    expect(component.hatAenderungen()).toBe(false);
  });

  it('should not update an unchanged user profile', async () => {
    const component = TestBed.createComponent(BenutzerBearbeitenDialog).componentInstance;

    await component.onSubmit();

    expect(updateBenutzerProfilMock).not.toHaveBeenCalled();
    expect(closeMock).not.toHaveBeenCalled();
  });

  it('speichert eine leere Auswahl, wenn das Fachmodulfeld noch fehlt', async () => {
    TestBed.overrideProvider(MAT_DIALOG_DATA, {
      useValue: { profil: { ...profil, erlaubteFachmodule: undefined } },
    });
    const component = TestBed.createComponent(BenutzerBearbeitenDialog).componentInstance;
    expect(component.hatAenderungen()).toBe(true);
    await component.onSubmit();
    expect(updateBenutzerProfilMock).toHaveBeenCalledWith({
      anzeigename: 'Office Benutzer', aktiv: true, erlaubteFachmodule: [],
    });
  });

  it('speichert eine vorhandene unveränderte leere Auswahl nicht erneut', async () => {
    TestBed.overrideProvider(MAT_DIALOG_DATA, {
      useValue: { profil: { ...profil, erlaubteFachmodule: [] } },
    });
    const component = TestBed.createComponent(BenutzerBearbeitenDialog).componentInstance;
    expect(component.hatAenderungen()).toBe(false);
    await component.onSubmit();
    expect(updateBenutzerProfilMock).not.toHaveBeenCalled();
  });

  it('should save normalized profile data and close the dialog', async () => {
    const component = TestBed.createComponent(BenutzerBearbeitenDialog).componentInstance;
    component.benutzerForm.controls.anzeigename.setValue(' Office Neu ');

    await component.onSubmit();

    expect(updateBenutzerProfilMock).toHaveBeenCalledWith({
      anzeigename: 'Office Neu',
      aktiv: true,
      erlaubteFachmodule: ['personalplanung'],
    });
    expect(closeMock).toHaveBeenCalledWith(aktualisiertesProfil);
  });

  it('should disable the complete profile form and reject submits while saving', async () => {
    const fixture = TestBed.createComponent(BenutzerBearbeitenDialog);
    const component = fixture.componentInstance;
    component.benutzerForm.controls.anzeigename.setValue('Office Neu');
    verwaltungStoreMock.inProgress.set(true);
    fixture.detectChanges();

    await component.onSubmit();

    expect(component.benutzerForm.disabled).toBe(true);
    expect(updateBenutzerProfilMock).not.toHaveBeenCalled();
    expect(closeMock).not.toHaveBeenCalled();
  });

  it('should disable the active state for the own master profile', async () => {
    TestBed.overrideProvider(MAT_DIALOG_DATA, {
      useValue: {
        profil: {
          ...profil,
          uid: 'master-1',
          userRole: 'master',
          erlaubteFachmodule: [],
          zugriffe: {},
        },
      },
    });
    const component = TestBed.createComponent(BenutzerBearbeitenDialog).componentInstance;

    expect(component.istEigenesProfil).toBe(true);
    expect(component.benutzerForm.controls.aktiv.disabled).toBe(true);
  });

  it('should update only the allowed areas of an employee profile', async () => {
    TestBed.overrideProvider(MAT_DIALOG_DATA, {
      useValue: {
        profil: {
          ...profil,
          uid: 'mitarbeiter-1',
          userRole: 'mitarbeiter',
          erlaubteFachmodule: [],
          zugriffe: { u: { f: [] } },
          firmaMitarbeiterId: 'm-1',
        },
      },
    });
    const fixture = TestBed.createComponent(BenutzerBearbeitenDialog);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    const dialogTitel = fixture.nativeElement.querySelector('[mat-dialog-title]') as HTMLElement;

    expect(dialogTitel.textContent?.trim()).toBe('Mitarbeiter-Benutzer bearbeiten');
    expect(component.benutzerForm.controls.erlaubteFachmodule.getRawValue()).toEqual({
      personalplanung: false,
      zeiterfassung: false,
      filialkasse: false,
      geraetedaten: false,
      sozialkonzept: false,
      oasis: false,
    });
    expect(component.benutzerForm.controls.erlaubteFachmodule.controls.personalplanung.enabled).toBe(
      true,
    );
    expect(fixture.nativeElement.querySelector('app-datenzugriff-selector')).toBeNull();

    component.benutzerForm.controls.anzeigename.setValue('Mitarbeiter Neu');
    component.benutzerForm.controls.erlaubteFachmodule.patchValue({
      personalplanung: true,
      geraetedaten: true,
    });
    await component.onSubmit();

    expect(updateBenutzerProfilMock).toHaveBeenCalledWith({
      anzeigename: 'Mitarbeiter Neu',
      aktiv: true,
      erlaubteFachmodule: ['personalplanung', 'geraetedaten'],
    });
  });

  it('saves only selected modules for a master profile', async () => {
    TestBed.overrideProvider(MAT_DIALOG_DATA, {
      useValue: {
        profil: {
          ...profil,
          uid: 'master-2',
          userRole: 'master',
          erlaubteFachmodule: [],
          zugriffe: {},
        },
      },
    });
    const fixture = TestBed.createComponent(BenutzerBearbeitenDialog);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    const dialogTitel = fixture.nativeElement.querySelector('[mat-dialog-title]') as HTMLElement;
    component.benutzerForm.controls.anzeigename.setValue('Master Neu');
    component.benutzerForm.controls.erlaubteFachmodule.controls.personalplanung.setValue(true);

    expect(dialogTitel.textContent?.trim()).toBe('Master-Benutzer bearbeiten');
    expect(
      Array.from(
        (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('mat-checkbox'),
      ).map((checkbox) => checkbox.textContent?.trim()),
    ).toEqual(['Aktiv', 'Personalplanung', 'Zeiterfassung', 'Filialkasse', 'Gerätedaten', 'Sozialkonzept', 'OASIS-Spielersperre']);

    await component.onSubmit();

    expect(updateBenutzerProfilMock).toHaveBeenCalledWith({
      anzeigename: 'Master Neu',
      aktiv: true,
      erlaubteFachmodule: ['personalplanung'],
    });
  });

  it('ermöglicht das Abwählen aller Fachmodule im eigenen Masterprofil', async () => {
    TestBed.overrideProvider(MAT_DIALOG_DATA, {
      useValue: { profil: { ...profil, uid: 'master-1', userRole: 'master', zugriffe: {} } },
    });
    const component = TestBed.createComponent(BenutzerBearbeitenDialog).componentInstance;
    component.benutzerForm.controls.erlaubteFachmodule.controls.personalplanung.setValue(false);
    await component.onSubmit();
    expect(updateBenutzerProfilMock).toHaveBeenCalledWith({
      anzeigename: 'Office Benutzer', aktiv: true, erlaubteFachmodule: [],
    });
  });
});
