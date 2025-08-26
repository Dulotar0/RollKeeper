import { Component, Input, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

import { ContentSideMenu } from './content-side-menu/content-side-menu';
import { CampaignService } from '../../service/campaign-service';
import { CharacterService } from '../../../characters/service/character-service';
import { CampaignClass } from '../../class/campaign-class';

@Component({
  selector: 'app-campaign-layout',
  imports: [RouterOutlet,ContentSideMenu],
  templateUrl: './campaign-layout.html',
  styleUrl: './campaign-layout.scss'
})
export class CampaignLayout implements OnInit {

  campaignId!: number;
  campaign!: CampaignClass;

  constructor(
    private route: ActivatedRoute,
    private campaignService: CampaignService,

    
  ) {}

  ngOnInit() {
    this.campaignId = Number(this.route.snapshot.paramMap.get('id')!);
    const result = this.campaignService.getCampaign(this.campaignId);
    if (result) {
      this.campaign = result
      this.campaignService.saveCampaignOnSessionStorage(this.campaign);
      
    } else {
      // Manejo de error, redirección o mensaje al usuario
      console.error('Campaña no encontrada');
    }
  }
}
