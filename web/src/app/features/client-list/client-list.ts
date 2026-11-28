import { Component, inject } from '@angular/core';
import { ClientService } from '../../core/services/client';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-client-list',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './client-list.html',
  styleUrl: './client-list.css',
})
export class ClientList {

  private readonly clientService = inject(ClientService);
  clients$ = this.clientService.getClients();
}
