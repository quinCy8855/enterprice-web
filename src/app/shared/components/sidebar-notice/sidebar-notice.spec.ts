import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarNotice } from './sidebar-notice';

describe('SidebarNotice', () => {
  let component: SidebarNotice;
  let fixture: ComponentFixture<SidebarNotice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarNotice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SidebarNotice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
