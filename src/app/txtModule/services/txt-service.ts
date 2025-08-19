import { Injectable } from '@angular/core';
import { CampaignService } from '../../campaigns/service/campaign-service';
import { TxtModuleClass } from '../class/txt-module-class';
import { CampaignClass } from '../../campaigns/class/campaign-class';

@Injectable({
  providedIn: 'root'
})
export class TxtService {
  constructor(private campaignService: CampaignService) {}
  campaign!:CampaignClass;
  text!:TxtModuleClass;
  loadTxt(id:number){
    this.campaign = this.campaignService.loadCampaignFromSessionStorage();
    if (!this.campaign) {
      console.error('No hay campaña en sessionStorage');
    }
    const foundTxt = this.campaign.txtModules.find((txt: TxtModuleClass) => txt.id === id);
    if (foundTxt) {
      this.text = foundTxt;
    } else {
      console.error('Texto no encontrado');
    }
  }
  getTxt(){
    return this.text
  }
  addText(text:string){
    this.text.text = text;
    const foundTxt = this.campaignService.campaignsList
      .find((camp: CampaignClass) => camp.id === this.campaign.id)
      ?.txtModules.find((txt: TxtModuleClass) => txt.id === this.text.id);

    if (foundTxt) {
      foundTxt.text = text; // Aquí ya puedes asignar sin problemas
      this.campaignService.saveOnLocalStorage();
    }
    
  }
}

