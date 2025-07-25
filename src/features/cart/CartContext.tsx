import { createContext, useContext, useEffect, useState } from "react";
import CartItem from "../../interfaces/ICartItem";

class BranchCart {
    cartItems: CartItem[] = [];

    addToCart (item: CartItem) {
        const existingItemIndex = this.cartItems.findIndex(cartItem => cartItem.itemId === item.itemId);
        if (existingItemIndex > -1) {
            this.cartItems[existingItemIndex].quantity += item.quantity;
            this.cartItems[existingItemIndex].comment = item.comment;
        } else {
            this.cartItems.push(item);
        }
    }

    removeFromCart (itemId: string) {
        this.cartItems = this.cartItems.filter(item => item.itemId !== itemId);
        if (this.cartItems.length === 0) {
            this.cartItems = [];
        }
    }

    updateCartItem (itemId: string, quantity: number, comment?: string) {
        this.cartItems = this.cartItems.map(item =>
            item.itemId === itemId ? { ...item, quantity, comment: comment || item.comment } : item
        );
    }

    updateCartItemQuantity (itemId: string, quantity: number) {
        const item = this.cartItems.find(item => item.itemId === itemId);
        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(itemId);
                return;
            }

            item.quantity = quantity;
        }
    }

    lookForItem (itemId: string): CartItem | undefined {
        return this.cartItems.find(item => item.itemId === itemId);
    }

    clearCart () {
        this.cartItems = [];
    }
}

export interface CartContextType {
    carts: Record<string, BranchCart>;
    addToCart: (branchId: string, item: CartItem) => void;
    removeFromCart: (branchId: string, itemId: string) => void;
    updateCartItem: (branchId: string, itemId: string, quantity: number, comment?: string) => void;
    updateCartItemQuantity: (branchId: string, itemId: string, quantity: number) => void;
    lookForItem: (branchId: string, itemId: string) => CartItem | undefined;
    clearCart: (branchId: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {

    const loadCarts = (): Record<string, BranchCart> => {
        const raw = localStorage.getItem("carts");
        if (!raw) return {};

        const parsed = JSON.parse(raw);
        const reconstructed: Record<string, BranchCart> = {};

        for (const branchId in parsed) {
            const branchCart = new BranchCart();
            branchCart.cartItems = parsed[branchId].cartItems;
            reconstructed[branchId] = branchCart;
        }

        return reconstructed;
    };

    const [carts, setCarts] = useState<Record<string, BranchCart>>(loadCarts());

    useEffect(() => {
        localStorage.setItem("carts", JSON.stringify(carts));
    }, [carts]);

    const addToCart = (branchId: string, item: CartItem) => {
        setCarts(prevCarts => {
            const branchCart = prevCarts[branchId] || new BranchCart();
            branchCart.addToCart(item);
            return { ...prevCarts, [branchId]: branchCart };
        });
    }

    const removeFromCart = (branchId: string, itemId: string) => {
        setCarts(prevCarts => {
            const branchCart = prevCarts[branchId];
            if (branchCart) {
                branchCart.removeFromCart(itemId);
                if (branchCart.cartItems.length === 0) {
                    delete prevCarts[branchId];
                }
                return { ...prevCarts, [branchId]: branchCart };
            }
            return prevCarts;
        });
    }

    const updateCartItem = (branchId: string, itemId: string, quantity: number, comment?: string) => {
        setCarts(prevCarts => {
            const branchCart = prevCarts[branchId];
            if (branchCart) {
                branchCart.updateCartItem(itemId, quantity, comment);
                return { ...prevCarts, [branchId]: branchCart };
            }
            return prevCarts;
        });
    }

    const updateCartItemQuantity = (branchId: string, itemId: string, quantity: number) => {
        setCarts(prevCarts => {
            const branchCart = prevCarts[branchId];
            if (branchCart) {
                branchCart.updateCartItemQuantity(itemId, quantity);
                return { ...prevCarts, [branchId]: branchCart };
            }
            return prevCarts;
        });
    }

    const lookForItem = (branchId: string, itemId: string): CartItem | undefined => {
        const branchCart = carts[branchId];
        if (branchCart) {
            return branchCart.lookForItem(itemId);
        }
        return undefined;
    }

    const clearCart = (branchId: string) => {
        setCarts(prevCarts => {
            const branchCart = prevCarts[branchId];
            if (branchCart) {
                branchCart.clearCart();
                return { ...prevCarts, [branchId]: branchCart };
            }
            return prevCarts;
        });
    }

    return (
        <CartContext.Provider value={{ carts, addToCart, removeFromCart, updateCartItem, updateCartItemQuantity, lookForItem, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}