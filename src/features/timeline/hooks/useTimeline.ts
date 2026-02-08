import { useMemo } from 'react';
import {
    startOfDay, addDays, format,
    differenceInDays, startOfISOWeek,
    startOfMonth, eachDayOfInterval,
    eachWeekOfInterval, eachMonthOfInterval
} from 'date-fns';
import type { ZoomLevel } from '@/types';

export const useTimeline = (zoomLevel: ZoomLevel) => {
    // 1. Define the visible range (e.g., today +/- 2 weeks)
    const startDate = useMemo(() => {
        const today = new Date();
        if (zoomLevel === 'day') return startOfDay(addDays(today, -7));
        if (zoomLevel === 'week') return startOfISOWeek(addDays(today, -21));
        return startOfMonth(addDays(today, -60));
    }, [zoomLevel]);

    // For this demo, let's just render 30 "units" (days, weeks, or months)
    const unitCount = 30;
    const columnWidth = zoomLevel === 'day' ? 150 : 200; // px

    // 2. Generate Header Labels
    const timeSlots = useMemo(() => {
        // This is a simplified version; in a real app, you'd calculate 
        // the interval based on the zoomLevel
        return Array.from({ length: unitCount }).map((_, i) => {
            const date = addDays(startDate, i); // Simplification: assumes day view logic
            return {
                date,
                label: format(date, zoomLevel === 'day' ? 'EEE dd' : 'MMM dd'),
            };
        });
    }, [startDate, zoomLevel]);

    // 3. Helper to convert a date to a pixel offset
    const getDateOffset = (date: Date | string) => {
        const d = typeof date === 'string' ? new Date(date) : date;
        const diff = differenceInDays(d, startDate);
        return diff * columnWidth;
    };

    return {
        timeSlots,
        columnWidth,
        totalWidth: unitCount * columnWidth,
        getDateOffset,
    };
};