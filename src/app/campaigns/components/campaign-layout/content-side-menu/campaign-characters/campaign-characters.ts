import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CharacterService } from '../../../../../characters/service/character-service';  
import { CampaignService } from '../../../../service/campaign-service';  
@Component({
  selector: 'app-campaign-characters',
  imports: [CommonModule,RouterLink],
  templateUrl: './campaign-characters.html',
  styleUrl: './campaign-characters.scss'
})
export class CampaignCharacters {
  campaign: any;
  characterList: any[] = [];
  constructor(private serviceChar: CharacterService, private serviceCamp: CampaignService) {
    this.serviceChar.loadFromLocalStorage();
  }
  ngOnInit(){
  this.campaign = this.serviceCamp.loadCampaignFromSessionStorage();
    this.characterList = this.campaign?.characters || [];
  }
}
