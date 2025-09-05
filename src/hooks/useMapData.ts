import { useEffect, useState } from 'react';
import { mockApi } from '../data/mockApi';
import { useMapContext } from './useMapContext';

export const useMapData = () => {
    const {
        setPointData,
        setPolygonData,
        setMultiPolygonData,
        setLoadingState,
        setError
    } = useMapContext();

    const [isFetching, setIsFetching] = useState(false);

    // Fetch all data on mount
    useEffect(() => {
        const fetchData = async () => {
            setIsFetching(true);
            try {
                // Fetch point data
                setLoadingState('points', true);
                const pointsResponse = await mockApi.getPoints();
                if (pointsResponse.status === 'success') {
                    setPointData(pointsResponse.data);
                } else {
                    throw new Error(pointsResponse.message || 'Failed to fetch point data');
                }
                setLoadingState('points', false);

                // Fetch polygon data
                setLoadingState('polygons', true);
                const polygonsResponse = await mockApi.getPolygons();
                if (polygonsResponse.status === 'success') {
                    setPolygonData(polygonsResponse.data);
                } else {
                    throw new Error(polygonsResponse.message || 'Failed to fetch polygon data');
                }
                setLoadingState('polygons', false);

                // Fetch multipolygon data
                setLoadingState('multiPolygons', true);
                const multiPolygonsResponse = await mockApi.getMultiPolygons();
                if (multiPolygonsResponse.status === 'success') {
                    setMultiPolygonData(multiPolygonsResponse.data);
                } else {
                    throw new Error(multiPolygonsResponse.message || 'Failed to fetch multipolygon data');
                }
                setLoadingState('multiPolygons', false);

                setError(null);
            } catch (error) {
                console.error('Error fetching map data:', error);
                setError((error as Error).message || 'Failed to fetch map data');
            } finally {
                setIsFetching(false);
            }
        };

        fetchData();
    }, [setPointData, setPolygonData, setMultiPolygonData, setLoadingState, setError]);

    return { isFetching };
};
