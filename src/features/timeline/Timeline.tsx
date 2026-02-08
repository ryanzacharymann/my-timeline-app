import React from 'react';
import { useTimeline } from './hooks/useTimeline';
import './Timeline.scss';
import type { WorkCenter, WorkOrder, ZoomLevel } from '@/types';
import { getConflicts } from '@/utils/dateUtils';

interface TimelineProps {
    workCenters: WorkCenter[];
    workOrders: WorkOrder[];
    zoomLevel: ZoomLevel;
}

const Timeline: React.FC<TimelineProps> = ({ workCenters, workOrders, zoomLevel }) => {
    const { timeSlots, columnWidth, totalWidth, getDateOffset } = useTimeline(zoomLevel);

    return (
        <div className="timeline-wrapper">
            <div className="timeline-sidebar">
                <div className="sidebar-header">Work Centers</div>
                {workCenters.map(center => (
                    <div key={center.id} className="sidebar-row">{center.name}</div>
                ))}
            </div>

            <div className="timeline-grid-container">
                <div className="timeline-content" style={{ width: `${totalWidth}px` }}>

                    {/* HEADER */}
                    <div className="timeline-header">
                        {timeSlots.map((slot, i) => (
                            <div key={i} className="time-column-header" style={{ width: `${columnWidth}px` }}>
                                {slot.label}
                            </div>
                        ))}
                    </div>

                    {/* BODY */}
                    <div className="timeline-body">
                        {workCenters.map(center => (
                            <div key={center.id} className="grid-row">
                                {workOrders
                                    .filter(order => order.workCenterId === center.id)
                                    .map(order => {
                                        // 1. Calculate Positions
                                        const left = getDateOffset(order.startDate);
                                        const width = getDateOffset(order.endDate) - left;

                                        // 2. Check for conflicts
                                        const hasConflict = getConflicts(order, workOrders).length > 0;

                                        return (
                                            <div
                                                key={order.id}
                                                className={`work-order-bar ${order.status} ${hasConflict ? 'conflict' : ''}`}
                                                style={{ left: `${left}px`, width: `${width}px` }}
                                            >
                                                {hasConflict && <span className="warning-icon">⚠️</span>}
                                                <span className="order-label">{order.name}</span>
                                            </div>
                                        );
                                    })}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Timeline;