// src/app/features/not-found/not-found.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFoundComponent implements OnInit {
  private title = inject(Title);
  private meta = inject(Meta);

  ngOnInit() {
    this.title.setTitle('404 - Page introuvable | TrouveTonArtisan');
    this.meta.updateTag({
      name: 'description',
      content:
        "Erreur 404 : la page demandée est introuvable. Retournez à l'accueil pour continuer la navigation.",
    });
  }
}
