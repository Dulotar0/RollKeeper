import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignMenu } from './campaign-menu';

describe('CampaignMenu', () => {
  let component: CampaignMenu;
  let fixture: ComponentFixture<CampaignMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampaignMenu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignMenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
