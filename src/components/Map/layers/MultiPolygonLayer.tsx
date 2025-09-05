import { Polygon, Tooltip } from "react-leaflet";
import { useMapContext } from "../../../hooks/useMapContext";
import { getPolygonStyle } from "../../../utils/geoUtils";
import type {
  FeatureCollection,
  MultiPolygon as GeoJSONMultiPolygon,
  GeoJsonProperties,
} from "geojson";

interface MultiPolygonLayerProps {
  data: FeatureCollection<GeoJSONMultiPolygon, GeoJsonProperties>;
}

const MultiPolygonLayer = ({ data }: MultiPolygonLayerProps) => {
  const { setSelectedFeature } = useMapContext();

  return (
    <>
      {data.features.map((feature) => {
        const { coordinates } = feature.geometry;
        const properties = feature.properties || {};

        return (
          <div
            key={
              properties.id ||
              `multipolygon-${JSON.stringify(coordinates[0][0][0])}`
            }
          >
            {coordinates.map((polygonCoords, index) => {
              // Convert GeoJSON coordinates [longitude, latitude] to Leaflet [latitude, longitude]
              const positions = polygonCoords[0].map(
                (coord) => [coord[1], coord[0]] as [number, number]
              );

              // Get area from properties if available
              const areas = properties.areas as number[] | undefined;
              const areaDisplay =
                areas && areas[index]
                  ? `${areas[index].toFixed(2)} km²`
                  : "Area unavailable";

              return (
                <Polygon
                  key={`${properties.id}-poly-${index}`}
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
                        {properties.name || "Unnamed Area"} (Part {index + 1})
                      </h3>
                      {properties.description && (
                        <p className="text-xs">{properties.description}</p>
                      )}
                      <p className="text-xs mt-1">Area: {areaDisplay}</p>
                    </div>
                  </Tooltip>
                </Polygon>
              );
            })}
          </div>
        );
      })}
    </>
  );
};

export default MultiPolygonLayer;
