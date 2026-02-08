// src/types/timeline.ts
export type WorkOrderStatus = 'open' | 'in-progress' | 'complete' | 'blocked';

export interface WorkCenter {
    id: string;
    name: string;
}

export interface WorkOrder {
    id: string;
    name: string;
    workCenterId: string;
    status: WorkOrderStatus;
    startDate: Date;
    endDate: Date;
}
export type ZoomLevel = 'day' | 'week' | 'month';

export interface TimelineConfig {
    unitWidth: number;      // px per unit (e.g., 100px per day)
    visibleRange: number;   // How many days/weeks to render
    labelFormat: string;    // Date-fns format string
}

export interface RenderedWorkOrder extends WorkOrder {
    style: {
        left: number;
        width: number;
    };
}