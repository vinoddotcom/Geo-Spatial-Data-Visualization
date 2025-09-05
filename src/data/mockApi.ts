import pointsData from './sampleData/points.json';
import polygonsData from './sampleData/polygons.json';
import multiPolygonsData from './sampleData/multipolygons.json';
import type { FeatureCollection, GeoJsonProperties, Geometry, Point, Polygon, MultiPolygon } from 'geojson';

// Type definitions
export interface MockApiResponse<T extends Geometry> {
    data: FeatureCollection<T, GeoJsonProperties>;
    status: 'success' | 'error';
    message?: string;
}

// Simulate API delay
const simulateDelay = (ms: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

// Mock API service
export const mockApi = {
    // Fetch point data
    async getPoints(): Promise<MockApiResponse<Point>> {
        await simulateDelay(500);
        return {
            data: pointsData as unknown as FeatureCollection<Point, GeoJsonProperties>,
            status: 'success'
        };
    },

    // Fetch polygon data
    async getPolygons(): Promise<MockApiResponse<Polygon>> {
        await simulateDelay(800);
        return {
            data: polygonsData as unknown as FeatureCollection<Polygon, GeoJsonProperties>,
            status: 'success'
        };
    },

    // Fetch multipolygon data
    async getMultiPolygons(): Promise<MockApiResponse<MultiPolygon>> {
        await simulateDelay(1000);
        return {
            data: multiPolygonsData as unknown as FeatureCollection<MultiPolygon, GeoJsonProperties>,
            status: 'success'
        };
    },

    // Fetch all data combined
    async getAllSpatialData(): Promise<MockApiResponse<Geometry>> {
        await simulateDelay(1200);

        // Combine all features
        const combinedData: FeatureCollection<Geometry, GeoJsonProperties> = {
            type: 'FeatureCollection',
            features: [
                ...((pointsData as unknown) as FeatureCollection<Point, GeoJsonProperties>).features,
                ...((polygonsData as unknown) as FeatureCollection<Polygon, GeoJsonProperties>).features,
                ...((multiPolygonsData as unknown) as FeatureCollection<MultiPolygon, GeoJsonProperties>).features
            ]
        };

        return {
            data: combinedData,
            status: 'success'
        };
    }
};

export default mockApi;
