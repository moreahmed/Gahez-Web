import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import { Icon } from "@iconify/react";

interface MapProps {
    height?: string;
    markers?: Array<{
        lat: number;
        lng: number;
        title?: string;
        id?: string;
    }>;
    center?: {
        lat: number;
        lng: number;
    };
    zoom?: number;
    className?: string;
}

export default function Map({ 
    height = "500px", 
    markers = [], 
    center = { lat: 30.0444, lng: 31.2357 }, 
    zoom = 12,
    className = ""
}: MapProps) {
    const { isLoaded, loadError } = useJsApiLoader({
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
    });

    // Custom map styles to match app theme
    const mapStyles = [
        {
            featureType: "all",
            elementType: "geometry",
            stylers: [{ color: "#f5f5f5" }]
        },
        {
            featureType: "water",
            elementType: "geometry",
            stylers: [{ color: "#c9c9c9" }]
        },
        {
            featureType: "road",
            elementType: "geometry",
            stylers: [{ color: "#ffffff" }]
        },
        {
            featureType: "road",
            elementType: "labels.text.fill",
            stylers: [{ color: "#6b7280" }]
        },
        {
            featureType: "poi",
            elementType: "geometry",
            stylers: [{ color: "#eeeeee" }]
        },
        {
            featureType: "poi.park",
            elementType: "geometry",
            stylers: [{ color: "#e5e7eb" }]
        }
    ];

    if (loadError) {
        return (
            <div className={`bg-bg-card rounded-xl border border-border-light shadow-shadow-md flex items-center justify-center ${className}`} style={{ height }}>
                <div className="text-center p-6">
                    <Icon icon="mdi:map-marker-off" className="w-16 h-16 text-text-muted mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-text-primary mb-2">Map Failed to Load</h3>
                    <p className="text-text-secondary text-sm">Unable to load the map. Please check your connection.</p>
                </div>
            </div>
        );
    }

    if (!isLoaded) {
        return (
            <div className={`bg-bg-card rounded-xl border border-border-light shadow-shadow-md flex items-center justify-center ${className}`} style={{ height }}>
                <div className="text-center p-6">
                    <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                    <div className="flex items-center justify-center space-x-2">
                        <Icon icon="mdi:map-marker" className="w-5 h-5 text-primary animate-bounce" />
                        <span className="text-text-secondary font-medium">Loading Map...</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={`bg-bg-card rounded-xl border border-border-light shadow-shadow-md overflow-hidden ${className}`}>
            {/* Map Header */}
            <div className="bg-gradient-to-r from-primary to-primary-light p-4">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                        <Icon icon="mdi:map-marker" className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-white font-semibold">Location Map</h3>
                        <p className="text-white text-opacity-80 text-sm">Find nearby restaurants</p>
                    </div>
                </div>
            </div>

            {/* Map Container */}
            <div className="relative">
                <GoogleMap
                    center={center}
                    zoom={zoom}
                    mapContainerStyle={{ 
                        width: "100%", 
                        height: height === "500px" ? "400px" : height 
                    }}
                    options={{
                        styles: mapStyles,
                        disableDefaultUI: true,
                        gestureHandling: "greedy",
                        backgroundColor: "#f5f5f5"
                    }}
                >
                    {/* Default marker if no custom markers provided */}
                    {markers.length === 0 && (
                        <Marker 
                            position={center}
                            title="Default Location"
                        />
                    )}
                    
                    {/* Custom markers */}
                    {markers.map((marker, index) => (
                        <Marker
                            key={marker.id || index}
                            position={{ lat: marker.lat, lng: marker.lng }}
                            title={marker.title || `Location ${index + 1}`}
                        />
                    ))}
                </GoogleMap>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-bg-card bg-opacity-95 backdrop-blur-sm border border-border-light rounded-lg shadow-shadow-sm p-3">
                    <div className="flex items-center space-x-2 text-sm">
                        <Icon icon="mdi:map-marker" className="w-4 h-4 text-primary" />
                        <span className="text-text-secondary">Restaurant Locations</span>
                    </div>
                </div>
            </div>

            {/* Map Footer */}
            <div className="bg-bg-secondary p-3 border-t border-border-light">
                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2 text-text-muted">
                        <Icon icon="mdi:information-outline" className="w-4 h-4" />
                        <span>Click and drag to explore</span>
                    </div>
                    <div className="flex items-center space-x-2 text-text-muted">
                        <Icon icon="mdi:google-maps" className="w-4 h-4" />
                        <span>Powered by Google Maps</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
