import { Icon } from "@iconify/react/dist/iconify.js";
import { useAuth, User } from "./AuthContext";

export default function UserProfile({user}: {user: User}){

    const {logout} = useAuth();

    return (
        <div className="text-center">
            <div className="w-20 h-20 bg-color-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon icon="mdi:account" className="w-10 h-10 text-color-primary" />
            </div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">Your Profile</h2>
            <p className="text-text-secondary mb-6">{user?.email}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="bg-bg-secondary rounded-lg p-4">
                    <div className="flex items-center mb-2">
                        <Icon icon="mdi:email" className="w-5 h-5 text-color-primary mr-2" />
                        <span className="font-medium text-text-primary">Email</span>
                    </div>
                    <p className="text-text-secondary text-sm">{user?.email}</p>
                </div>
                <div>
                    <button onClick={logout} className="w-full flex items-center justify-center px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200">
                        <Icon icon="mdi:logout" className="w-5 h-5 mr-2" /> Logout
                    </button>
                </div>
            </div>
        </div>
    )
}