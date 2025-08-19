import { Component, OnInit } from '@angular/core';
import { Input } from '@angular/core';
import { CampaignCharacters } from './campaign-characters/campaign-characters';
import { CampaignTxt } from './campaign-txt/campaign-txt';
import { CampaignClass } from '../../../class/campaign-class';
import { CampaignService } from '../../../service/campaign-service';

@Component({
  selector: 'app-content-side-menu',
  imports: [CampaignCharacters,CampaignTxt],
  templateUrl: './content-side-menu.html',
  styleUrl: './content-side-menu.scss'  
})
export class ContentSideMenu {
  campaign!: CampaignClass;
  onInit(){
    let service = new CampaignService();
    this.campaign = service.loadCampaignFromSessionStorage();
  }
}
