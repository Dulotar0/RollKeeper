import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContentSideMenu } from './content-side-menu';

describe('ContentSideMenu', () => {
  let component: ContentSideMenu;
  let fixture: ComponentFixture<ContentSideMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentSideMenu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContentSideMenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
