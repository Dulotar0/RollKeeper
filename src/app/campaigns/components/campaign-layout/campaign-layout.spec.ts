import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignLayout } from './campaign-layout';

describe('CampaignLayout', () => {
  let component: CampaignLayout;
  let fixture: ComponentFixture<CampaignLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampaignLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignLayout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
