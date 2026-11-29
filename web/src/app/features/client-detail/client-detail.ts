import { Component, inject, signal,DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ClientService } from '../../core/services/client';
import { map, switchMap } from 'rxjs';
import { ClientDetailDto } from '../../core/models/client.models';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
@Component({
  selector: 'app-client-detail',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './client-detail.html',
  styleUrl: './client-detail.css',
})
export class ClientDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly clientService = inject(ClientService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly fb = inject(FormBuilder);

  readonly saving = signal(false);
  readonly saveError = signal<string | null>(null); 
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly client = signal<ClientDetailDto | null>(null);

  readonly noteForm = this.fb.nonNullable.group({
    body: ['', [Validators.required, Validators.maxLength(4000)]],
  });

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
  saveNote(): void {
    if (this.noteForm.invalid) {
      this.noteForm.markAllAsTouched();
      return;
    }
  
    const client = this.client();
    if (!client) return;
  
    this.saving.set(true);
    this.saveError.set(null);
  
    const dto = { body: this.noteForm.controls.body.value };
  
    this.clientService
      .createNote(client.id, dto)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (note) => {
          this.client.set({
            ...client,
            notes: [note, ...client.notes],
          });
          this.noteForm.reset();
          this.saving.set(false);
        },
        error: (err: Error) => {
          this.saveError.set(err.message);
          this.saving.set(false);
          // do not log dto.body
        },
      });
  }  
}
