export default class OrderPlacement {
    pharmacyId: string;
    customerId: string;
    customerName: string;
    customerPhone: string;
    items: { itemId: string; quantity: number, price: number }[];
    paymentMethod: string;
    orderType: number;
    latitude: number;
    longitude: number;
    deliveryDetails?: DeliveryDetails;

    constructor({
        pharmacyId,
        customerId,
        customerName,
        customerPhone,
        items,
        paymentMethod,
        orderType,
        latitude,
        longitude,
        deliveryDetails
    }: {
        pharmacyId: string,
        customerId: string,
        customerName: string,
        customerPhone: string,
        items: { itemId: string; quantity: number; price: number }[],
        paymentMethod: string,
        orderType: number,
        latitude: number,
        longitude: number,
        deliveryDetails?: DeliveryDetails
    }
    ) {

        if (orderType == 2 && !deliveryDetails) {
            throw new Error("Delivery details are required for delivery orders");
        }

        this.pharmacyId = pharmacyId;
        this.customerId = customerId;
        this.customerName = customerName;
        this.customerPhone = customerPhone;
        this.items = items;
        this.paymentMethod = paymentMethod;
        this.orderType = orderType;
        this.latitude = latitude;
        this.longitude = longitude;
        this.deliveryDetails = deliveryDetails;
    }
}

export interface DeliveryDetails {
    latitude: number;
    longitude: number;
    address: string;
}