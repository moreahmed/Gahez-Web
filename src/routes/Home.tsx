import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useState, useEffect } from "react";
import { useAuth } from "../features/auth/AuthContext";
import { useCart } from "../features/cart/CartContext";
import IOrder from "../features/order/IOrder";
import api, { setAuthToken } from "../utils/api";
import UserProfile from "../features/auth/UserProfile";
import { PHARMACY_ID } from "../data/PHARMACY";
import ICategory from "../interfaces/ICategory";

export default function Home(){
    const { user, token, isAuthenticated } = useAuth();
    const { carts } = useCart();
    const [activeOrders, setActiveOrders] = useState<IOrder[]>([]);
    const [recentOrders, setRecentOrders] = useState<IOrder[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'categories'>('orders');
    const [mainCategories, setMainCategories] = useState<ICategory[]>([]);

    const getTotalCartItems = () => {
        return Object.values(carts).reduce((total, branchCart) => {
            return total + branchCart.cartItems.reduce((branchTotal, item) => branchTotal + item.quantity, 0);
        }, 0);
    };

    const fetchMainCategories = async () => {
        try {
            const response = await api.get('/Pharmacy/main-categories/' + PHARMACY_ID);
            if (response.status === 200) {
                setMainCategories(response.data);
            }
        } catch (error) {
            console.error("Error fetching main categories:", error);
        }
    };

    useEffect(()=>{
        fetchMainCategories();
    }, [])

    useEffect(() => {
        if (isAuthenticated()) {
            fetchUserOrders();
        } else {
            setLoading(false);
        }
    }, [isAuthenticated, user, token]);

    useEffect(() => {
    }, [activeTab]);

    const fetchUserOrders = async () => {
        try {
            setAuthToken(token!);
            const response = await api.get('/Order/customer');
            if (response.status === 200) {
                const orders = response.data as IOrder[];
                
                // Separate active orders (Ready/Queued) from completed ones
                const active = orders.filter(order => 
                    order.orderStatus === "Ready" || order.orderStatus === "Queued"
                );
                const recent = orders.slice(0, 3); // Last 3 orders
                
                setActiveOrders(active);
                setRecentOrders(recent);
            }
        } catch (error) {
            console.error("Error fetching orders:", error);
        } finally {
            setLoading(false);
        }
    };



    return (
        <div className="min-h-screen bg-bg-secondary">
            {/* Header */}
            <header className="bg-bg-card border-b border-border-light shadow-shadow-sm">
                <div className="max-w-6xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center"> 
                            <div className="w-10 h-10 mr-3">
                                <img src="/logo.png" alt="MediStore Logo" className="w-full h-full object-contain" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-color-primary font-heading">Green City Med</h1>
                                <p className="text-xs text-text-muted">Welcome back, {user?.email.split('@')[0]}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-6xl mx-auto px-4 py-6">
                
                {/* Welcome Section */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-text-primary font-heading mb-2">
                        Good {getTimeOfDay()}{isAuthenticated() && user ? `, ${user.email.split('@')[0]}!` : '!' }
                    </h1>
                    <p className="text-text-secondary">
                        Welcome to Green City Med. {isAuthenticated() ? "Here's what's happening with your medication orders" : "Sign in to view your orders and profile."}
                    </p>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-col sm:flex-row items-center gap-2 mb-8">
                    <Link 
                        to={`cart/${PHARMACY_ID}`} 
                        className="relative flex items-center justify-center px-6 py-3 bg-bg-card border-2 border-border-light text-text-primary rounded-lg hover:bg-primary hover:text-white hover:border-primary transition-all duration-200 w-full sm:w-auto"
                        title="View Cart"
                    >
                        <Icon icon="mdi:cart" className="w-5 h-5 mr-2" />
                        View Cart
                        {getTotalCartItems() > 0 && (
                            <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
                                {getTotalCartItems()}
                            </span>
                        )}
                    </Link>
                </div>

                {/* Active Orders Alert */}
                {isAuthenticated() && activeOrders.length > 0 && (
                    <div className="mb-6">
                        <div className="bg-gradient-to-r from-primary to-primary-light rounded-xl p-6 text-white">
                            <div className="flex flex-col items-center justify-between gap-2">
                                <div>
                                    <h2 className="text-lg font-bold mb-1">
                                        You have {activeOrders.length} active order{activeOrders.length > 1 ? 's' : ''}
                                    </h2>
                                    <p className="text-white opacity-90">
                                        {activeOrders.filter(o => o.orderStatus === "Ready").length > 0 
                                            ? "Some orders are ready for pickup!" 
                                            : "Your orders are being prepared"
                                        }
                                    </p>
                                </div>
                                <Link 
                                    to="/orders" 
                                    className="bg-white text-primary px-4 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200 text-sm"
                                >
                                    View Orders
                                </Link>
                            </div>
                        </div>
                    </div>
                )}

                {/* Tab Navigation */}
                <div className="flex space-x-1 bg-bg-card rounded-xl border border-border-light p-1 mb-6 overflow-hidden">
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`flex-1 flex items-center justify-center px-2 sm:px-4 py-3 rounded-lg font-medium text-xs sm:text-sm transition-all duration-200 min-w-0 ${
                            activeTab === 'orders'
                                ? 'bg-primary text-white shadow-sm'
                                : 'text-text-secondary hover:text-primary hover:bg-bg-secondary'
                        }`}
                    >
                        <Icon icon="icon-park-solid:medicine-bottle" className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-2 flex-shrink-0" />
                        <span className="hidden sm:inline ml-1 truncate">My Orders</span>
                        <span className="sm:hidden ml-1 truncate">Orders</span>
                    </button>

                    {/* Get main categories */}
                    <button onClick={() => setActiveTab('categories')} className={`flex-1 flex items-center justify-center px-2 sm:px-4 py-3 rounded-lg font-medium text-xs sm:text-sm transition-all duration-200 min-w-0 ${activeTab === 'categories' ? 'bg-primary text-white shadow-sm' : 'text-text-secondary hover:text-primary hover:bg-bg-secondary'}`}>
                        <Icon icon="streamline-ultimate:medicine-search-4-bold" className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-2 flex-shrink-0" />
                        <span className="hidden sm:inline ml-1 truncate">Categories</span>
                        <span className="sm:hidden ml-1 truncate">Items</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('profile')}
                        className={`flex-1 flex items-center justify-center px-2 sm:px-4 py-3 rounded-lg font-medium text-xs sm:text-sm transition-all duration-200 min-w-0 ${
                            activeTab === 'profile'
                                ? 'bg-primary text-white shadow-sm'
                                : 'text-text-secondary hover:text-primary hover:bg-bg-secondary'
                        }`}
                    >
                        <Icon icon="mdi:account" className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-2 flex-shrink-0" />
                        <span className="hidden sm:inline ml-1 truncate">Profile</span>
                        <span className="sm:hidden ml-1 truncate">Me</span>
                    </button>
                </div>

                {/* Tab Content */}
                <div className="min-h-[500px]">
                    {activeTab === 'orders' && (
                        <div className="space-y-6">
                            {!isAuthenticated() ? (
                                <div className="text-center py-12">
                                    <Icon icon="mdi:login" className="w-16 h-16 text-primary mx-auto mb-4" />
                                    <h3 className="text-lg font-bold text-text-primary mb-2">Sign in to view your orders</h3>
                                    <p className="text-text-secondary mb-4">You need to be signed in to see your order history and track your orders.</p>
                                    <Link to="/login" className="inline-flex items-center px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-light transform hover:-translate-y-1 transition-all duration-200 shadow-lg mt-4">
                                        <Icon icon="mdi:login" className="w-5 h-5 mr-2" />
                                        Sign In
                                    </Link>
                                </div>
                            ) : loading ? (
                                <div className="text-center py-12">
                                    <div className="animate-spin w-16 h-16 border-4 border-color-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                                    <p className="text-text-secondary">Loading your orders...</p>
                                </div>
                            ) : (
                                <>
                                    {/* Active Orders */}
                                    {activeOrders.length > 0 && (
                                        <div>
                                            <div className="flex items-center justify-between mb-4">
                                                <h2 className="text-xl font-bold text-text-primary flex items-center">
                                                    <Icon icon="mdi:lightning-bolt" className="w-6 h-6 mr-2 text-color-primary" />
                                                    Active Orders
                                                </h2>
                                                {activeOrders.length > 1 && (
                                                    <Link 
                                                        to="/orders" 
                                                        className="text-color-primary font-medium hover:underline flex items-center text-sm"
                                                    >
                                                        View All ({activeOrders.length})
                                                        <Icon icon="mdi:arrow-right" className="w-4 h-4 ml-1" />
                                                    </Link>
                                                )}
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                                <OrderCard key={activeOrders[0].orderId} order={activeOrders[0]} showStatus={true} />
                                            </div>
                                        </div>
                                    )}

                                    {/* Recent Orders */}
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <h2 className="text-xl font-bold text-text-primary flex items-center">
                                                <Icon icon="mdi:history" className="w-6 h-6 mr-2 text-color-primary" />
                                                Recent Orders
                                            </h2>
                                            {recentOrders.length > 1 && (
                                                <Link 
                                                    to="/orders" 
                                                    className="text-color-primary font-medium hover:underline flex items-center text-sm"
                                                >
                                                    View All ({recentOrders.length})
                                                    <Icon icon="mdi:arrow-right" className="w-4 h-4 ml-1" />
                                                </Link>
                                            )}
                                        </div>
                                        
                                        {recentOrders.length === 0 ? (
                                            <div className="bg-bg-card rounded-xl border border-border-light shadow-shadow-md p-12 text-center">
                                                <Icon icon="icon-park-solid:medicine-bottle-off" className="w-16 h-16 text-text-muted mx-auto mb-4" />
                                                <h3 className="text-lg font-bold text-text-primary mb-2">No orders yet</h3>
                                                <p className="text-text-secondary mb-4">Start your health journey by placing your first order!</p>
                                                <Link 
                                                    to="/branches" 
                                                    className="inline-flex items-center px-6 py-3 bg-color-primary text-white rounded-lg hover:bg-primary-light transition-colors duration-200"
                                                >
                                                    <Icon icon="icon-park-solid:pharmacy" className="w-5 h-5 mr-2" />
                                                    Browse Pharmacies
                                                </Link>
                                            </div>
                                        ) : (
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                                <OrderCard key={recentOrders[0].orderId} order={recentOrders[0]} showStatus={false} />
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    )}

                    {activeTab === 'categories' && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-text-primary">My Categories</h2>
                                <Link to="/categories" className="text-sm text-text-secondary hover:text-primary">See All</Link>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {mainCategories.map((category) => (
                                    <Link 
                                        key={category.name} 
                                        to={`/pharmacy/${PHARMACY_ID}?category=${category.name}`}
                                    >
                                        <div className="bg-bg-card rounded-xl border border-border-light shadow-shadow-md p-6 hover:shadow-shadow-lg transition-shadow duration-200 flex items-center">
                                            <div className="w-12 h-12 bg-color-primary bg-opacity-10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                                <Icon icon="tabler:category-filled" className="w-6 h-6 text-primary" />
                                            </div>
                                            <div className="flex-1">
                                                <span className="text-lg font-semibold text-text-primary">{category.name}</span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* {activeTab === 'branches' && (
                        <div className="space-y-6">
                            {branchesLoading ? (
                                <div className="text-center py-12">
                                    <div className="animate-spin w-16 h-16 border-4 border-color-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                                    <p className="text-text-secondary">Loading pharmacies...</p>
                                </div>
                            ) : branches.length === 0 ? (
                                <div className="text-center py-12">
                                    <Icon icon="icon-park-solid:pharmacy-off" className="w-24 h-24 text-text-muted mx-auto mb-6" />
                                    <h2 className="text-2xl font-bold text-text-primary mb-4">No Pharmacies Available</h2>
                                    <p className="text-text-secondary mb-6">There are currently no pharmacies available in your area</p>
                                </div>
                            ) : (
                                <>
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-xl font-bold text-text-primary flex items-center">
                                            <Icon icon="icon-park-solid:pharmacy" className="w-6 h-6 mr-2 text-color-primary" />
                                            Available Pharmacies ({branches.length})
                                        </h2>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {branches.map((branch) => (
                                            <BranchCard key={branch.branchId} branch={branch} />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    )} */}

                    {activeTab === 'profile' && (
                        <div className="bg-bg-card rounded-xl border border-border-light shadow-shadow-md p-8">
                            {!isAuthenticated() ? (
                                <div className="text-center py-12">
                                    <Icon icon="mdi:login" className="w-16 h-16 text-primary mx-auto mb-4" />
                                    <h3 className="text-lg font-bold text-text-primary mb-2">Sign in to view your profile</h3>
                                    <p className="text-text-secondary mb-4">You need to be signed in to see your profile information.</p>
                                    <Link to="/login" className="inline-flex items-center px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-light transform hover:-translate-y-1 transition-all duration-200 shadow-lg mt-4">
                                        <Icon icon="mdi:login" className="w-5 h-5 mr-2" />
                                        Sign In
                                    </Link>
                                </div>
                            ) : (
                                <UserProfile user={user!} />
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// Helper function for time-based greeting
function getTimeOfDay(): string {
    const hour = new Date().getHours();
    if (hour < 12) return "morning";
    if (hour < 18) return "afternoon";
    return "evening";
}

// Order Card Component for Home Dashboard
function OrderCard({ order, showStatus }: { order: IOrder; showStatus: boolean }) {
    const getStatusConfig = () => {
        if (order.orderStatus === "Ready") {
            return {
                bgColor: "bg-green-100",
                textColor: "text-green-800",
                icon: "mdi:check-circle",
                label: "Ready for Pickup"
            };
        } else {
            return {
                bgColor: "bg-yellow-100",
                textColor: "text-yellow-800",
                icon: "mdi:clock-outline",
                label: "Being Prepared"
            };
        }
    };

    const statusConfig = getStatusConfig();

    return (
        <Link to={`/orders/${order.orderId}`} className="block">
            <div className="bg-bg-card rounded-xl border border-border-light shadow-shadow-md p-6 hover:shadow-shadow-lg transition-shadow duration-200">
                
                {/* Order Header */}
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-bold text-text-primary flex items-center">
                            <Icon icon="icon-park-solid:pharmacy" className="w-5 h-5 mr-2 text-color-primary" />
                            {order.restaurantName}
                        </h3>
                        {order.orderNumber != null && (
                            <p className="text-sm text-text-muted">Order #{order.orderNumber}</p>
                        )}
                    </div>
                    {showStatus && (
                        <div className={`flex items-center px-3 py-1 ${statusConfig.bgColor} ${statusConfig.textColor} text-sm font-medium rounded-full`}>
                            <Icon icon={statusConfig.icon} className="w-4 h-4 mr-1" />
                            {order.orderStatus}
                        </div>
                    )}
                </div>

                {/* Order Info */}
                <div className="space-y-2 text-sm">
                    <div className="flex items-center text-text-secondary">
                        <Icon icon="mdi:calendar" className="w-4 h-4 mr-2" />
                        {new Date(order.orderDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-text-secondary">
                        <Icon icon={order.orderType === "Dine In" ? "mdi:pill" : order.orderType === "Takeaway" ? "mdi:shopping-outline" : "mdi:truck-delivery-outline"} className="w-4 h-4 mr-2" />
                        {order.orderType}
                    </div>
                </div>
            </div>
        </Link>
    );
}

// Branch Card Component for Pharmacies Tab
// function BranchCard({ branch }: { branch: IBranch }) {
//     return (
//         <Link to={`/branch/${branch.branchId}`} className="block">
//             <div className="bg-bg-card rounded-xl border border-border-light shadow-shadow-md p-6 hover:shadow-shadow-lg transition-shadow duration-200">
                
//                 {/* Branch Header */}
//                 <div className="flex items-start justify-between mb-4">
//                     <div className="flex items-center flex-1">
//                         <div className="w-12 h-12 bg-color-primary bg-opacity-10 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
//                             <Icon icon="icon-park-solid:pharmacy" className="w-6 h-6 text-color-primary" />
//                         </div>
//                         <div className="min-w-0">
//                             <h3 className="text-lg font-bold text-text-primary truncate">
//                                 {branch.restaurantName}
//                             </h3>
//                             <div className="flex items-center mt-1">
//                                 <div className={`w-2 h-2 rounded-full mr-2 ${branch.isOpen ? 'bg-green-500' : 'bg-red-500'}`}></div>
//                                 <span className={`text-sm font-medium ${branch.isOpen ? 'text-green-600' : 'text-red-600'}`}>
//                                     {branch.isOpen ? 'Open' : 'Closed'}
//                                 </span>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Branch Info */}
//                 <div className="space-y-2 text-sm">
//                     <div className="flex items-start text-text-secondary">
//                         <Icon icon="mdi:map-marker" className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
//                         <span className="line-clamp-2">{branch.branchAddress}</span>
//                     </div>
//                     <div className="flex items-center text-text-secondary">
//                         <Icon icon="mdi:phone" className="w-4 h-4 mr-2 flex-shrink-0" />
//                         <span>{branch.branchPhoneNumber}</span>
//                     </div>
//                 </div>

//                 {/* Action Button */}
//                 <div className="mt-4 pt-4 border-t border-border-light">
//                     <div className="flex items-center justify-between">
//                         <span className="text-sm text-text-secondary">
//                             Tap to view products
//                         </span>
//                         <Icon icon="mdi:arrow-right" className="w-5 h-5 text-color-primary" />
//                     </div>
//                 </div>
//             </div>
//         </Link>
//     );
// }
