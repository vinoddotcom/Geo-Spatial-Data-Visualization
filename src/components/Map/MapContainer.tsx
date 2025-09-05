import { useEffect } from "react";
import {
  MapContainer as LeafletMapContainer,
  TileLayer,
  useMap,
} from "react-leaflet";
import { useMapContext } from "../../hooks/useMapContext";
import PointLayer from "./layers/PointLayer";
import PolygonLayer from "./layers/PolygonLayer";
import MultiPolygonLayer from "./layers/MultiPolygonLayer";
import { centerMapOnFeatures } from "../../utils/geoUtils";
import "leaflet/dist/leaflet.css";
// Removed unused import

// This component will be used inside the MapContainer to access the map instance
const MapController = () => {
  const map = useMap();
  const { setMap, pointData, setSelectedFeature } = useMapContext();

  // Save map instance to context when it's ready
  useEffect(() => {
    if (map) {
      setMap(map);
    }
  }, [map, setMap]);

  // Center map on features when data changes
  useEffect(() => {
    if (map && pointData) {
      centerMapOnFeatures(map, pointData);
    }
  }, [map, pointData]);

  // Handle map click event to clear selected feature
  useEffect(() => {
    if (map) {
      map.on("click", () => {
        setSelectedFeature(null);
      });

      return () => {
        map.off("click");
      };
    }
  }, [map, setSelectedFeature]);

  return null;
};

interface MapContainerProps {
  className?: string;
  initialCenter?: [number, number];
  initialZoom?: number;
}

const MapContainer = ({
  className = "",
  initialCenter = [38.8977, -77.0365], // Washington DC
  initialZoom = 13,
}: MapContainerProps) => {
  const { pointData, polygonData, multiPolygonData } = useMapContext();

  return (
    <div className={`w-full h-full ${className}`}>
      <LeafletMapContainer
        center={initialCenter}
        zoom={initialZoom}
        className="w-full h-full"
      >
        <MapController />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Render point data layer */}
        {pointData && <PointLayer data={pointData} />}

        {/* Render polygon data layer */}
        {polygonData && <PolygonLayer data={polygonData} />}

        {/* Render multipolygon data layer */}
        {multiPolygonData && <MultiPolygonLayer data={multiPolygonData} />}
      </LeafletMapContainer>
    </div>
  );
};

export default MapContainer;
