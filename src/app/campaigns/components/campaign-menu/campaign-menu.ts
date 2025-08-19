import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CampaignClass } from '../../class/campaign-class';
import { CampaignService } from '../../service/campaign-service';
import { CampaignList } from '../campaign-list/campaign-list'; 

@Component({
  selector: 'app-campaign-menu',
  imports: [CommonModule,FormsModule,CampaignList],
  templateUrl: './campaign-menu.html',
  styleUrl: './campaign-menu.scss'
})
export class CampaignMenu {
    constructor(private campaignServices: CampaignService) {
    this.campanya.id = this.campaignServices.getNextId();
  }

  campanya = {
    id: 0,
    name: '',
    system: '',
  };

  enviarFormulario() {
    if (this.campanya.name && this.campanya.system) {
      let newCampaign = new CampaignClass(
        this.campanya.id,
        this.campanya.name,
        this.campanya.system
      )
      this.campaignServices.addToList(newCampaign)
      window.location.reload();
    }  
  }
}
