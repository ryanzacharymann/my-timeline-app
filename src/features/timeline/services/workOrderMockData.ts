import type { WorkCenter, WorkOrder, OrderStatus } from '@/types';

export const MOCK_CENTERS: WorkCenter[] = [
    { id: '1', name: 'Extrusion Line A' },
    { id: '2', name: 'CNC Machine 1' },
    { id: '3', name: 'Assembly Station' },
    { id: '4', name: 'Quality Control' },
    { id: '5', name: 'Packaging Line' },
];

const STATUSES: OrderStatus[] = ['open', 'in-progress', 'complete', 'blocked'];

// Helper to get a random date in February 2026
const getRandomDate = (startDay: number, endDay: number) => {
    const day = Math.floor(Math.random() * (endDay - startDay + 1)) + startDay;
    const hour = Math.floor(Math.random() * 24);
    return new Date(2026, 1, day, hour, 0);
};

const generateRandomOrders = (count: number): WorkOrder[] => {
    const orders: WorkOrder[] = [];

    for (let i = 0; i < count; i++) {
        const centerId = (Math.floor(Math.random() * 5) + 1).toString();

        // Random start between Feb 1st and Feb 25th
        const startDate = getRandomDate(1, 25);

        // Duration between 4 hours and 48 hours
        const durationHours = Math.floor(Math.random() * 44) + 4;
        const endDate = new Date(startDate.getTime() + durationHours * 60 * 60 * 1000);

        orders.push({
            id: `order-${i}`,
            name: `PO-${1000 + i}`,
            workCenterId: centerId,
            status: STATUSES[Math.floor(Math.random() * STATUSES.length)],
            startDate,
            endDate,
        });
    }

    // Add back a guaranteed hard conflict for testing
    orders.push({
        id: 'conflict-1',
        name: 'STRICT-CONFLICT-A',
        workCenterId: '1',
        status: 'blocked',
        startDate: new Date(2026, 1, 9, 8, 0),
        endDate: new Date(2026, 1, 9, 16, 0),
    });
    orders.push({
        id: 'conflict-2',
        name: 'STRICT-CONFLICT-B',
        workCenterId: '1',
        status: 'blocked',
        startDate: new Date(2026, 1, 9, 10, 0),
        endDate: new Date(2026, 1, 9, 14, 0),
    });

    return orders;
};

export const MOCK_ORDERS = generateRandomOrders(20);