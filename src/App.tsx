import React, { useState } from 'react';
import Timeline from './features/timeline/Timeline';
import type { WorkCenter, WorkOrder, ZoomLevel } from './types';

// Initial Mock Data
const MOCK_CENTERS: WorkCenter[] = [
  { id: '1', name: 'Extrusion Line A' },
  { id: '2', name: 'CNC Machine 1' },
  { id: '3', name: 'Assembly Station' },
];

const App: React.FC = () => {
  const [zoomLevel, setZoomLevel] = useState<ZoomLevel>('day');
  const [orders, setOrders] = useState<WorkOrder[]>([]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Work Order Schedule</h1>
        <select
          value={zoomLevel}
          onChange={(e) => setZoomLevel(e.target.value as ZoomLevel)}
        >
          <option value="day">Day</option>
          <option value="week">Week</option>
          <option value="month">Month</option>
        </select>
      </header>

      <main className="content">
        <Timeline
          workCenters={MOCK_CENTERS}
          workOrders={orders}
          zoomLevel={zoomLevel}
        />
      </main>
    </div>
  );
};

export default App;