import { useNavigate, useParams } from "react-router-dom";
import { useCart } from "./CartContext";
import { useEffect, useState } from "react";
import CartItem from "../../interfaces/ICartItem";

export default function BranchCartOverlay() {

    const { branchId } = useParams();
    const { carts } = useCart();
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    const navigateToCart = useNavigate();

    if (!branchId) {
        return <div>Error: Branch ID is missing.</div>;
    }

    useEffect(() => {
        if (branchId) {
            const items = carts[branchId]?.cartItems || [];
            setCartItems(items);
        }
    }, [branchId, carts]);

    if (cartItems.length > 0) {
        return (
            <div className="fixed bottom-0 m-2 rounded-md text-white left-0 right-0 bg-primary p-4 shadow-lg">
                <button onClick={() => navigateToCart(`/cart/${branchId}`)}>
                    View Cart ({cartItems.length} items)
                </button>
            </div>
        );
    }

    return null;
    

}