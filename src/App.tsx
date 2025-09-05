import { useEffect } from "react";
import { MapProvider } from "./context/MapContext";
import MapContainer from "./components/Map/MapContainer";
import FeatureCard from "./components/UI/FeatureCard";
import { useMapData } from "./hooks/useMapData";
import "./App.css";

// This is a wrapper component that uses the useMapData hook
const MapDataLoader = () => {
  const { isFetching } = useMapData();

  return (
    <div className="relative w-full h-screen">
      {isFetching && (
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-70 z-50">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      )}
      <MapContainer className="w-full h-full" />
      <FeatureCard />
    </div>
  );
};

function App() {
  // Add Leaflet CSS
  useEffect(() => {
    const linkElement = document.createElement("link");
    linkElement.rel = "stylesheet";
    linkElement.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    linkElement.integrity =
      "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
    linkElement.crossOrigin = "";

    document.head.appendChild(linkElement);

    return () => {
      document.head.removeChild(linkElement);
    };
  }, []);

  return (
    <MapProvider>
      <div className="w-full h-screen flex flex-col">
        <header className="bg-blue-600 text-white p-4">
          <h1 className="text-xl font-bold">Geo-Spatial Data Visualization</h1>
        </header>
        <main className="flex-1">
          <MapDataLoader />
        </main>
      </div>
    </MapProvider>
  );
}

export default App;
