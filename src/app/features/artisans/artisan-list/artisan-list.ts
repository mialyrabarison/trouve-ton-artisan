import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

import { ArtisanSearchService } from '../../../core/services/artisan-search.service';
import { ArtisanDataService, Artisan } from '../../../core/services/artisan-data';

@Component({
  selector: 'app-artisan-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './artisan-list.html',
  styleUrl: './artisan-list.css',
})
export class ArtisanListComponent {
  private route = inject(ActivatedRoute);
  private searchService = inject(ArtisanSearchService);
  private dataService = inject(ArtisanDataService);

  artisans: Artisan[] = [];
  searchTerm = '';
  categorieSlug: string | null = null;

  ngOnInit() {
    // Charge une fois la liste JSON
    this.dataService.getAll().subscribe((list) => {
      this.artisans = list;
    });

    // Réagit à chaque changement de recherche (header)
    this.searchService.term$.subscribe((term) => {
      this.searchTerm = term;
    });

    // Réagit à chaque changement de catégorie (URL)
    this.route.paramMap.subscribe((params) => {
      this.categorieSlug = params.get('slug');
    });
  }

  get filteredArtisans(): Artisan[] {
    const term = this.searchTerm;

    return this.artisans.filter((a) => {
      const matchesSearch =
        !term ||
        a.name.toLowerCase().includes(term) ||
        a.metier.toLowerCase().includes(term) ||
        a.ville.toLowerCase().includes(term);

      const matchesCategorie =
        !this.categorieSlug || a.categorie === this.categorieSlug;

      return matchesSearch && matchesCategorie;
    });
  }
}
