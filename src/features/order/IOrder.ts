import CartItem from "../../interfaces/ICartItem";

export default interface IOrder {
    orderId: string;
    restaurantName: string;
    customerId: string;
    customer: string;
    orderType: string;
    orderItems: CartItem[];
    paymentMethod: string;
    orderDate: string;
    orderStatus: string;
    redirectUrl?: string;
    branchId: string;
    isPaid: boolean;
    orderNumber?: string;
    tableNumber?: number;
}