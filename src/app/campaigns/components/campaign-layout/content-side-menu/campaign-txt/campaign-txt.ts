import { Component } from '@angular/core';
import { Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { CampaignService } from '../../../../service/campaign-service';
@Component({
  selector: 'app-campaign-txt',
  imports: [CommonModule,RouterLink],
  templateUrl: './campaign-txt.html',
  styleUrl: './campaign-txt.scss'
})
export class CampaignTxt {
  campaign: any;
  txtList: any[] = [];
  @Input() id!: number;
  constructor(private service: CampaignService) {
  }
  ngOnInit(){
    this.campaign = this.service.loadCampaignFromSessionStorage();
    this.txtList = this.campaign?.txtModules || [];
  }
}
