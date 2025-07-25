import IMenuItem from "../../interfaces/IMenuItem";

export default interface IOrder {
    orderId: string;
    restaurantName: string;
    customerId: string;
    customer: string;
    orderType: string;
    orderItems: IMenuItem[];
    paymentMethod: string;
    orderDate: string;
    orderStatus: string;
    paymentRedirectUrl?: string;
    branchId: string;
    isPaid: boolean;
    orderNumber?: string;
    tableNumber?: number;
}