import { useNavigate, useParams } from "react-router-dom";
import { useCart } from "./CartContext";
import { useEffect, useState } from "react";
import CartItem from "../../interfaces/ICartItem";

export default function PharmacyCartOverlay() {

    const { pharmacyId } = useParams();
    const { carts } = useCart();
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    const navigateToCart = useNavigate();

    if (!pharmacyId) {
        return <div>Error: pharmacy ID is missing.</div>;
    }

    useEffect(() => {
        if (pharmacyId) {
            const items = carts[pharmacyId]?.cartItems || [];
            setCartItems(items);
        }
    }, [pharmacyId, carts]);

    if (cartItems.length > 0) {
        return (
            <div className="fixed bottom-0 m-2 rounded-md text-white left-0 right-0 bg-primary p-4 shadow-lg">
                <button onClick={() => navigateToCart(`/cart/${pharmacyId}`)}>
                    View Cart ({cartItems.length} items)
                </button>
            </div>
        );
    }

    return null;
    

}