import { Routes } from '@angular/router';
import { PersonComponent } from './pages/person/person.component';
import { OrderNewComponent } from './pages/order-new/order-new.component';
export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'persons', component: PersonComponent },
    { path: 'orders', component: OrderNewComponent }
];
