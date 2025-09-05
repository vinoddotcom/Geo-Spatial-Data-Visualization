import { useContext } from 'react';
import { MapContext } from '../context/MapContext';
import type { MapContextState } from '../context/MapContext';

// Custom hook to use the map context
export const useMapContext = (): MapContextState => {
    const context = useContext(MapContext);
    if (context === undefined) {
        throw new Error('useMapContext must be used within a MapProvider');
    }
    return context;
};
