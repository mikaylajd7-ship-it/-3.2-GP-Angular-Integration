import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Item } from '../item';

@Component({
  selector: 'app-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.css']
})
export class ItemComponent {
  @Input() item!: Item;
  @Output() remove = new EventEmitter<Item>();

  editable = false;
  editedDescription = '';

  startEdit(): void {
    this.editedDescription = this.item.description;
    this.editable = true;
  }

  saveItem(): void {
    const trimmedDescription = this.editedDescription.trim();

    if (!trimmedDescription) {
      return;
    }

    this.item.description = trimmedDescription;
    this.editable = false;
  }

  cancelEdit(): void {
    this.editedDescription = this.item.description;
    this.editable = false;
  }

  toggleDone(): void {
    this.item.done = !this.item.done;
  }
}
