import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LokasiPage } from './lokasi.page';

describe('LokasiPage', () => {
  let component: LokasiPage;
  let fixture: ComponentFixture<LokasiPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LokasiPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
