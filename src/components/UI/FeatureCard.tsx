import { useState, useEffect } from "react";
import { useMapContext } from "../../hooks/useMapContext";
import {
  formatCoordinates,
  calculatePolygonArea,
  getFeatureBounds,
} from "../../utils/geoUtils";
import type { Point, Polygon, MultiPolygon } from "geojson";

const FeatureCard = () => {
  const { selectedFeature, map } = useMapContext();
  const [isVisible, setIsVisible] = useState(false);

  // Show/hide card when selectedFeature changes
  useEffect(() => {
    if (selectedFeature) {
      setIsVisible(true);
    } else {
      // Add a small delay before hiding to allow for smooth transition
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [selectedFeature]);

  // Handle zoom to feature
  const handleZoomToFeature = () => {
    if (selectedFeature && map) {
      const bounds = getFeatureBounds(selectedFeature);
      if (bounds) {
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  };

  // If no feature is selected, don't render anything
  if (!selectedFeature) {
    return null;
  }

  // Format feature details based on its type
  const renderFeatureDetails = () => {
    const { geometry } = selectedFeature;

    // Note: Common details are directly used in the return JSX

    // Type-specific details
    switch (geometry.type) {
      case "Point": {
        const point = geometry as Point;
        const coordString = formatCoordinates(point.coordinates);

        return (
          <div>
            <p className="text-xs text-gray-600 mt-1">Type: Point</p>
            <p className="text-xs text-gray-600">Coordinates: {coordString}</p>
          </div>
        );
      }

      case "Polygon": {
        const polygon = geometry as Polygon;
        const area = calculatePolygonArea(polygon.coordinates);

        return (
          <div>
            <p className="text-xs text-gray-600 mt-1">Type: Polygon</p>
            <p className="text-xs text-gray-600">Area: {area.toFixed(2)} km²</p>
          </div>
        );
      }

      case "MultiPolygon": {
        const multiPolygon = geometry as MultiPolygon;
        const areas = multiPolygon.coordinates.map((coords) =>
          calculatePolygonArea(coords)
        );
        const totalArea = areas.reduce((sum, area) => sum + area, 0);

        return (
          <div>
            <p className="text-xs text-gray-600 mt-1">Type: MultiPolygon</p>
            <p className="text-xs text-gray-600">
              Total Area: {totalArea.toFixed(2)} km²
            </p>
            <p className="text-xs text-gray-600">Parts: {areas.length}</p>
          </div>
        );
      }

      default:
        return (
          <p className="text-xs text-gray-600 mt-1">Type: {geometry.type}</p>
        );
    }
  };

  return (
    <div
      className={`absolute bottom-16 right-4 bg-white shadow-lg rounded-lg p-4 w-64 transition-opacity duration-300 max-h-[calc(100vh-150px)] overflow-y-auto z-10 ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <h3 className="text-lg font-bold truncate">
        {selectedFeature.properties?.name || "Unnamed Feature"}
      </h3>

      <p className="text-sm text-gray-700 mt-1">
        {selectedFeature.properties?.description || "No description available"}
      </p>

      {renderFeatureDetails()}

      <div className="mt-4 flex justify-end">
        <button
          className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
          onClick={handleZoomToFeature}
        >
          Zoom to Feature
        </button>
      </div>
    </div>
  );
};

export default FeatureCard;
