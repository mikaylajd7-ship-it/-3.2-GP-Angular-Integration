import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ItemComponent } from './item.component';

describe('ItemComponent', () => {
  let component: ItemComponent;
  let fixture: ComponentFixture<ItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ItemComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ItemComponent);
    component = fixture.componentInstance;
    component.item = { description: 'sample', done: false };
    fixture.detectChanges();
  });

  it('creates the item component', () => {
    expect(component).toBeTruthy();
  });
});
