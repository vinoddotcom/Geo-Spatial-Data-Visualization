import { Marker, Popup } from "react-leaflet";
import { useMapContext } from "../../../hooks/useMapContext";
import { getMarkerIcon, formatCoordinates } from "../../../utils/geoUtils";
import type { FeatureCollection, Point, GeoJsonProperties } from "geojson";

interface PointLayerProps {
  data: FeatureCollection<Point, GeoJsonProperties>;
}

const PointLayer = ({ data }: PointLayerProps) => {
  const { setSelectedFeature } = useMapContext();

  return (
    <>
      {data.features.map((feature) => {
        const { coordinates } = feature.geometry;
        const properties = feature.properties || {};
        const featureType = properties.type as string | undefined;

        return (
          <Marker
            key={properties.id || `point-${coordinates.join("-")}`}
            position={[coordinates[1], coordinates[0]]}
            icon={getMarkerIcon(featureType)}
            eventHandlers={{
              click: () => setSelectedFeature(feature),
            }}
          >
            <Popup>
              <div className="text-sm">
                <h3 className="font-bold">
                  {properties.name || "Unnamed Point"}
                </h3>
                {properties.description && (
                  <p className="mt-1">{properties.description}</p>
                )}
                <p className="text-xs mt-2 text-gray-600">
                  {formatCoordinates([coordinates[0], coordinates[1]])}
                </p>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </>
  );
};

export default PointLayer;
