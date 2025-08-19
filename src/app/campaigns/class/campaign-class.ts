import { CharacterClass } from "../../characters/class/character-class";
import { CombatModuleClass } from "../../combatModule/class/combat-module-class";
import { TxtModuleClass } from "../../txtModule/class/txt-module-class";
import { CampaignInterface } from "../interface/campaign-interface";

export class CampaignClass implements CampaignInterface{
    constructor(
        public id: number,
        public name: string,
        public system: string,
        public txtModules: TxtModuleClass[] = [],
        public combatModules: CombatModuleClass[] = [],
        public characters: CharacterClass[] = [],
        public numberOfSessions: number = 0,
        public date: Date = new Date()
    ){ }
    addCharacter(character: CharacterClass){
        this.characters.push(character)
    }
    addTxtModule(txt: TxtModuleClass){
        this.txtModules.push(txt)
    }
    addCombatModule(combat: CombatModuleClass){
        this.combatModules.push(combat)
    }
    sessionCountIncrease(){
        this.numberOfSessions++;
    }
}
