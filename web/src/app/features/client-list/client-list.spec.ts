import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ClientService } from '../../core/services/client';
import { ClientList } from './client-list';
import { provideRouter } from '@angular/router';

describe('ClientList', () => {
  let fixture: ComponentFixture<ClientList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientList],
      providers: [
        provideRouter([]),
        {
          provide: ClientService,
          useValue: {
            getClients: () => of([{ id: 1, name: 'Demo', noteCount: 1 }]),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientList);
    fixture.detectChanges();
  });

  it('should render a client name', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Demo');
  });
});