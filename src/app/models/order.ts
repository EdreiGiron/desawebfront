
export class OrderDetail {
    id?: number;
    itemId!: number;
    itemName?: string;
    price!: number;
    quantity!: number;
    total!: number;
}

export class Order {
    id?: number;
    number?: number;
    personId!: number;
    personName?: string;
    createdAt?: string;
    grandTotal?: number;
    details: OrderDetail[] = [];
}

export class OrderDetailCreate {
    itemId: number = 0;
    quantity: number = 1;
}

export class OrderCreate {
    personId: number = 0;
    createdBy?: number;
    details: OrderDetailCreate[] = [];
}
