import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClientListService } from './client-list.service';

@Component({
  selector: 'app-client-list',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './client-list.html',
  styleUrl: './client-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ClientListService],
})
export class ClientList {
  readonly list = inject(ClientListService);
}
