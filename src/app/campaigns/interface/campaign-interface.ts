import { CharacterInterface } from "../../characters/interface/character-interface";
import { CombatModuleInterface } from "../../combatModule/interface/combat-module-interface";
import { TxtModuleInterface } from "../../txtModule/interface/txt-module-interface";

export interface CampaignInterface {
    id: number;
    name: string;
    system: string;
    txtModules: TxtModuleInterface[];
    combatModules: CombatModuleInterface[];
    characters: CharacterInterface[];
    numberOfSessions: number;
    date: Date;
}
