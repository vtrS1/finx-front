import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModaAddProfileComponent } from './moda-add-profile.component';

describe('ModaAddProfileComponent', () => {
  let component: ModaAddProfileComponent;
  let fixture: ComponentFixture<ModaAddProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModaAddProfileComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ModaAddProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
