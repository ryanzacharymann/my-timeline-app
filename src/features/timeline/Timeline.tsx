import React from 'react';
import { useTimeline } from './hooks/useTimeline';
import './Timeline.scss';
import type { WorkCenter, WorkOrder, ZoomLevel } from '@/types';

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
                                {/* Render bars for this work center */}
                                {workOrders
                                    .filter(order => order.workCenterId === center.id)
                                    .map(order => {
                                        const left = getDateOffset(order.startDate);
                                        const width = getDateOffset(order.endDate) - left;

                                        return (
                                            <div
                                                key={order.id}
                                                className={`work-order-bar ${order.status}`}
                                                style={{ left: `${left}px`, width: `${width}px` }}
                                            >
                                                {order.name}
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