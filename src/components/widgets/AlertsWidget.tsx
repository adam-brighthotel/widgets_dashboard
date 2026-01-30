/**
 * AlertsWidget
 * Displays actionable alerts and notifications
 */

import { Bell, AlertTriangle, AlertCircle, Info, CheckCircle } from 'lucide-react';
import { cn, getRelativeTime } from '../../lib/utils';
import type { Widget, Alert } from '../../lib/widgets/types';

interface AlertsWidgetProps {
  widget: Widget;
}

// Mock data
const MOCK_ALERTS: Alert[] = [
  {
    id: '1',
    type: 'payment_issue',
    severity: 'high',
    title: 'Payment declined - Room 304',
    description: 'Credit card charge failed for John Smith',
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    actions: [
      { type: 'send_message', label: 'Contact Guest' },
      { type: 'view_details', label: 'View Details' },
    ],
  },
  {
    id: '2',
    type: 'low_occupancy',
    severity: 'medium',
    title: 'Low occupancy next week',
    description: '42% occupancy forecasted for Feb 15-22',
    timestamp: new Date(Date.now() - 60 * 60000).toISOString(),
    actions: [
      { type: 'view_details', label: 'View Analysis' },
    ],
  },
  {
    id: '3',
    type: 'maintenance',
    severity: 'medium',
    title: 'HVAC issue - Floor 3',
    description: 'Multiple guest complaints about temperature',
    timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
    actions: [
      { type: 'create_task', label: 'Create Ticket' },
    ],
  },
  {
    id: '4',
    type: 'guest_request',
    severity: 'low',
    title: 'Early check-in request',
    description: 'Room 512 requested 10 AM check-in',
    timestamp: new Date(Date.now() - 180 * 60000).toISOString(),
    actions: [
      { type: 'view_details', label: 'Review' },
    ],
  },
];

export function AlertsWidget({ widget }: AlertsWidgetProps) {
  const alerts = MOCK_ALERTS;

  const getSeverityIcon = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'high':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'medium':
        return <AlertTriangle className="w-4 h-4 text-amber-500" />;
      case 'low':
        return <Info className="w-4 h-4 text-blue-500" />;
    }
  };

  const getSeverityStyles = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical':
      case 'high':
        return 'border-l-red-500 bg-red-50';
      case 'medium':
        return 'border-l-amber-500 bg-amber-50';
      case 'low':
        return 'border-l-blue-500 bg-blue-50';
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-gray-500" />
          <span className="text-xs font-medium text-gray-500">{alerts.length} alerts</span>
        </div>
        <button className="text-xs text-blue-600 hover:underline">View all</button>
      </div>

      {/* Alerts List */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={cn(
              'p-3 rounded-lg border-l-4 border',
              getSeverityStyles(alert.severity)
            )}
          >
            <div className="flex items-start gap-2">
              {getSeverityIcon(alert.severity)}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900 truncate">
                  {alert.title}
                </div>
                <div className="text-xs text-gray-600 mt-0.5">{alert.description}</div>
                <div className="text-xs text-gray-400 mt-1">
                  {getRelativeTime(alert.timestamp)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
