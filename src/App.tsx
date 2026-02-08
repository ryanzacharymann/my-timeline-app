// App.tsx
import React, { useState, useEffect } from 'react';
import Timeline from './features/timeline/Timeline';
import type { WorkCenter, WorkOrder, ZoomLevel } from '@/types';
import { workOrderService } from './features/timeline/services';

const App: React.FC = () => {
  const [zoomLevel, setZoomLevel] = useState<ZoomLevel>('day');
  const [centers, setCenters] = useState<WorkCenter[]>([]);
  const [orders, setOrders] = useState<WorkOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [fetchedCenters, fetchedOrders] = await Promise.all([
          workOrderService.getWorkCenters(),
          workOrderService.getWorkOrders(),
        ]);
        setCenters(fetchedCenters);
        setOrders(fetchedOrders);
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) return <div className="loading-screen">Loading Factory Schedule...</div>;

  return (
    <div className="app-container">
      {/* ... header and select stay the same ... */}
      <main className="content">
        <Timeline
          workCenters={centers}
          workOrders={orders}
          zoomLevel={zoomLevel}
        />
      </main>
    </div>
  );
};
export default App;