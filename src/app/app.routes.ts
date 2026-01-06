// src/app/app.routes.ts
import { Routes } from '@angular/router';

import { HomeComponent } from './features/home/home';
import { ArtisanListComponent } from './features/artisans/artisan-list/artisan-list';
import { ArtisanDetailComponent } from './features/artisans/artisan-detail/artisan-detail';
import { NotFoundComponent } from './features/not-found/not-found';

import { MentionsComponent } from './features/legal/mentions/mentions';
import { PrivacyComponent } from './features/legal/privacy/privacy';
import { AccessibilityComponent } from './features/legal/accessibility/accessibility';
import { CookiesComponent } from './features/legal/cookies/cookies';

export const routes: Routes = [
  // ✅ IMPORTANT : pathMatch 'full' pour que Home ne "prenne" pas les autres routes
  { path: '', component: HomeComponent, pathMatch: 'full' },

  { path: 'artisans', component: ArtisanListComponent },
  { path: 'categorie/:slug', component: ArtisanListComponent },
  { path: 'artisan/:id', component: ArtisanDetailComponent },

  // Pages légales
  { path: 'mentions-legales', component: MentionsComponent },
  { path: 'donnees-personnelles', component: PrivacyComponent },
  { path: 'accessibilite', component: AccessibilityComponent },
  { path: 'cookies', component: CookiesComponent },

  // ✅ toujours en dernier
  { path: '**', component: NotFoundComponent },
];
