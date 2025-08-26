import { Injectable } from '@angular/core';
import { CharacterClass } from "../class/character-class";
import { CampaignClass } from '../../campaigns/class/campaign-class';
import { CampaignService } from '../../campaigns/service/campaign-service';

@Injectable({
  providedIn: 'root'
})

export class CharacterService {
    private characterList: CharacterClass[] = [];
    constructor(private campaignService: CampaignService) {
        
    }
    campaign!:CampaignClass;  

    addToList(character:CharacterClass){
        this.characterList.push(character);
    }
    deleteCharacter(id:number){
        const index = this.characterList.findIndex(character => character.id === id);
        if (index !== -1) {
            this.characterList.splice(index, 1);
            let n1 = 1;
            this.characterList.forEach(element => {
                element.id= n1;
                n1++;
            });
        }
    }

    loadCharacter(id:number){
        this.campaign = this.campaignService.loadCampaignFromSessionStorage();
        console.log(this.campaign);
        if (!this.campaign) {
          console.error('No hay campaña en sessionStorage');
        }
        const char = this.campaign.characters.find((char: CharacterClass) => char.id === id);
        if (!char) {
            console.error(`No se encontró personaje con id ${id}`);
            return undefined;
        }
        console.log(char)
        return char;
    }
    saveOnLocalStorage() {
        localStorage.setItem('characters', JSON.stringify(this.characterList));
    }
    loadFromLocalStorage() {
        const dataChar = localStorage.getItem('characters');
        if (dataChar) {
            const parsedCamp = JSON.parse(dataChar);
            this.characterList = parsedCamp.map((obj: any) => 
            new CharacterClass(obj.id, obj.name, obj.str, obj.dec, obj.con, obj.int, obj.sab, obj.cha)
            );
        }
    }
    getNextId(): number {
        return this.characterList.length + 1;
    }
    getCharacterList(){
        return this.characterList
    }
    getCharacter(id:number){
        return this.characterList.find(c => c.id === id);
    }
}
