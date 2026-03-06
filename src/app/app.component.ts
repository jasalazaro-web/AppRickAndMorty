import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { CharacterService } from './services/character.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], // Quitamos RouterOutlet porque no se usa
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  personajes: any[] = [];
  cargando: boolean = true;
  
  // Usamos los nombres exactos que tienes en tu HTML actual
  filtroNombre: string = ''; 
  filtroEstado: string = '';

  constructor(private characterService: CharacterService) {}

  ngOnInit() {
    this.buscar();
  }

  buscar() {
    this.cargando = true;
      this.characterService.getCharacters(this.filtroNombre, this.filtroEstado).subscribe({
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