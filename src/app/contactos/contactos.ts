import { Component } from '@angular/core';

@Component({
  selector: 'app-contactos',
  imports: [],
  templateUrl: './contactos.html',
  styleUrl: './contactos.css',
})
export class Contactos {copyEmail() {
  const email = 'palaciosluciano55@gmail.com';
  navigator.clipboard.writeText(email).then(() => {
    const btn = document.getElementById('copy-btn') as HTMLButtonElement;
    const originalText = btn.textContent;
    btn.textContent = '¡Copiado! ✓';
    btn.style.backgroundColor = '#22c55e'; // verde éxito
    
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.backgroundColor = ''; // vuelve al rojo
    }, 2000);
  });
}}                  