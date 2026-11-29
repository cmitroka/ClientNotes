import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { ClientService } from '../../core/services/client';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common'; 
import { tap, catchError } from 'rxjs';
import { EMPTY } from 'rxjs';

@Component({
  selector: 'app-client-list',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './client-list.html',
  styleUrl: './client-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientList {

  private readonly clientService = inject(ClientService);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  
  readonly clients$ = this.clientService.getClients().pipe(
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
