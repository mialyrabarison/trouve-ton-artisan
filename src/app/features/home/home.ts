import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ArtisanSearchService } from '../../core/services/artisan-search.service';
import { Router } from '@angular/router';



interface FeaturedArtisan {
  id: number;
  name: string;
  metier: string;
  ville: string;
  note: number;
  avisCount: number;
  categorie: string;
}


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',

})
export class HomeComponent {
  searchTerm = '';
  selectedCategorie = '';

  categories = [
    { key: 'batiment', label: 'Bâtiment' },
    { key: 'services', label: 'Services' },
    { key: 'fabrication', label: 'Fabrication' },
    { key: 'alimentation', label: 'Alimentation' },
  ];

  featuredArtisans: FeaturedArtisan[] = [
  { id: 1, name: 'Julie Martin', metier: 'Plombière chauffagiste', ville: 'Lyon (69)', note: 4.8, avisCount: 32, categorie: 'batiment' },
  { id: 2, name: 'Artisans du Bois', metier: 'Menuiserie sur mesure', ville: 'Villeurbanne (69)', note: 4.6, avisCount: 18, categorie: 'fabrication' },
  { id: 3, name: 'Saveurs & Traiteur', metier: 'Traiteur évènementiel', ville: 'Bron (69)', note: 4.9, avisCount: 24, categorie: 'alimentation' },
];


  constructor(private router: Router, private searchService: ArtisanSearchService) {}
  goToProfile(id: number) {
  this.router.navigate(['/artisan', id]);
}

  goSearch() {
    const term = this.searchTerm.trim();
    this.searchService.setSearchTerm(term);

    if (this.selectedCategorie) {
      this.router.navigate(['/categorie', this.selectedCategorie]);
    } else {
      this.router.navigate(['/artisans']);
    }
  }

  get filteredArtisans(): FeaturedArtisan[] {
    const term = this.searchTerm.toLowerCase();

    return this.featuredArtisans.filter((artisan) => {
      const matchesSearch =
        !term ||
        artisan.name.toLowerCase().includes(term) ||
        artisan.metier.toLowerCase().includes(term) ||
        artisan.ville.toLowerCase().includes(term);

      const matchesCategory =
        !this.selectedCategorie || artisan.categorie === this.selectedCategorie;

      return matchesSearch && matchesCategory;
    });
  }
}
