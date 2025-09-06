import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Person } from '../../models/person';
import { Item } from '../../models/item';
import { Order, OrderCreate, OrderDetail, OrderDetailCreate } from '../../models/order';
import { PersonService } from '../../services/person.service';
import { ItemService } from '../../services/item.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-order-new',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './order-new.component.html',
  styleUrls: ['./order-new.component.css']
})
export class OrderNewComponent implements OnInit {

  persons: Person[] = [];
  items: Item[] = [];

  // selección
  personId = 0;
  itemId = 0;
  quantity = 1;

  // detalle en UI
  details: OrderDetail[] = [];

  // resultado
  lastOrder?: Order;
  loading = false;
  errorMsg = '';

  constructor(
    private personSvc: PersonService,
    private itemSvc: ItemService,
    private orderSvc: OrderService
  ) {}

  ngOnInit(): void {
    this.personSvc.getAll().subscribe({
      next: res => this.persons = res,
      error: () => this.errorMsg = 'No se pudieron cargar Personas.'
    });

    this.itemSvc.getAll().subscribe({
      next: res => this.items = res,
      error: () => this.errorMsg = 'No se pudieron cargar Ítems.'
    });
  }

  get grandTotal(): number {
    return this.details.reduce((s, d) => s + (d.total ?? 0), 0);
  }

  addDetail(): void {
    if (!this.itemId || this.quantity <= 0) return;
    const it = this.items.find(i => i.id === this.itemId);
    if (!it) return;

    const idx = this.details.findIndex(d => d.itemId === it.id);
    if (idx >= 0) {
      this.details[idx].quantity += this.quantity;
      this.details[idx].total = this.details[idx].quantity * this.details[idx].price;
    } else {
      const row = new OrderDetail();
      row.itemId = it.id;
      row.itemName = it.name;
      row.price = it.price;
      row.quantity = this.quantity;
      row.total = it.price * this.quantity;
      this.details.push(row);
    }

    this.itemId = 0;
    this.quantity = 1;
  }

  removeDetail(i: number): void {
    this.details.splice(i, 1);
  }

  createOrder(): void {
    this.errorMsg = '';
    if (!this.personId || this.details.length === 0) {
      this.errorMsg = 'Seleccione una persona y agregue al menos un ítem.';
      return;
    }

    const payload = new OrderCreate();
    payload.personId = this.personId;
    payload.createdBy = 1;
    payload.details = this.details.map(d => {
      const od = new OrderDetailCreate();
      od.itemId = d.itemId;
      od.quantity = d.quantity;
      return od;
    });

    this.loading = true;
    this.orderSvc.create(payload).subscribe({
      next: (order) => {
        this.lastOrder = order;
        this.loading = false;
        // limpiar
        this.personId = 0;
        this.details = [];
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = 'No se pudo crear la orden.';
        console.error(err);
      }
    });
  }
}
