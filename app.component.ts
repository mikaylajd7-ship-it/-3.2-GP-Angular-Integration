import { Component } from '@angular/core';
import { Item } from './item';

type ItemFilter = 'all' | 'active' | 'done';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'todo';
  newItemDescription = '';
  filter: ItemFilter = 'all';

  allItems: Item[] = [
    { description: 'eat', done: true },
    { description: 'sleep', done: false },
    { description: 'play', done: false },
    { description: 'laugh', done: false }
  ];

  get items(): Item[] {
    if (this.filter === 'done') {
      return this.allItems.filter((item) => item.done);
    }

    if (this.filter === 'active') {
      return this.allItems.filter((item) => !item.done);
    }

    return this.allItems;
  }

  get remainingCount(): number {
    return this.allItems.filter((item) => !item.done).length;
  }

  get hasCompletedItems(): boolean {
    return this.allItems.some((item) => item.done);
  }

  addItem(description: string = this.newItemDescription): void {
    const trimmedDescription = description.trim();

    if (!trimmedDescription) {
      return;
    }

    this.allItems.unshift({
      description: trimmedDescription,
      done: false
    });

    this.newItemDescription = '';
    this.filter = 'all';
  }

  remove(item: Item): void {
    const index = this.allItems.indexOf(item);

    if (index !== -1) {
      this.allItems.splice(index, 1);
    }
  }

  setFilter(filter: ItemFilter): void {
    this.filter = filter;
  }

  clearCompleted(): void {
    this.allItems = this.allItems.filter((item) => !item.done);
  }
}
