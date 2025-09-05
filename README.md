# Geo-Spectical React

A React-based spatial data visualization application that displays Point, Polygon, and MultiPolygon data using Leaflet maps with interactive features.

## Features

1. Map container with multiple spatial data layers:

   - Point data with Geo marker pins
   - Polygon layer for area visualization
   - MultiPolygon data visualization

2. Interactive map features:

   - Click events to select features
   - Info cards displaying feature details
   - Zoom to feature functionality

3. Technical Implementation:
   - React with TypeScript for type safety
   - Leaflet maps integration via React-Leaflet
   - Tailwind CSS for styling
   - Mock API with sample GeoJSON data

## Setup Instructions

### Prerequisites

- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd geo-spectical-react
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Start the development server:

   ```
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
geo-spectical-react/
├── docs/                    # Documentation and reference images
├── src/
│   ├── components/          # React components
│   │   ├── Map/             # Map-related components
│   │   │   ├── layers/      # Map layer components (Points, Polygons, etc.)
│   │   │   └── controls/    # Map control components
│   │   ├── UI/              # User interface components
│   │   └── common/          # Common shared components
│   ├── context/             # React context providers
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Utility functions
│   ├── data/                # Mock data and API services
│   │   └── sampleData/      # Sample GeoJSON data
│   ├── assets/              # Static assets
│   └── App.tsx              # Main application component
└── ...
```

## Usage Guide

1. **Viewing Map Layers**:

   - Point data is displayed as markers
   - Polygon areas are shown with colored fills
   - MultiPolygon data is displayed as separate but related polygons

2. **Interacting with Features**:

   - Click on any feature to view its details in the info card
   - Use the "Zoom to Feature" button to focus on a selected feature
   - Click anywhere on the map to deselect a feature

3. **Understanding Feature Data**:
   - Points show coordinates and descriptive information
   - Polygons display area calculations and properties
   - MultiPolygons show information about multiple related areas

## Building for Production

To create a production build:

```
npm run build
```

The built files will be in the `dist` directory.
