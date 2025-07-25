import { MapContainer, TileLayer } from "react-leaflet";

export default function Map() {
    return (
        <MapContainer center={[51.505, -0.09]} zoom={13} className="h-full">
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
        </MapContainer>
    );
}
