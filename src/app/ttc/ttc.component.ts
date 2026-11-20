import { Component, computed, signal } from '@angular/core';
import { DecimalPipe, PercentPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ttc',
  standalone: true,
  imports: [FormsModule, DecimalPipe, PercentPipe],
  templateUrl: './ttc.component.html',
  styleUrl: './ttc.component.css',
})
export class TtcComponent {
  readonly prix = signal<number | null>(0);
  readonly quantite = signal<number | null>(1);
  readonly tva = signal<number | null>(18);

  readonly prixUnitaireTTC = computed(() => {
    const prix = this.prix();
    const tva = this.tva();

    if (
      prix === null ||
      tva === null ||
      !Number.isFinite(prix) ||
      !Number.isFinite(tva) ||
      prix < 0 ||
      tva < 0
    ) {
      return null;
    }

    const montant = prix * (1 + tva / 100);
    return Number.isFinite(montant) ? montant : null;
  });

  readonly tauxRemise = computed(() => {
    const quantite = this.quantite();

    if (quantite === null || !Number.isInteger(quantite) || quantite < 1) {
      return null;
    }

    if (quantite > 15) return 0.3;
    if (quantite >= 10) return 0.2;
    return 0;
  });

  readonly prixBrutTTC = computed(() => {
    const prixUnitaire = this.prixUnitaireTTC();
    const quantite = this.quantite();

    if (
      prixUnitaire === null ||
      quantite === null ||
      this.tauxRemise() === null
    ) {
      return null;
    }

    const montant = prixUnitaire * quantite;
    return Number.isFinite(montant) ? montant : null;
  });

  readonly remise = computed(() => {
    const prixBrut = this.prixBrutTTC();
    const taux = this.tauxRemise();
    return prixBrut === null || taux === null ? null : prixBrut * taux;
  });

  readonly prixTotalTTC = computed(() => {
    const prixBrut = this.prixBrutTTC();
    const remise = this.remise();
    return prixBrut === null || remise === null ? null : prixBrut - remise;
  });

  readonly saisieValide = computed(() => this.prixTotalTTC() !== null);
}
