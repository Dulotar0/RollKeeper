import { CharacterInterface } from "../interface/character-interface";

export class CharacterClass implements CharacterInterface{
    constructor(
        public id: number,
        public name: string,
        public STR: number,
        public DEX: number,
        public CON: number,
        public INT: number,
        public SAB: number,
        public CHA: number
    ){}
}
