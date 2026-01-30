/**
 * WidgetRenderer
 * Renders the appropriate widget component based on widget type
 */

import type { Widget } from '../../lib/widgets/types';
import { CheckInsWidget } from '../widgets/CheckInsWidget';
import { DeparturesWidget } from '../widgets/DeparturesWidget';
import { RoomStatusWidget } from '../widgets/RoomStatusWidget';
import { AlertsWidget } from '../widgets/AlertsWidget';
import { OccupancyWidget } from '../widgets/OccupancyWidget';
import { RevenueWidget } from '../widgets/RevenueWidget';
import { TasksWidget } from '../widgets/TasksWidget';
import { HousekeepingQueueWidget } from '../widgets/HousekeepingQueueWidget';
import { PropertyOverviewWidget } from '../widgets/PropertyOverviewWidget';

interface WidgetRendererProps {
  widget: Widget;
}

export function WidgetRenderer({ widget }: WidgetRendererProps) {
  switch (widget.type) {
    case 'check-ins':
      return <CheckInsWidget widget={widget} />;
    case 'departures':
      return <DeparturesWidget widget={widget} />;
    case 'room-status':
      return <RoomStatusWidget widget={widget} />;
    case 'alerts':
      return <AlertsWidget widget={widget} />;
    case 'occupancy':
      return <OccupancyWidget widget={widget} />;
    case 'revenue':
      return <RevenueWidget widget={widget} />;
    case 'tasks':
      return <TasksWidget widget={widget} />;
    case 'housekeeping-queue':
      return <HousekeepingQueueWidget widget={widget} />;
    case 'property-overview':
      return <PropertyOverviewWidget widget={widget} />;
    default:
      return (
        <div className="flex items-center justify-center h-full text-gray-400">
          Unknown widget type
        </div>
      );
  }
}
