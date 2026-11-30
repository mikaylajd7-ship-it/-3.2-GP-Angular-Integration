import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Item } from '../item';

@Component({
  selector: 'app-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.css']
})
export class ItemComponent {
  editable = false;

  @Input() item!: Item;
  @Output() remove = new EventEmitter<Item>();

  saveItem(description: string): void {
    const trimmedDescription = description.trim();
    if (!trimmedDescription) return;

    this.editable = false;
    this.item.description = trimmedDescription;
  }
}
