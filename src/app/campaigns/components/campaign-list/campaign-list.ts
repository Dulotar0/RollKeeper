import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CampaignService } from '../../service/campaign-service';
import { CampaignClass } from '../../class/campaign-class';

@Component({
  selector: 'app-campaign-list',
  imports: [CommonModule,RouterLink],
  templateUrl: './campaign-list.html',
  styleUrl: './campaign-list.scss'
})
export class CampaignList {
  campaignsList: CampaignClass[] = [];

  constructor(private service: CampaignService) {
    this.service.loadFromLocalStorage(); // Llama al método del servicio
    this.campaignsList = this.service.getCampaignList(); // Obtiene los datos
  }
  deleteCampaign(id:number, event: MouseEvent){
    event.stopPropagation();  
    this.service.deleteCampaign(id);
  }
}
