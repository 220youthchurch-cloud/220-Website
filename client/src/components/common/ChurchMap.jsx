import React from 'react'
import { MapContainer, TileLayer, Marker, Popup} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { CHURCH_ADDRESS, CHURCH_NAME, DIRECTIONS_URL } from '../../data/church'

const mapIcon = new Icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIconRetina,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

const ChurchMap = () => {
  const position = [32.8465488, -96.6850057];

  return (
    <section>
      <MapContainer
        center={position}
        zoom={15}
        scrollWheelZoom={false}
        className="h-96 w-full rounded-t-xl"
        style={{ zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} icon={mapIcon}>
          <Popup>
            <div className="text-center">
              <h3 className="font-semibold primary-text mb-1">
                {CHURCH_NAME}
              </h3>
              <p className="text-sm primary-text mb-2">
                {CHURCH_ADDRESS}
              </p>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-text text-sm font-medium"
              >
                Get Directions →
              </a>
            </div>
          </Popup>
        </Marker>
      </MapContainer>    
    </section>
  )
}

export default ChurchMap