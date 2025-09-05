import type { Feature, FeatureCollection, GeoJsonProperties, Geometry, Point, Polygon, MultiPolygon, Position } from 'geojson';
import type { LatLng, LatLngBounds, PathOptions } from 'leaflet';
import L from 'leaflet';

// Function to calculate the area of a polygon
export const calculatePolygonArea = (coordinates: Position[][]): number => {
  const ring = coordinates?.[0];
  if (!ring || ring.length < 3) return 0;

  // close ring if needed
  const pts = ring[0] === ring[ring.length - 1] ? ring : [...ring, ring[0]];

  // compute mean latitude
  const meanLat = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const meanLatRad = meanLat * Math.PI / 180;
  const kmPerDegLat = 111.32;                       // approx
  const kmPerDegLon = 111.32 * Math.cos(meanLatRad);

  const xy = pts.map(([lon, lat]) => [lon * kmPerDegLon, lat * kmPerDegLat]);

  let sum = 0;
  for (let i = 0; i < xy.length - 1; i++) {
    sum += xy[i][0] * xy[i + 1][1] - xy[i + 1][0] * xy[i][1];
  }
  const areaKm2 = Math.abs(sum) / 2;
  return areaKm2;
};


// Function to get bounds of a feature
export const getFeatureBounds = (feature: Feature<Geometry>): LatLngBounds | null => {
    try {
        if (feature.geometry.type === 'Point') {
            const point = feature.geometry as Point;
            const latlng = L.latLng(point.coordinates[1], point.coordinates[0]);
            return L.latLngBounds([latlng, latlng]);
        } else if (feature.geometry.type === 'Polygon') {
            const polygon = feature.geometry as Polygon;
            const latLngs = polygon.coordinates[0].map(
                coord => L.latLng(coord[1], coord[0])
            );
            return L.latLngBounds(latLngs);
        } else if (feature.geometry.type === 'MultiPolygon') {
            const multiPolygon = feature.geometry as MultiPolygon;
            const bounds = L.latLngBounds([]);

            multiPolygon.coordinates.forEach(polygonCoords => {
                const latLngs = polygonCoords[0].map(
                    coord => L.latLng(coord[1], coord[0])
                );
                bounds.extend(L.latLngBounds(latLngs));
            });

            return bounds;
        }
        return null;
    } catch (error) {
        console.error('Error getting feature bounds:', error);
        return null;
    }
};

// Function to validate GeoJSON data
export const validateGeoJSON = (data: unknown): boolean => {
    if (!data || typeof data !== 'object') return false;

    const obj = data as Record<string, unknown>;
    if (obj.type !== 'FeatureCollection' || !Array.isArray(obj.features)) {
        return false;
    }

    return true;
};

// Format coordinates for display
export const formatCoordinates = (coords: Position): string => {
    return `${coords[1].toFixed(4)}°, ${coords[0].toFixed(4)}°`;
};

// Convert GeoJSON coordinates to Leaflet LatLng
export const convertToLeafletLatLng = (geoJsonCoords: Position): LatLng => {
    return L.latLng(geoJsonCoords[1], geoJsonCoords[0]);
};

// Get polygon style based on feature properties
export const getPolygonStyle = (feature: Feature<Polygon | MultiPolygon>): PathOptions => {
    // Default style
    const defaultStyle: PathOptions = {
        color: '#3388ff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.5,
        fillColor: '#3388ff'
    };

    // Customize style based on feature type
    if (feature.properties?.type === 'water') {
        return {
            ...defaultStyle,
            fillColor: '#2196f3',
            color: '#1976d2'
        };
    } else if (feature.properties?.type === 'park') {
        return {
            ...defaultStyle,
            fillColor: '#4caf50',
            color: '#388e3c'
        };
    } else if (feature.properties?.type === 'administrative') {
        return {
            ...defaultStyle,
            fillColor: '#ff9800',
            color: '#f57c00',
            dashArray: '5, 5'
        };
    }

    return defaultStyle;
};

// Get custom marker icon based on feature type
export const getMarkerIcon = (featureType?: string): L.Icon => {
    const defaultIcon = L.icon({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
    });

    // You can customize icons based on feature type
    if (featureType === 'landmark') {
        return defaultIcon;
    } else if (featureType === 'museum') {
        return defaultIcon;
    }

    return defaultIcon;
};

// Center map on features
export const centerMapOnFeatures = (
    map: L.Map,
    featureCollection: FeatureCollection<Geometry, GeoJsonProperties>
): void => {
    try {
        const bounds = L.latLngBounds([]);

        featureCollection.features.forEach(feature => {
            const featureBounds = getFeatureBounds(feature);
            if (featureBounds) {
                bounds.extend(featureBounds);
            }
        });

        if (bounds.isValid()) {
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    } catch (error) {
        console.error('Error centering map on features:', error);
    }
};
