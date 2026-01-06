import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ArtisanSearchService {
  private termSubject = new BehaviorSubject<string>('');
  term$ = this.termSubject.asObservable();

  // (optionnel) accès direct à la valeur actuelle
  get searchTerm(): string {
    return this.termSubject.value;
  }

  setSearchTerm(term: string) {
    this.termSubject.next(term.trim().toLowerCase());
  }

  clear() {
    this.termSubject.next('');
  }
}
