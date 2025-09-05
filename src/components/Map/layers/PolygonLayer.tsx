import { Polygon, Tooltip } from "react-leaflet";
import { useMapContext } from "../../../hooks/useMapContext";
import { getPolygonStyle, calculatePolygonArea } from "../../../utils/geoUtils";
import type {
  FeatureCollection,
  Polygon as GeoJSONPolygon,
  GeoJsonProperties,
} from "geojson";

interface PolygonLayerProps {
  data: FeatureCollection<GeoJSONPolygon, GeoJsonProperties>;
}

const PolygonLayer = ({ data }: PolygonLayerProps) => {
  const { setSelectedFeature } = useMapContext();

  return (
    <>
      {data.features.map((feature) => {
        const { coordinates } = feature.geometry;
        const properties = feature.properties || {};

        // Convert GeoJSON coordinates [longitude, latitude] to Leaflet [latitude, longitude]
        const positions = coordinates[0].map(
          (coord) => [coord[1], coord[0]] as [number, number]
        );

        // Calculate area for display
        const area = calculatePolygonArea(coordinates);

        return (
          <Polygon
            key={
              properties.id || `polygon-${JSON.stringify(coordinates[0][0])}`
            }
            positions={positions}
            pathOptions={getPolygonStyle(feature)}
            eventHandlers={{
              click: () => setSelectedFeature(feature),
              mouseover: (e) => {
                e.target.setStyle({ weight: 3, fillOpacity: 0.7 });
              },
              mouseout: (e) => {
                e.target.setStyle({ weight: 2, fillOpacity: 0.5 });
              },
            }}
          >
            <Tooltip>
              <div className="text-sm">
                <h3 className="font-bold">
                  {properties.name || "Unnamed Area"}
                </h3>
                {properties.description && (
                  <p className="text-xs">{properties.description}</p>
                )}
                <p className="text-xs mt-1">Area: {area.toFixed(2)} km²</p>
              </div>
            </Tooltip>
          </Polygon>
        );
      })}
    </>
  );
};

export default PolygonLayer;
