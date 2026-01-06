import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ArtisanDataService, Artisan } from '../../../core/services/artisan-data';
import { NgForm } from '@angular/forms';


@Component({
  selector: 'app-artisan-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './artisan-detail.html',
  styleUrl: './artisan-detail.css',
})
export class ArtisanDetailComponent {
  private route = inject(ActivatedRoute);
  private dataService = inject(ArtisanDataService);

  artisan: Artisan | null = null;

  // Champs du formulaire
  contactName = '';
  contactSubject = '';
  contactMessage = '';

  ngOnInit() {
  const id = Number(this.route.snapshot.paramMap.get('id'));

  this.dataService.getById(id).subscribe(result => {
    this.artisan = result ?? null;
  });
}


  stars(note: number): string {
    const fullStars = Math.round(note);
    return '★★★★★'.slice(0, fullStars) + '☆☆☆☆☆'.slice(0, 5 - fullStars);
  }

  sendEmail(form: NgForm) {
  if (!this.artisan) return;

  // ✅ Sécurité : bloquer si formulaire invalide
  if (form.invalid) {
    form.control.markAllAsTouched();
    return;
  }

  // ✅ Qualité + sécurité : trim + limiter les retours bizarres
  const name = (this.contactName || '').trim().slice(0, 60);
  const subjectText = (this.contactSubject || '').trim().slice(0, 80);
  const messageText = (this.contactMessage || '').trim().slice(0, 1000);

  // ✅ Anti-injection URL mailto : encodage obligatoire
  const subject = encodeURIComponent(subjectText);
  const body = encodeURIComponent(`Nom : ${name}\n\nMessage :\n${messageText}`);

  // ✅ Email destinataire (issu de ton JSON) : pas d’entrée utilisateur ici
  const to = this.artisan.email;

  // ✅ Envoi à la soumission (pas au clic) : OK car ngSubmit + type submit
  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

  // ✅ Reset après soumission
  form.resetForm();
}

}
