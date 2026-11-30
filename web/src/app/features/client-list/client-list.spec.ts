import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { ClientList } from './client-list';
import { ClientListService } from './client-list.service';

describe('ClientList', () => {
  let fixture: ComponentFixture<ClientList>;

  beforeEach(async () => {
    const listStub = {
      loading: signal(false),
      error: signal<string | null>(null),
      clients$: of([{ id: 1, name: 'Demo', noteCount: 1 }]),
    };

    await TestBed.configureTestingModule({
      imports: [ClientList],
      providers: [provideRouter([])],
    })
      .overrideComponent(ClientList, {
        set: {
          providers: [{ provide: ClientListService, useValue: listStub }],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(ClientList);
    fixture.detectChanges();
  });

  it('should render a client name', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Demo');
  });
});
