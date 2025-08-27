import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PButttonComponent } from './p-buttton.component';

describe('PButttonComponent', () => {
  let component: PButttonComponent;
  let fixture: ComponentFixture<PButttonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PButttonComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PButttonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
