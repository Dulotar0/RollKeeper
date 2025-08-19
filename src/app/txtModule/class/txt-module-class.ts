import { TxtModuleInterface } from "../interface/txt-module-interface";

export class TxtModuleClass implements TxtModuleInterface  {
    constructor(
        public campaignId:number,
        public id:number,
        public txtName:string,
        public text:string =''
    ){
    }
}
