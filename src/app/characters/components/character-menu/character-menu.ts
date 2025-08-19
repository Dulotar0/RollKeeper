import { Component } from '@angular/core';
import { CharacterList } from '../character-list/character-list';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-character-menu',
  imports: [CharacterList,RouterLink],
  templateUrl: './character-menu.html',
  styleUrl: './character-menu.scss'
})
export class CharacterMenu {

}
