import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { sowingHint } from '../../planting/plant';
import { CatalogApi, PendingPlant } from '../catalog-api';
import { errorText } from '../../shared/format';

/** Admins pārskata iesūtītos augus, apstiprina vai noraida */
@Component({
  selector: 'app-review-plants',
  imports: [FormsModule, RouterLink],
  templateUrl: './review-plants.html',
  styleUrl: '../catalog.scss',
})
export class ReviewPlants {
  private readonly api = inject(CatalogApi);

  protected readonly sowingHint = sowingHint;
  protected readonly pending = signal<PendingPlant[]>([]);
  protected readonly loaded = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly notes: Record<number, string> = {};

  constructor() {
    this.reload();
  }

  private reload(): void {
    this.api.pending().subscribe({
      next: (list) => {
        this.pending.set(list);
        this.loaded.set(true);
      },
      error: (e) => this.error.set(errorText(e)),
    });
  }

  protected approve(id: number): void {
    this.api.approve(id).subscribe({ next: () => this.reload(), error: (e) => this.error.set(errorText(e)) });
  }

  protected reject(id: number): void {
    this.api.reject(id, this.notes[id] ?? '').subscribe({ next: () => this.reload(), error: (e) => this.error.set(errorText(e)) });
  }
}
