import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignTxt } from './campaign-txt';

describe('CampaignTxt', () => {
  let component: CampaignTxt;
  let fixture: ComponentFixture<CampaignTxt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampaignTxt]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignTxt);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
