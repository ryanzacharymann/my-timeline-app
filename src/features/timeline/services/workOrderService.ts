import type { WorkCenter, WorkOrder } from '@/types';
import { MOCK_CENTERS, MOCK_ORDERS } from './workOrderMockData';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const workOrderService = {
    async getWorkCenters(): Promise<WorkCenter[]> {
        await delay(300);
        return [...MOCK_CENTERS];
    },

    async getWorkOrders(): Promise<WorkOrder[]> {
        await delay(500);
        return [...MOCK_ORDERS];
    },

    async updateWorkOrder(updatedOrder: WorkOrder): Promise<WorkOrder> {
        await delay(300);
        console.log('API Call: Updating order', updatedOrder.id);
        return updatedOrder;
    }
};