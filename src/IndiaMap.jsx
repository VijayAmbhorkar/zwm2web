import React from 'react';
import { MapContainer, TileLayer, Tooltip, CircleMarker } from 'react-leaflet';
import './MapStyles.css'; // Yahan hum blinking animation likhenge

// Cities ke coordinates (Latitude, Longitude)
const plants = [
    { id: 1, city: "Surat", position: [21.1702, 72.8311] },
    { id: 2, city: "Mumbai", position: [19.0760, 72.8777] },
    { id: 3, city: "Delhi", position: [28.6139, 77.2090] },
    { id: 4, city: "Bangalore", position: [12.9716, 77.5946] },
    { id: 5, city: "Ahmedabad", position: [23.0225, 72.5714] },
    { id: 6, city: "Hyderabad", position: [17.3850, 78.4867] },
    { id: 7, city: "Chennai", position: [13.0827, 80.2707] },
    { id: 8, city: "Kolkata", position: [22.5726, 88.3639] },
    { id: 9, city: "Pune", position: [18.5204, 73.8567] },
    { id: 10, city: "Nagpur", position: [21.1458, 79.0882] },
];

const IndiaMap = () => {
    // India ka center point [Latitude, Longitude]
    const center = [20.5937, 78.9629];

    return (
        <div className="map-wrapper">
            <MapContainer
                center={center}
                zoom={5}
                scrollWheelZoom={false}
                style={{ height: "600px", width: "100%", background: "#006434" }}
            >
                {/* Dark theme map layer ke liye aap CartoDB use kar sakte hain */}
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; OpenStreetMap contributors'
                />

                {plants.map((plant) => (
                    <React.Fragment key={plant.id}>
                        {/* Blinking Pulse Effect */}
                        <CircleMarker
                            center={plant.position}
                            pathOptions={{
                                color: '#22c55e',       // Border color
                                fillColor: '#22c55e',   // Fill color
                                fillOpacity: 0.8
                            }}
                            radius={8}
                            className="pulse-animation" // Humne class name change kar diya taaki confusion na ho
                        >
                            {/* Tooltip hover par apne aap dikhta hai */}
                            <Tooltip direction="top" offset={[0, -10]} opacity={1}>
                                <strong>{plant.city}</strong> <br /> Our Plant is here.
                            </Tooltip>
                        </CircleMarker>
                    </React.Fragment>
                ))}
            </MapContainer>
        </div>
    );
};

export default IndiaMap;