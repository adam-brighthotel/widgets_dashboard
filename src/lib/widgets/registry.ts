/**
 * Widget Registry
 * Central registry mapping widget types to their components and metadata
 */

import type { WidgetType, WidgetRegistryEntry, WidgetSize } from './types';

// Registry storage
const widgetRegistry = new Map<WidgetType, WidgetRegistryEntry>();

/**
 * Register a widget type with its component and metadata
 */
export function registerWidget(entry: WidgetRegistryEntry): void {
  widgetRegistry.set(entry.type, entry);
}

/**
 * Get a widget entry by type
 */
export function getWidgetEntry(type: WidgetType): WidgetRegistryEntry | undefined {
  return widgetRegistry.get(type);
}

/**
 * Get all registered widgets
 */
export function getAllWidgets(): WidgetRegistryEntry[] {
  return Array.from(widgetRegistry.values());
}

/**
 * Get widgets filtered by category (for the widget picker)
 */
export function getWidgetsByCategory(): Record<string, WidgetRegistryEntry[]> {
  const widgets = getAllWidgets();

  return {
    'Operations': widgets.filter(w =>
      ['check-ins', 'departures', 'room-status', 'housekeeping-queue'].includes(w.type)
    ),
    'Metrics': widgets.filter(w =>
      ['occupancy', 'revenue', 'property-overview'].includes(w.type)
    ),
    'Communication': widgets.filter(w =>
      ['alerts', 'messages', 'tasks'].includes(w.type)
    ),
  };
}

/**
 * Widget metadata for registration (without components - those are added when widgets are imported)
 */
export const WIDGET_METADATA: Record<WidgetType, Omit<WidgetRegistryEntry, 'component'>> = {
  'check-ins': {
    type: 'check-ins',
    name: 'Check-ins',
    description: 'Today\'s arrivals with status indicators',
    icon: 'log-in',
    defaultSize: 'md',
    supportedSizes: ['sm', 'md', 'lg'],
  },
  'departures': {
    type: 'departures',
    name: 'Departures',
    description: 'Today\'s checkouts and late checkout alerts',
    icon: 'log-out',
    defaultSize: 'md',
    supportedSizes: ['sm', 'md', 'lg'],
  },
  'room-status': {
    type: 'room-status',
    name: 'Room Status',
    description: 'Room availability and housekeeping status',
    icon: 'bed',
    defaultSize: 'lg',
    supportedSizes: ['md', 'lg', 'xl'],
  },
  'alerts': {
    type: 'alerts',
    name: 'Alerts',
    description: 'Actionable alerts and notifications',
    icon: 'bell',
    defaultSize: 'md',
    supportedSizes: ['sm', 'md', 'lg'],
  },
  'occupancy': {
    type: 'occupancy',
    name: 'Occupancy',
    description: 'Current occupancy rate and trends',
    icon: 'percent',
    defaultSize: 'sm',
    supportedSizes: ['sm', 'md'],
  },
  'revenue': {
    type: 'revenue',
    name: 'Revenue',
    description: 'Today\'s revenue vs target',
    icon: 'dollar-sign',
    defaultSize: 'sm',
    supportedSizes: ['sm', 'md'],
  },
  'tasks': {
    type: 'tasks',
    name: 'Tasks',
    description: 'Open tasks and assignments',
    icon: 'check-square',
    defaultSize: 'md',
    supportedSizes: ['sm', 'md', 'lg'],
  },
  'messages': {
    type: 'messages',
    name: 'Messages',
    description: 'Guest messages requiring response',
    icon: 'message-circle',
    defaultSize: 'md',
    supportedSizes: ['sm', 'md', 'lg'],
  },
  'housekeeping-queue': {
    type: 'housekeeping-queue',
    name: 'Housekeeping Queue',
    description: 'Rooms waiting to be cleaned',
    icon: 'sparkles',
    defaultSize: 'lg',
    supportedSizes: ['md', 'lg', 'xl'],
  },
  'property-overview': {
    type: 'property-overview',
    name: 'Property Overview',
    description: 'Multi-property summary view',
    icon: 'building',
    defaultSize: 'xl',
    supportedSizes: ['lg', 'xl'],
  },
};

/**
 * Check if a size is valid for a widget type
 */
export function isValidSize(type: WidgetType, size: WidgetSize): boolean {
  const metadata = WIDGET_METADATA[type];
  return metadata?.supportedSizes.includes(size) ?? false;
}
