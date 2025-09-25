import { useNavigate, useParams } from "react-router-dom"
import api, { setAuthToken } from "../../utils/api";
import { useCart } from "../cart/CartContext";
import OrderPlacement from "./OrderPlacement";
import { useAuth } from "../auth/AuthContext";
import IOrder from "./IOrder";
import { useEffect, useState } from "react";
import { useJsApiLoader } from "@react-google-maps/api";

enum OrderType {
    TakeAway = 1,
    Delivery = 2
}

interface ICheckoutFormProps {
    orderType: { value: string };
    tables?: { value: number };
    customerName: { value: string };
    customerPhone: { value: string };
    paymentMethod: { value: string };
}

export default function CheckoutForm() {

    const {pharmacyId} = useParams<{ pharmacyId: string }>();
    const { carts, clearCart } = useCart();
    const { user, token } = useAuth();
    const navigate = useNavigate();

    const [userLocation, setUserLocation] = useState<{ lat: number; lng: number, address: string } | null>(null);
    const [locationDenied, setLocationDenied] = useState(false);
    const [loadingLocation, setLoadingLocation] = useState(true);

    // Load Google Maps API
    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ""
    });

    const fetchUserLocation = () => {
        if (navigator.geolocation && isLoaded) {
            setLoadingLocation(true);
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    
                    // Use Google Maps Geocoder to get address
                    if (window.google && window.google.maps) {
                        const geocoder = new window.google.maps.Geocoder();
                        geocoder.geocode(
                            { location: { lat, lng } },
                            (results, status) => {
                                if (status === 'OK' && results && results[0]) {
                                    setUserLocation({
                                        lat,
                                        lng,
                                        address: results[0].formatted_address
                                    });
                                } else {
                                    // Fallback to coordinates if geocoding fails
                                    setUserLocation({
                                        lat,
                                        lng,
                                        address: ""
                                    });
                                }
                                setLoadingLocation(false);
                            }
                        );
                    } else {
                        // Fallback if Google Maps is not loaded
                        setUserLocation({
                            lat,
                            lng,
                            address: ""
                        });
                        setLoadingLocation(false);
                    }
                },
                () => {
                    setLocationDenied(true);
                    setLoadingLocation(false);
                }
            );
        }
    };

    useEffect(()=>{
        if (isLoaded) {
            fetchUserLocation();
        }
    }, [pharmacyId, isLoaded])

    if (loadingLocation) {
        return (
            <div className="bg-white rounded-lg shadow-md p-4 text-center mb-6">
                <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <p className="text-gray-700">Getting your location and address...</p>
                </div>
            </div>
        );
    }

    if (locationDenied) {
        return (
            <div className="bg-white rounded-lg shadow-md p-4 text-center mb-6">
                <p className="text-gray-700">
                    Location access is a must please allow location access for this website.
                </p>
            </div>
        );
    }

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (!userLocation) {
            console.error("User location is missing in handleSubmit");
            return;
        }

        if (!pharmacyId) {
            console.error("Pharmacy ID is missing in handleSubmit");
            return;
        }

        if (!user) {
            console.error("User is missing in handleSubmit");
            return;
        }

        const formProps = event.target as typeof event.target & ICheckoutFormProps;

        const orderPlacement = new OrderPlacement({
            pharmacyId,
            customerId:user.id,
            customerName: formProps.customerName.value,
            customerPhone: formProps.customerPhone.value,
            items: carts[pharmacyId].cartItems.map(item => ({
                itemId: item.item.id,
                quantity: item.quantity,
                price: item.item.price
            })),
            paymentMethod: formProps.paymentMethod.value,
            orderType: parseInt(formProps.orderType.value),
            latitude: userLocation?.lat ?? 0,
            longitude: userLocation?.lng ?? 0,
            deliveryDetails: {
                latitude: userLocation.lat,
                longitude: userLocation.lng,
                address: userLocation.address
            }
        });

        console.log("Placing order with details:", orderPlacement);

        try {
            setAuthToken(token!);
            const response = await api.post("/Order", Object.assign({}, orderPlacement));
            if (response.status === 201) {
                console.log("Order placed successfully:", response.data);

                const order = response.data as IOrder;

                if (formProps.paymentMethod.value !== "cash" && order.redirectUrl) {
                    window.location.href = order.redirectUrl;
                } else{
                    navigate(`/orders/${order.orderId}`, { replace: true });
                }

                clearCart(pharmacyId);
            }
        } catch (error) {
            console.error("Error placing order:", error);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Order Type Section */}
            <div className="bg-bg-card rounded-xl border border-border-light shadow-shadow-md p-6">
                <h2 className="text-xl font-bold text-text-primary mb-4 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-color-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                    </svg>
                    Order Type
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    {/* Take Away */}
                    <label className="relative cursor-pointer">
                        <input 
                            type="radio" 
                            name="orderType" 
                            value={OrderType.TakeAway}
                            id="takeAway"
                            defaultChecked
                            className="sr-only peer"
                        />
                        <div className="flex items-center p-4 border-2 border-border-light rounded-lg bg-bg-secondary peer-checked:border-color-primary peer-checked:bg-primary peer-checked:text-text-white transition-all duration-200 hover:border-border-medium">
                            <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                            </svg>
                            <div>
                                <div className="font-semibold">Take Away</div>
                                <div className="text-sm opacity-80">Pick up your order</div>
                            </div>
                        </div>
                    </label>

                    {/* Delivery */}
                    <label className="relative cursor-pointer">
                        <input 
                            type="radio" 
                            name="orderType" 
                            id="delivery" 
                            className="sr-only peer"
                            value={OrderType.Delivery}
                        />
                        <div className="flex items-center p-4 border-2 border-border-light rounded-lg bg-bg-secondary peer-checked:border-color-primary peer-checked:bg-primary peer-checked:text-text-white transition-all duration-200 hover:border-border-medium">
                            <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                                <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707L16 7.586A1 1 0 0015.414 7H14z" />
                            </svg>
                            <div>
                                <div className="font-semibold">Delivery</div>
                                <div className="text-sm opacity-80">Delivered to you</div>
                            </div>
                        </div>
                    </label>
                </div>
            </div>

            {/* Customer Details Section */}
            <div className="bg-bg-card rounded-xl border border-border-light shadow-shadow-md p-6">
                <h2 className="text-xl font-bold text-text-primary mb-4 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-color-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                    Customer Details
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="customerName" className="block text-sm font-medium text-text-primary mb-2">
                            Full Name *
                        </label>
                        <input 
                            type="text" 
                            id="customerName" 
                            name="customerName" 
                            required
                            className="w-full px-4 py-3 border border-border-light rounded-lg bg-bg-secondary text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-color-primary focus:border-transparent transition-all duration-200"
                            placeholder="Enter your full name"
                        />
                    </div>

                    <div>
                        <label htmlFor="customerPhone" className="block text-sm font-medium text-text-primary mb-2">
                            Phone Number *
                        </label>
                        <input 
                            type="tel" 
                            id="customerPhone" 
                            name="customerPhone" 
                            required
                            className="w-full px-4 py-3 border border-border-light rounded-lg bg-bg-secondary text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-color-primary focus:border-transparent transition-all duration-200"
                            placeholder="Enter your phone number"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label htmlFor="customerAddress" className="block text-sm font-medium text-text-primary mb-2">
                            Address {userLocation?.address ? "" : "*"}
                        </label>
                        <input
                            type="text"
                            id="customerAddress"
                            name="customerAddress"
                            required={!userLocation?.address}
                            className="w-full px-4 py-3 border border-border-light rounded-lg bg-bg-secondary text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-color-primary focus:border-transparent transition-all duration-200"
                            placeholder={userLocation?.address || "Enter your address"}
                            value={userLocation?.address || ""}
                            onChange={(e) => setUserLocation(prev => prev ? { ...prev, address: e.target.value } : null)}
                        />
                    </div>

                </div>
            </div>

            {/* Payment Method Section */}
            <div className="bg-bg-card rounded-xl border border-border-light shadow-shadow-md p-6">
                <h2 className="text-xl font-bold text-text-primary mb-4 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-color-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                        <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                    </svg>
                    Payment Method
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Cash */}
                    <label className="relative cursor-pointer">
                        <input 
                            type="radio" 
                            name="paymentMethod" 
                            value="cash" 
                            id="cash" 
                            defaultChecked
                            className="sr-only peer"
                        />
                        <div className="flex items-center p-4 border-2 border-border-light rounded-lg bg-bg-secondary peer-checked:border-color-primary peer-checked:bg-primary peer-checked:text-text-white transition-all duration-200 hover:border-border-medium">
                            <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v8H4V6z" />
                                <path d="M10 9a1 1 0 100-2 1 1 0 000 2zm0 2a3 3 0 100-6 3 3 0 000 6z" />
                            </svg>
                            <div>
                                <div className="font-semibold">Cash</div>
                                <div className="text-sm opacity-80">Pay with cash</div>
                            </div>
                        </div>
                    </label>

                    {/* Card */}
                    <label className="relative cursor-pointer">
                        <input 
                            type="radio" 
                            name="paymentMethod" 
                            value="card" 
                            id="card"
                            className="sr-only peer"
                        />
                        <div className="flex items-center p-4 border-2 border-border-light rounded-lg bg-bg-secondary peer-checked:border-color-primary peer-checked:bg-primary peer-checked:text-text-white transition-all duration-200 hover:border-border-medium">
                            <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                                <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                            </svg>
                            <div>
                                <div className="font-semibold">Card</div>
                                <div className="text-sm opacity-80">Pay with credit/debit card</div>
                            </div>
                        </div>
                    </label>
                </div>
            </div>

            {/* Submit Button */}
            <div className="bg-bg-card rounded-xl border border-border-light shadow-shadow-md p-6">
                <button 
                    type="submit"
                    className="w-full bg-primary text-text-white py-4 rounded-lg font-semibold text-lg hover:bg-color-primary-light transition-all duration-200 shadow-lg flex items-center justify-center"
                >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Place Order
                </button>
            </div>
        </form>
    )

}