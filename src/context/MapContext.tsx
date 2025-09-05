import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type {
  Feature,
  FeatureCollection,
  GeoJsonProperties,
  Geometry,
  Point,
  Polygon,
  MultiPolygon,
} from "geojson";
import type { Map as LeafletMap } from "leaflet";

// Define the shape of our context state
export interface MapContextState {
  map: LeafletMap | null;
  pointData: FeatureCollection<Point, GeoJsonProperties> | null;
  polygonData: FeatureCollection<Polygon, GeoJsonProperties> | null;
  multiPolygonData: FeatureCollection<MultiPolygon, GeoJsonProperties> | null;
  selectedFeature: Feature<Geometry, GeoJsonProperties> | null;
  isLoading: {
    points: boolean;
    polygons: boolean;
    multiPolygons: boolean;
  };
  error: string | null;
  setMap: (map: LeafletMap) => void;
  setPointData: (data: FeatureCollection<Point, GeoJsonProperties>) => void;
  setPolygonData: (data: FeatureCollection<Polygon, GeoJsonProperties>) => void;
  setMultiPolygonData: (
    data: FeatureCollection<MultiPolygon, GeoJsonProperties>
  ) => void;
  setSelectedFeature: (
    feature: Feature<Geometry, GeoJsonProperties> | null
  ) => void;
  setLoadingState: (
    key: keyof MapContextState["isLoading"],
    loading: boolean
  ) => void;
  setError: (error: string | null) => void;
}

// Create the context with a default value
const MapContext = createContext<MapContextState | undefined>(undefined);

// Provider component
export const MapProvider = ({ children }: { children: ReactNode }) => {
  const [map, setMap] = useState<LeafletMap | null>(null);
  const [pointData, setPointData] = useState<FeatureCollection<
    Point,
    GeoJsonProperties
  > | null>(null);

  const [polygonData, setPolygonData] = useState<FeatureCollection<
    Polygon,
    GeoJsonProperties
  > | null>(null);

  const [multiPolygonData, setMultiPolygonData] = useState<FeatureCollection<
    MultiPolygon,
    GeoJsonProperties
  > | null>(null);

  const [selectedFeature, setSelectedFeature] = useState<Feature<
    Geometry,
    GeoJsonProperties
  > | null>(null);

  const [isLoading, setIsLoading] = useState({
    points: false,
    polygons: false,
    multiPolygons: false,
  });
  
  const [error, setError] = useState<string | null>(null);

  // Helper function to update loading state
  const setLoadingState = (key: keyof typeof isLoading, loading: boolean) => {
    setIsLoading((prevState) => ({
      ...prevState,
      [key]: loading,
    }));
  };

  const value: MapContextState = {
    map,
    pointData,
    polygonData,
    multiPolygonData,
    selectedFeature,
    isLoading,
    error,
    setMap,
    setPointData,
    setPolygonData,
    setMultiPolygonData,
    setSelectedFeature,
    setLoadingState,
    setError,
  };

  return <MapContext.Provider value={value}>{children}</MapContext.Provider>;
};

// Export the context for use in the hook file
export { MapContext };
