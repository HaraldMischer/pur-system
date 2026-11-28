// pur-system/src/app/components/system/benutzer/benutzer-verwaltung/benutzer-bearbeiten-dialog/benutzer-bearbeiten-dialog.ts

import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import {
  IBenutzerProfilAktualisierung,
  IBenutzerProfilEintrag,
  TFachmodul,
} from '../../../../../commons/models/domain/benutzer';
import { getFachmodule, istFachmodulWaehlbar } from '../../../../../commons/utils/benutzer/fachmodule';
import { nichtLeerValidator } from '../../../../../commons/validators/nicht-leer.validator';
import { AuthService } from '../../../../../services/firebase/auth.service';
import { BenutzerVerwaltungStore } from '../../../../../stores/domain/benutzer-verwaltung.store';

// ===== Top-Level Helper =====================

type TFachmoduleForm = { [K in TFachmodul]: FormControl<boolean> };

export interface IBenutzerBearbeitenDialogDaten {
  profil: IBenutzerProfilEintrag;
}

@Component({
  selector: 'app-benutzer-bearbeiten-dialog',
  imports: [
    MatButtonModule,
    MatCheckboxModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
  ],
  templateUrl: './benutzer-bearbeiten-dialog.html',
  styleUrl: './benutzer-bearbeiten-dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BenutzerBearbeitenDialog {
  // ===== Interne Dependency Injection =========

  private readonly authService = inject(AuthService);
  private readonly dialogRef = inject(
    MatDialogRef<BenutzerBearbeitenDialog, IBenutzerProfilEintrag | undefined>,
  );
  private readonly dialogDaten = inject<IBenutzerBearbeitenDialogDaten>(MAT_DIALOG_DATA);
  readonly verwaltungStore = inject(BenutzerVerwaltungStore);

  // ===== Interner State =======================

  private urspruenglicherDatenwert = '';
  private readonly fachmoduleFehlen = !Array.isArray(this.dialogDaten.profil.erlaubteFachmodule);

  // ===== Öffentliche Werte ====================

  readonly profil = this.dialogDaten.profil;
  readonly istEigenesProfil = this.profil.uid === this.authService.getAktuelleBenutzerId();
  readonly dialogTitel =
    this.profil.userRole === 'filiale'
      ? 'Filial-Benutzer bearbeiten'
      : this.profil.userRole === 'office'
        ? 'Office-Benutzer bearbeiten'
        : this.profil.userRole === 'mitarbeiter'
          ? 'Mitarbeiter-Benutzer bearbeiten'
          : 'Master-Benutzer bearbeiten';
  readonly fachmodule = getFachmodule();
  readonly hatAenderungen = signal(false);
  readonly benutzerForm = new FormGroup({
    anzeigename: new FormControl(this.profil.anzeigename, {
      nonNullable: true,
      validators: [Validators.required, nichtLeerValidator],
    }),
    aktiv: new FormControl(this.profil.aktiv, { nonNullable: true }),
    erlaubteFachmodule: new FormGroup<TFachmoduleForm>({
      personalplanung: new FormControl(this.profil.erlaubteFachmodule?.includes('personalplanung') ?? false, { nonNullable: true }),
      zeiterfassung: new FormControl(this.profil.erlaubteFachmodule?.includes('zeiterfassung') ?? false, { nonNullable: true }),
      filialkasse: new FormControl(this.profil.erlaubteFachmodule?.includes('filialkasse') ?? false, { nonNullable: true }),
      technikerkasse: new FormControl(this.profil.erlaubteFachmodule?.includes('technikerkasse') ?? false, { nonNullable: true }),
      sozialkonzept: new FormControl(this.profil.erlaubteFachmodule?.includes('sozialkonzept') ?? false, { nonNullable: true }),
      oasis: new FormControl(this.profil.erlaubteFachmodule?.includes('oasis') ?? false, { nonNullable: true }),
    }),
  });
  constructor() {
    this.updateFormStatus();
    if (this.istEigenesProfil) {
      this.benutzerForm.controls.aktiv.disable();
    }

    this.urspruenglicherDatenwert = JSON.stringify(this.getAktualisierung());
    this.updateAenderungsstatus();
    this.benutzerForm.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.updateAenderungsstatus();
    });
    effect(() => {
      this.verwaltungStore.inProgress();
      this.updateFormStatus();
    });
  }

  // ===== Öffentliche Aktionen =================

  /**
   * Validiert und speichert die bearbeitbaren Profildaten.
   *
   * @returns Ein Promise, das nach Abschluss des Aktualisierungsversuchs aufgelöst wird.
   */
  async onSubmit(): Promise<void> {
    const anzeigenameControl = this.benutzerForm.controls.anzeigename;
    anzeigenameControl.setValue(anzeigenameControl.getRawValue().trim());
    this.benutzerForm.updateValueAndValidity();

    if (this.benutzerForm.invalid || this.verwaltungStore.inProgress()) {
      this.benutzerForm.markAllAsTouched();
      return;
    }
    if (!this.hatAenderungen()) return;

    this.dialogRef.disableClose = true;
    try {
      const ergebnis = await this.verwaltungStore.updateBenutzerProfil(this.getAktualisierung());
      this.dialogRef.close(ergebnis);
    } catch {
      // Der Store stellt die benutzerfreundliche Fehlermeldung bereit.
    } finally {
      this.dialogRef.disableClose = false;
    }
  }

  // ===== Interne Helfer =======================

  private updateFormStatus(): void {
    if (this.verwaltungStore.inProgress()) {
      this.benutzerForm.disable({ emitEvent: false });
      return;
    }

    this.benutzerForm.enable({ emitEvent: false });
    for (const modul of this.fachmodule) {
      const control = this.benutzerForm.controls.erlaubteFachmodule.controls[modul.value];
      if (this.profil.userRole === 'master') control.setValue(true, { emitEvent: false });
      if (!istFachmodulWaehlbar(this.profil.userRole, modul.value)) control.disable({ emitEvent: false });
    }
    if (this.istEigenesProfil) {
      this.benutzerForm.controls.aktiv.disable({ emitEvent: false });
    }
  }

  private updateAenderungsstatus(): void {
    this.hatAenderungen.set(
      this.fachmoduleFehlen || JSON.stringify(this.getAktualisierung()) !== this.urspruenglicherDatenwert,
    );
  }

  private getAktualisierung(): IBenutzerProfilAktualisierung {
    const value = this.benutzerForm.getRawValue();
    const erlaubteFachmodule = this.fachmodule
      .filter((modul) => this.profil.userRole === 'master' || value.erlaubteFachmodule[modul.value])
      .map((modul) => modul.value);

    return {
      anzeigename: value.anzeigename,
      aktiv: value.aktiv,
      erlaubteFachmodule,
    };
  }
}
