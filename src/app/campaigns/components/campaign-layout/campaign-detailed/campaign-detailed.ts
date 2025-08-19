import { Component,Input } from '@angular/core';
import { ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';


import { CampaignClass } from '../../../class/campaign-class';
import { CampaignService } from '../../../service/campaign-service'; 
import { CampaignCharacters } from '../content-side-menu/campaign-characters/campaign-characters'; 
import { CharacterService } from '../../../../characters/service/character-service'; 
import { TxtModuleClass } from '../../../../txtModule/class/txt-module-class'; 

@Component({
  selector: 'app-campaign-detailed',
  imports: [CommonModule,FormsModule],
  templateUrl: './campaign-detailed.html',
  styleUrl: './campaign-detailed.scss'
})
export class CampaignDetailed {
  txtName!: string;
  campaign!: CampaignClass;

  @ViewChild(CampaignCharacters) campaignCharacters!: CampaignCharacters;
  id = 0;
  constructor(
    private route: ActivatedRoute,
    private campaignService: CampaignService,
    private characterService: CharacterService,
    
  ) {}
  ngOnInit() {
    const campaignId = Number(this.route.snapshot.paramMap.get('id'));
    const c = this.campaignService.getCampaign(campaignId);
    if (!c) {
      throw new Error(`Campaign with id ${campaignId} not found`);
    }
    this.campaign = c;
  }

  addCharacter(){
    const char = this.characterService.getCharacter(this.id);
    if (char) {
      this.campaignService.addCharacter(this.campaign.id,char);
    } else {
      console.error(`Character with id ${this.id} not found.`);
    }
  }
  addTxt(){
    let newTxt = new TxtModuleClass(this.campaign.id,this.campaignService.getTxtModuleId(this.campaign.id),this.txtName)
    this.campaignService.addTxtModule(this.campaign.id,newTxt);
  }
}
