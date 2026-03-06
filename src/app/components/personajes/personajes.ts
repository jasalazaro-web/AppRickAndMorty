import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CharacterService } from '../../services/character.service'; // Revisa que la ruta sea correcta

@Component({
  selector: 'app-personajes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './personajes.html', // O el nombre de tu HTML en esa carpeta
  styleUrl: './personajes.css'
})
export class PersonajesComponent implements OnInit {
  personajes: any[] = [];
  cargando: boolean = true;

  // 1. Declaramos las variables que faltaban
  filtroNombre: string = '';
  estadoFiltro: string = '';

  constructor(private characterService: CharacterService) {}

  ngOnInit() {
    this.buscar();
  }

  buscar() {
    this.cargando = true;
    // 2. Cambiamos 'searchCharacters' por 'getCharacters' que es el que dejamos en el servicio
    this.characterService.getCharacters(this.filtroNombre, this.estadoFiltro).subscribe({
      next: (res) => {
        this.personajes = res.results;
        this.cargando = false;
      },
      error: () => {
        this.personajes = [];
        this.cargando = false;
      }
    });
  }
}