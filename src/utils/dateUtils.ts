import { isBefore, isAfter } from 'date-fns';
import type { WorkOrder } from '@/types';

/**
 * Checks if two work orders overlap in time.
 * Standard overlap logic: (StartA < EndB) AND (EndA > StartB)
 */
export const isOverlapping = (orderA: WorkOrder, orderB: WorkOrder): boolean => {
    return isBefore(orderA.startDate, orderB.endDate) && isAfter(orderA.endDate, orderB.startDate);
};

/**
 * Returns an array of work orders that conflict with the provided order.
 * Only checks orders within the same Work Center.
 */
export const getConflicts = (order: WorkOrder, allOrders: WorkOrder[]): WorkOrder[] => {
    return allOrders.filter(o =>
        // Don't compare the order to itself
        o.id !== order.id &&
        // Only care about overlaps on the same machine/work center
        o.workCenterId === order.workCenterId &&
        isOverlapping(order, o)
    );
};