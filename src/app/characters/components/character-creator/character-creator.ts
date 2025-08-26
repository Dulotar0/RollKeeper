import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CharacterClass } from '../../class/character-class';
import { CharacterService } from '../../service/character-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-character-creator',
  imports: [CommonModule,FormsModule],
  templateUrl: './character-creator.html',
  styleUrl: './character-creator.scss'
})
export class CharacterCreator {
  constructor(
    private router: Router,
    private characterService: CharacterService
  ) {
    // inicializas al crear el componente
    this.characterService.loadFromLocalStorage();
    this.character.id = this.characterService.getNextId();
  }
  character = {
    id: 0,
    nombre:'',
    str:0,
    dex:0,
    const:0,
    int:0,
    sab:0,
    char:0,
  }
  crearPersonaje(){
    var newCharacter = new CharacterClass(this.character.id,this.character.nombre,this.character.str,this.character.dex,this.character.const,this.character.int,this.character.sab,this.character.char)
    this.characterService.addToList(newCharacter);
    this.characterService.saveOnLocalStorage();
    this.router.navigate(['/characters']);
  }
}
