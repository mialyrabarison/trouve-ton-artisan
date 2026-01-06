import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';

export interface Artisan {
  id: number;
  name: string;
  metier: string;
  ville: string;
  note: number;
  avisCount: number;
  categorie: string;
  about: string;
  email: string;
  website?: string;
}

@Injectable({ providedIn: 'root' })
export class ArtisanDataService {
  private readonly url = 'assets/data/artisans.json';

  constructor(private http: HttpClient) {}

  // ✅ AJAX (HttpClient) + ✅ robustesse (catchError)
  getAll(): Observable<Artisan[]> {
    return this.http.get<Artisan[]>(this.url).pipe(
      catchError((err) => {
        console.error('Erreur chargement artisans.json', err);
        return of([]); // évite que l’app plante
      })
    );
  }

  // ✅ AJAX (via getAll) + ✅ robuste
  getById(id: number): Observable<Artisan | undefined> {
    return this.getAll().pipe(
      map(list => list.find(a => a.id === id)),
      catchError(() => of(undefined))
    );
  }
}
