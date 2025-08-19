import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CharacterClass } from '../../class/character-class';
import { CharacterService } from '../../service/character-service';

@Component({
  selector: 'app-character-list',
  imports: [CommonModule],
  templateUrl: './character-list.html',
  styleUrl: './character-list.scss'
})
export class CharacterList {
 characterList: CharacterClass[] = [];

  constructor(private service: CharacterService) {
    this.service.loadFromLocalStorage(); // Llama al método del servicio
    this.characterList = this.service.getCharacterList(); // Obtiene los datos
  }
  deleteCharacter(id:number, event: MouseEvent){
    this.service.deleteCharacter(id);
    this.service.saveOnLocalStorage();
  }
}
