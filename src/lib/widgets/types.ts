/**
 * Widget System Types
 * Core type definitions for the widget-based dashboard
 */

// Widget type identifiers
export type WidgetType =
  | 'check-ins'
  | 'departures'
  | 'room-status'
  | 'alerts'
  | 'occupancy'
  | 'revenue'
  | 'tasks'
  | 'messages'
  | 'housekeeping-queue'
  | 'property-overview';

// Widget size options (grid spans)
export type WidgetSize = 'sm' | 'md' | 'lg' | 'xl';

// Widget configuration
export interface Widget {
  id: string;
  type: WidgetType;
  title: string;
  size: WidgetSize;
  position: { x: number; y: number };
  config?: WidgetConfig;
}

// Widget-specific configuration options
export interface WidgetConfig {
  showTrend?: boolean;
  timeRange?: 'today' | 'week' | 'month';
  propertyFilter?: string[];
  alertThreshold?: 'low' | 'medium' | 'high' | 'critical';
  [key: string]: unknown;
}

// Status indicators for actionable items
export type ItemStatus = 'ok' | 'warning' | 'critical' | 'info';

// Action types that can be taken from widgets
export type ActionType = 'send_message' | 'create_task' | 'view_details' | 'call_guest' | 'mark_complete';

// Individual action definition
export interface Action {
  type: ActionType;
  label: string;
  template?: string;
  icon?: string;
}

// Actionable items within a widget (e.g., guests without deposit)
export interface ActionableItem {
  id: string;
  label: string;
  sublabel?: string;
  status: ItemStatus;
  actions: Action[];
  metadata?: Record<string, unknown>;
}

// Alert definition for the alerts widget
export interface Alert {
  id: string;
  type: 'low_occupancy' | 'late_checkout' | 'payment_issue' | 'maintenance' | 'guest_request' | 'system';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  timestamp: string;
  propertyId?: string;
  actions: Action[];
  isRead?: boolean;
}

// Widget data structure
export interface WidgetData {
  value: number | string;
  trend?: 'up' | 'down' | 'flat';
  trendValue?: string;
  alerts?: Alert[];
  items?: ActionableItem[];
  breakdown?: WidgetBreakdown[];
  lastUpdated?: string;
}

// Breakdown items for detailed view
export interface WidgetBreakdown {
  label: string;
  value: number;
  status?: ItemStatus;
  items?: ActionableItem[];
}

// Dashboard template definition
export interface DashboardTemplate {
  id: string;
  name: string;
  description: string;
  role: 'gm' | 'front_desk' | 'housekeeping' | 'custom';
  widgets: Widget[];
  icon?: string;
}

// Dashboard layout state
export interface DashboardLayout {
  id: string;
  name: string;
  templateId?: string;
  widgets: Widget[];
  createdAt: string;
  updatedAt: string;
}

// Property for multi-property support
export interface Property {
  id: string;
  name: string;
  shortName?: string;
  timezone?: string;
}

// Widget component props
export interface WidgetProps {
  widget: Widget;
  data?: WidgetData;
  isLoading?: boolean;
  onAction?: (action: Action, item?: ActionableItem) => void;
  onClick?: () => void;
}

// Widget registry entry
export interface WidgetRegistryEntry {
  type: WidgetType;
  name: string;
  description: string;
  icon: string;
  defaultSize: WidgetSize;
  supportedSizes: WidgetSize[];
  component: React.ComponentType<WidgetProps>;
}

// Grid size configuration
export const GRID_SIZES: Record<WidgetSize, { cols: number; rows: number }> = {
  sm: { cols: 1, rows: 1 },
  md: { cols: 2, rows: 1 },
  lg: { cols: 2, rows: 2 },
  xl: { cols: 4, rows: 2 },
};
