import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CharacterClass } from '../../class/character-class';
import { CharacterService } from '../../service/character-service';
@Component({
  selector: 'app-character-detailed',
  imports: [FormsModule,CommonModule],
  templateUrl: './character-detailed.html',
  styleUrl: './character-detailed.scss'
})
export class CharacterDetailed implements OnInit{
  constructor(private route: ActivatedRoute, private charService :CharacterService){}

  character!: CharacterClass;

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const charId = Number(params.get('characterId'));
      console.log(charId)
      this.character = this.charService.loadCharacter(charId)!;
    });
  }
}
