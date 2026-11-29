import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ClientDto, ClientDetailDto, CreateNoteDto, NoteDto } from '../models/client.models';
import { Injectable, inject } from '@angular/core';
import { Observable, throwError, catchError } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ClientService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  getClients(): Observable<ClientDto[]> {
    return this.http
      .get<ClientDto[]>(`${this.baseUrl}/clients`)
      .pipe(catchError((err) => this.handleError(err)));
  }

  getClient(id: number): Observable<ClientDetailDto> {
    return this.http
      .get<ClientDetailDto>(`${this.baseUrl}/clients/${id}`)
      .pipe(catchError((err) => this.handleError(err)));
  }
  
  createNote(clientId: number, note: CreateNoteDto): Observable<NoteDto> {
    return this.http
      .post<NoteDto>(`${this.baseUrl}/clients/${clientId}/notes`, note)
      .pipe(catchError((err) => this.handleError(err)));
  }

  private handleError(err: HttpErrorResponse): Observable<never> {
    // Do NOT log err.error body if it might contain note text (PHI habit)
    const message =
      err.status === 0
        ? 'Cannot reach the API. Is it running?'
        : err.status === 404
          ? 'Not found.'
          : `Request failed (${err.status}).`;
    return throwError(() => new Error(message));
  }
}
