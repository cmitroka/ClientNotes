import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ClientService } from './client';
import { HttpTestingController,provideHttpClientTesting } from '@angular/common/http/testing';


describe('ClientService', () => {
  let service: ClientService;
  let httpTestingController: HttpTestingController;
  
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ClientService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });
afterEach(() => {
  httpTestingController.verify();
});

it('getClients should GET /clients', () => {
  const mock = [{ id: 1, name: 'Demo', noteCount: 0 }];
  service.getClients().subscribe((clientsz) => {
    expect(clientsz).toEqual(mock);
  });
  const req = httpTestingController.expectOne(`${environment.apiBaseUrl}/clients`);
  expect(req.request.method).toBe('GET');
  req.flush(mock);
});

it('getClient should map 404 to a friendly Error', () => {
  service.getClient(999).subscribe({
    next: () => fail('expected error'),
    error: (err: Error) => expect(err.message).toBe('Not found.'),
  });
  const req = httpTestingController.expectOne(`${environment.apiBaseUrl}/clients/999`);
  req.flush('missing', { status: 404, statusText: 'Not Found' });
});
it('createNote should POST /clients/:clientId/notes', () => {
  const createdAt = '2026-11-29T12:00:00.000Z';
  const mockNote = { id: 1, body: 'Test', createdAt };
  service.createNote(1, { body: 'Test' }).subscribe((note) => {
    expect(note).toEqual(mockNote);
  });
  const req = httpTestingController.expectOne(
    `${environment.apiBaseUrl}/clients/1/notes`,
  );
  expect(req.request.method).toBe('POST');
  expect(req.request.body).toEqual({ body: 'Test' });
  req.flush(mockNote);
});
});