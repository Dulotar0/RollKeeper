import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TxtService } from '../../services/txt-service';
import { TxtModuleClass } from '../../class/txt-module-class';
import { CampaignService } from '../../../campaigns/service/campaign-service';

@Component({
  selector: 'app-txt-detailed',
  imports: [FormsModule,CommonModule],
  templateUrl: './txt-detailed.html',
  styleUrl: './txt-detailed.scss'
})
export class TxtDetailed implements OnInit{
  txt!:TxtModuleClass;
  writtedText!:string;
  constructor(private txtService: TxtService, private campService:CampaignService, private route: ActivatedRoute){}
  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const txtId = Number(params.get('txtId'));
      this.txtService.loadTxt(txtId);
      this.txt = this.txtService.getTxt();
      this.writtedText = this.txt.text;
    });
  }
  enviarFormulario(){
    this.txtService.addText(this.writtedText)
  }
}
