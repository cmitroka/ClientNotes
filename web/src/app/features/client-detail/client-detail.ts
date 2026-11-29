import { Component, inject, signal,DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ClientService } from '../../core/services/client';
import { map, switchMap } from 'rxjs';
import { ClientDetailDto } from '../../core/models/client.models';
@Component({
  selector: 'app-client-detail',
  imports: [RouterLink],
  templateUrl: './client-detail.html',
  styleUrl: './client-detail.css',
})
export class ClientDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly clientService = inject(ClientService);
  private readonly destroyRef = inject(DestroyRef);

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly client = signal<ClientDetailDto | null>(null);
  constructor() {
    this.route.paramMap.pipe(
      map((p) => Number(p.get('id'))),
      switchMap((id) => {this.loading.set(true);
        this.error.set(null); return this.clientService.getClient(id);
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe({
        next: (c) => {
          this.client.set(c);
          this.loading.set(false);
        },
        error: (err: Error) => {
          this.error.set(err.message);
          this.loading.set(false);
          this.client.set(null);
        },
      });
  }
}
