import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ClientService } from '../../core/services/client';
import { AsyncPipe } from '@angular/common';
import { map, switchMap } from 'rxjs';

@Component({
  selector: 'app-client-detail',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './client-detail.html',
  styleUrl: './client-detail.css',
})
export class ClientDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly clientService = inject(ClientService);
  readonly id = this.route.snapshot.paramMap.get('id');  
  readonly client$ = this.route.paramMap.pipe(
    map((p) => Number(p.get('id'))),
    switchMap((id) => this.clientService.getClient(id)),
  );
}
