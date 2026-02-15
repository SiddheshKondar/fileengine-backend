import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MergeComponent } from './merge.component';

describe('MergeComponent', () => {
  let component: MergeComponent;
  let fixture: ComponentFixture<MergeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MergeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MergeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
