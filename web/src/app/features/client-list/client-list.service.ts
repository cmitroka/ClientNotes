import { Injectable, inject, signal } from '@angular/core';
import { catchError, EMPTY, tap } from 'rxjs';
import { ClientService } from '../../core/services/client';

@Injectable()
export class ClientListService {
  private readonly clientsApi = inject(ClientService);

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  readonly clients$ = this.clientsApi.getClients().pipe(
    tap(() => {
      this.loading.set(false);
      this.error.set(null);
    }),
    catchError((err: Error) => {
      this.loading.set(false);
      this.error.set(err.message);
      return EMPTY;
    }),
  );
}
