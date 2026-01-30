/**
 * DeparturesWidget
 * Displays today's checkouts and late checkout alerts
 */

import { LogOut, Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { Widget, WidgetData, ActionableItem } from '../../lib/widgets/types';

interface DeparturesWidgetProps {
  widget: Widget;
}

// Mock data
const MOCK_DATA: WidgetData = {
  value: 15,
  trend: 'flat',
  breakdown: [
    { label: 'Checked Out', value: 8, status: 'ok' },
    { label: 'Pending', value: 5, status: 'info' },
    { label: 'Late', value: 2, status: 'warning' },
  ],
  items: [
    {
      id: '1',
      label: 'Room 405 - Williams',
      sublabel: 'Checkout was 11:00 AM • 45 min late',
      status: 'warning',
      actions: [
        { type: 'send_message', label: 'Send Reminder', template: 'checkout_reminder' },
        { type: 'call_guest', label: 'Call Guest' },
      ],
    },
    {
      id: '2',
      label: 'Room 218 - Garcia',
      sublabel: 'Checkout was 11:00 AM • 30 min late',
      status: 'warning',
      actions: [
        { type: 'send_message', label: 'Send Reminder', template: 'checkout_reminder' },
      ],
    },
  ],
};

export function DeparturesWidget({ widget }: DeparturesWidgetProps) {
  const data = MOCK_DATA;

  return (
    <div className="h-full flex flex-col">
      {/* Summary */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
            <LogOut className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">{data.value}</div>
            <div className="text-xs text-gray-500">Departures today</div>
          </div>
        </div>
        {data.breakdown && (
          <div className="flex gap-2">
            {data.breakdown.map((item) => (
              <div
                key={item.label}
                className={cn(
                  'px-2 py-1 rounded-md text-xs font-medium',
                  item.status === 'ok' && 'bg-green-50 text-green-700',
                  item.status === 'info' && 'bg-blue-50 text-blue-700',
                  item.status === 'warning' && 'bg-amber-50 text-amber-700'
                )}
              >
                {item.value} {item.label}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Late Checkouts */}
      {data.items && data.items.length > 0 && (
        <div className="flex-1 overflow-y-auto">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" />
            Late Checkouts
          </div>
          <div className="space-y-2">
            {data.items.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-lg border bg-amber-50 border-amber-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-amber-500" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">{item.label}</div>
                    <div className="text-xs text-amber-700">{item.sublabel}</div>
                  </div>
                </div>
                <button className="text-xs bg-white text-amber-700 px-3 py-1.5 rounded-md border border-amber-300 hover:bg-amber-100">
                  Remind
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
