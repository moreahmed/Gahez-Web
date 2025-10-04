import { useCart } from "../cart/CartContext";
import { Icon } from "@iconify/react";

interface OrderSummaryProps {
    pharmacyId?: string;
}

export default function OrderSummary({ pharmacyId }: OrderSummaryProps) {
    const { carts, removeFromCart, updateCartItemQuantity } = useCart();

    const currentCart = pharmacyId ? carts[pharmacyId] : null;
    const cartItems = currentCart?.cartItems || [];

    const calculateTotal = () => {
        return cartItems.reduce((total: number, item: any) => total + (item.item.price * item.quantity), 0);
    };

    const calculateItemsCount = () => {
        return cartItems.reduce((total: number, item: any) => total + item.quantity, 0);
    };

    return (
        <div className="bg-bg-card rounded-lg border border-border-light shadow-sm p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-text-primary">Order Summary</h2>
                <span className="text-sm text-text-secondary px-2 py-1 bg-bg-secondary rounded-md">
                    {calculateItemsCount()} {calculateItemsCount() === 1 ? 'item' : 'items'}
                </span>
            </div>
            
            {cartItems.length === 0 ? (
                <div className="text-center py-8">
                    <Icon icon="mdi:cart-off" className="w-12 h-12 text-text-secondary mx-auto mb-3" />
                    <p className="text-text-secondary mb-4 text-sm">Your cart is empty</p>
                    <button 
                        onClick={() => window.history.back()}
                        className="px-4 py-2 bg-color-primary text-white rounded-lg hover:bg-opacity-90 transition-colors text-sm"
                    >
                        Continue Shopping
                    </button>
                </div>
            ) : (
                <>
                    {/* Cart Items - Simplified */}
                    <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                        {cartItems.map((item: any) => (
                            <div key={item.itemId} className="flex items-start space-x-3 p-3 rounded-lg border border-border-light">
                                <img 
                                    src={item.item.image || '/placeholder-image.jpg'} 
                                    alt={item.item.name}
                                    className="w-12 h-12 object-cover rounded-md flex-shrink-0"
                                />
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-medium text-text-primary text-sm truncate">{item.item.name}</h3>
                                    <div className="flex items-center justify-between mt-1">
                                        <span className="text-xs text-text-secondary">${item.item.price?.toFixed(2)} each</span>
                                        <div className="flex items-center space-x-1">
                                            <button
                                                onClick={() => pharmacyId && updateCartItemQuantity(pharmacyId, item.itemId, Math.max(1, item.quantity - 1))}
                                                className="w-6 h-6 rounded border border-border-light flex items-center justify-center hover:bg-bg-secondary text-xs"
                                            >
                                                <Icon icon="mdi:minus" className="w-3 h-3" />
                                            </button>
                                            <span className="text-xs font-medium text-text-primary w-6 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => pharmacyId && updateCartItemQuantity(pharmacyId, item.itemId, item.quantity + 1)}
                                                className="w-6 h-6 rounded border border-border-light flex items-center justify-center hover:bg-bg-secondary text-xs"
                                            >
                                                <Icon icon="mdi:plus" className="w-3 h-3" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between mt-1">
                                        <span className="text-sm font-medium text-text-primary">
                                            ${(item.item.price * item.quantity).toFixed(2)}
                                        </span>
                                        <button
                                            onClick={() => pharmacyId && removeFromCart(pharmacyId, item.itemId)}
                                            className="text-error hover:text-error-dark text-xs"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    {/* Order Totals */}
                    <div className="border-t border-border-light pt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-text-secondary">Subtotal</span>
                            <span className="text-text-primary">${calculateTotal().toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-text-secondary">Delivery Fee</span>
                            <span className="text-text-primary">$5.00</span>
                        </div>
                        <div className="flex justify-between text-lg font-semibold border-t border-border-light pt-2">
                            <span className="text-text-primary">Total</span>
                            <span className="text-text-primary">${(calculateTotal() + 5).toFixed(2)}</span>
                        </div>
                        
                        <button 
                            onClick={() => window.history.back()}
                            className="w-full mt-4 px-4 py-2 border border-border-light text-text-secondary rounded-lg hover:bg-bg-secondary transition-colors text-sm"
                        >
                            Continue Shopping
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}