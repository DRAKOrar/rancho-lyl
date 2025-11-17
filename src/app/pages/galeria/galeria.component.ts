import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-galeria',
  templateUrl: './galeria.component.html',
  styleUrls: ['./galeria.component.scss'],
  standalone: true,
  imports:[CommonModule,IonicModule]
})
export class GaleriaComponent  {

  imagenes = [
    { src: '/assets/menu/salchipapa.jpeg', alt: 'Salchipapas' },
    { src: '/assets/menu/hamburguesa.jpeg', alt: 'Hamburguesa Clásica' },
    { src: '/assets/menu/perro.jpeg', alt: 'Hot Dog' },
    { src: '/assets/menu/churrasco.jpeg', alt: 'Combo Especial' },
    { src: '/assets/menu/maracuya.jpeg', alt: 'Bebida Refrescante' },
    { src: '/assets/menu/helado.jpeg', alt: 'Postre Casero' },
  ];
}
