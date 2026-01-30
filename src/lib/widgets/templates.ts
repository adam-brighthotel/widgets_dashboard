/**
 * Dashboard Templates
 * Pre-built role-based dashboard configurations
 */

import type { DashboardTemplate, Widget } from './types';

// Helper to generate unique widget IDs
let widgetIdCounter = 0;
const generateWidgetId = () => `widget-${++widgetIdCounter}`;

/**
 * GM Dashboard Template
 * Focus: Multi-property overview, revenue metrics, high-level alerts
 */
export const GM_DASHBOARD_TEMPLATE: DashboardTemplate = {
  id: 'gm-dashboard',
  name: 'GM Dashboard',
  description: 'Multi-property overview with revenue focus',
  role: 'gm',
  icon: 'briefcase',
  widgets: [
    {
      id: generateWidgetId(),
      type: 'property-overview',
      title: 'All Properties',
      size: 'xl',
      position: { x: 0, y: 0 },
    },
    {
      id: generateWidgetId(),
      type: 'occupancy',
      title: 'Portfolio Occupancy',
      size: 'sm',
      position: { x: 0, y: 2 },
    },
    {
      id: generateWidgetId(),
      type: 'revenue',
      title: 'Today\'s Revenue',
      size: 'sm',
      position: { x: 1, y: 2 },
    },
    {
      id: generateWidgetId(),
      type: 'alerts',
      title: 'Critical Alerts',
      size: 'md',
      position: { x: 2, y: 2 },
      config: { alertThreshold: 'high' },
    },
    {
      id: generateWidgetId(),
      type: 'tasks',
      title: 'Overdue Tasks',
      size: 'md',
      position: { x: 0, y: 3 },
    },
  ],
};

/**
 * Front Desk Dashboard Template
 * Focus: Arrivals, departures, room status, guest alerts
 */
export const FRONT_DESK_TEMPLATE: DashboardTemplate = {
  id: 'front-desk',
  name: 'Front Desk',
  description: 'Arrivals, departures, and guest management',
  role: 'front_desk',
  icon: 'user-check',
  widgets: [
    {
      id: generateWidgetId(),
      type: 'check-ins',
      title: 'Today\'s Check-ins',
      size: 'md',
      position: { x: 0, y: 0 },
    },
    {
      id: generateWidgetId(),
      type: 'departures',
      title: 'Today\'s Departures',
      size: 'md',
      position: { x: 2, y: 0 },
    },
    {
      id: generateWidgetId(),
      type: 'room-status',
      title: 'Room Status',
      size: 'lg',
      position: { x: 0, y: 1 },
    },
    {
      id: generateWidgetId(),
      type: 'alerts',
      title: 'Guest Alerts',
      size: 'md',
      position: { x: 2, y: 1 },
    },
    {
      id: generateWidgetId(),
      type: 'messages',
      title: 'Unread Messages',
      size: 'md',
      position: { x: 2, y: 2 },
    },
    {
      id: generateWidgetId(),
      type: 'occupancy',
      title: 'Occupancy',
      size: 'sm',
      position: { x: 0, y: 3 },
    },
  ],
};

/**
 * Housekeeping Dashboard Template
 * Focus: Room cleaning queue, assignments, status tracking
 */
export const HOUSEKEEPING_TEMPLATE: DashboardTemplate = {
  id: 'housekeeping',
  name: 'Housekeeping',
  description: 'Room cleaning queue and assignments',
  role: 'housekeeping',
  icon: 'sparkles',
  widgets: [
    {
      id: generateWidgetId(),
      type: 'housekeeping-queue',
      title: 'Cleaning Queue',
      size: 'xl',
      position: { x: 0, y: 0 },
    },
    {
      id: generateWidgetId(),
      type: 'room-status',
      title: 'Room Status Board',
      size: 'lg',
      position: { x: 0, y: 2 },
    },
    {
      id: generateWidgetId(),
      type: 'tasks',
      title: 'My Assignments',
      size: 'md',
      position: { x: 2, y: 2 },
    },
    {
      id: generateWidgetId(),
      type: 'departures',
      title: 'Pending Checkouts',
      size: 'md',
      position: { x: 2, y: 3 },
    },
  ],
};

/**
 * All available templates
 */
export const DASHBOARD_TEMPLATES: DashboardTemplate[] = [
  FRONT_DESK_TEMPLATE,
  GM_DASHBOARD_TEMPLATE,
  HOUSEKEEPING_TEMPLATE,
];

/**
 * Get template by ID
 */
export function getTemplateById(id: string): DashboardTemplate | undefined {
  return DASHBOARD_TEMPLATES.find(t => t.id === id);
}

/**
 * Get template by role
 */
export function getTemplateByRole(role: DashboardTemplate['role']): DashboardTemplate | undefined {
  return DASHBOARD_TEMPLATES.find(t => t.role === role);
}

/**
 * Create a new dashboard layout from a template
 */
export function createLayoutFromTemplate(template: DashboardTemplate): Widget[] {
  // Reset widget ID counter for fresh IDs
  widgetIdCounter = 0;

  return template.widgets.map(widget => ({
    ...widget,
    id: generateWidgetId(),
  }));
}
