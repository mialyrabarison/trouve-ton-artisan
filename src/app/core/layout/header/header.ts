import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { ArtisanSearchService } from '../../services/artisan-search.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {
  searchTerm = '';

  private router = inject(Router);
  private searchService = inject(ArtisanSearchService);

  onSearch() {
    this.searchService.setSearchTerm(this.searchTerm);
    this.router.navigate(['/artisans']);
  }

  goCategory(slug: string) {
    this.searchService.clear();
    this.searchTerm = '';
    this.router.navigate(['/categorie', slug]);
  }

  goHome() {
    this.searchService.clear();
    this.searchTerm = '';
    this.router.navigate(['/']);
  }
}
