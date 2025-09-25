import CartItem from "../../interfaces/ICartItem";

export default interface IOrder {
    orderId: string;
    pharmacyName: string;
    customerId: string;
    customer: string;
    orderType: string;
    orderItems: CartItem[];
    paymentMethod: string;
    orderDate: string;
    orderStatus: string;
    redirectUrl?: string;
    branchId: string;
    totalAmount: number;
    isPaid: boolean;
    orderNumber?: string;
}