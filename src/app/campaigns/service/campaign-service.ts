import { Injectable } from '@angular/core';
import { CampaignClass } from '../class/campaign-class';
import { CharacterClass } from '../../characters/class/character-class';
import { TxtModuleClass } from '../../txtModule/class/txt-module-class';
import { CombatModuleClass } from '../../combatModule/class/combat-module-class';

@Injectable({
  providedIn: 'root'
})

export class CampaignService {
  public campaignsList: CampaignClass[] = [];

  constructor(){
    this.loadFromLocalStorage()
  }

  addToList(campaign:CampaignClass){
    this.campaignsList.push(campaign);
    this.saveOnLocalStorage();
  }

  deleteCampaign(id:Number){
    const index = this.campaignsList.findIndex(campaign => campaign.id === id);
    if (index !== -1) {
      this.campaignsList.splice(index, 1);
      let n1 = 1;
      this.campaignsList.forEach(element => {
        element.id= n1;
        n1++;
      });
    }
    this.saveOnLocalStorage();
  }

  saveOnLocalStorage() {
    localStorage.setItem('campaigns', JSON.stringify(this.campaignsList));
    window.location.reload();
  }

  loadFromLocalStorage() {
    const dataCamp = localStorage.getItem('campaigns');
    if (dataCamp) {
      const parsedCamp = JSON.parse(dataCamp);
      this.campaignsList = parsedCamp.map((obj: any) => 
        new CampaignClass(obj.id, obj.name, obj.system, obj.txtModules, obj.combatModules, obj.characters, obj.numberOfSessions, new Date(obj.date))
      );
    }
  }

  getNextId(): number {
    return this.campaignsList.length + 1;
  }

  getCampaign(id:number){
    return this.campaignsList.find(c => c.id === id);
  }

  getCampaignList(){
    return this.campaignsList;
  }

  addCharacter(id: number, character: CharacterClass) {
    const campaign = this.getCampaign(id)
    if (campaign) {
      campaign.addCharacter(character);
    }
    this.saveOnLocalStorage();
  }

  addTxtModule(id: number, txt: TxtModuleClass) {
    const campaign = this.getCampaign(id)
    if (campaign) {
      campaign.addTxtModule(txt);
    }
    this.saveOnLocalStorage();
  }

  getTxtModuleList(){
    return this.campaignsList;
  }

  getTxtModuleId(id: number){
    const campaign = this.getCampaign(id)
    if (campaign) {
      return campaign.txtModules.length + 1;
    }
    return 0
  }

  addCombatModule(id: number, combat: CombatModuleClass) {
    const campaign = this.getCampaign(id)
    if (campaign) {
      campaign.addCombatModule(combat);
    }
    this.saveOnLocalStorage();
  }


  saveCampaignOnSessionStorage(campaign:CampaignClass){
    sessionStorage.setItem('campaign', JSON.stringify(campaign));
  }
  loadCampaignFromSessionStorage(){
    const storedCampaign = sessionStorage.getItem('campaign');
    if (storedCampaign) {
      return JSON.parse(storedCampaign);
    }
  }
}
