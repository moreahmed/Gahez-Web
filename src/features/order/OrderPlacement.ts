export default class OrderPlacement {
    branchId: string;
    customerId: string;
    items: { itemId: string; quantity: number, price: number }[];
    paymentMethod: string;
    orderType: number;
    tableNumber?: number;
    latitude?: number;
    longitude?: number;

    constructor(
        branchId: string,
        customerId: string,
        items: { itemId: string; quantity: number; price: number; customizations: any[] }[],
        paymentMethod: string,
        orderType: number,
        latitude: number,
        longitude: number,
        tableNumber?: number,
    ) {
        this.branchId = branchId;
        this.customerId = customerId;
        this.items = items;
        this.paymentMethod = paymentMethod;
        this.orderType = orderType;
        this.latitude = latitude;
        this.longitude = longitude;
        this.tableNumber = tableNumber;
    }
}