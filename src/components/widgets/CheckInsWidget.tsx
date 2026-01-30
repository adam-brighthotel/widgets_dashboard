/**
 * CheckInsWidget
 * Displays today's arrivals with status indicators
 */

import { LogIn, AlertCircle, CheckCircle, Clock, CreditCard, IdCard } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { Widget, WidgetData, ActionableItem } from '../../lib/widgets/types';

interface CheckInsWidgetProps {
  widget: Widget;
}

// Mock data
const MOCK_DATA: WidgetData = {
  value: 20,
  trend: 'up',
  trendValue: '+3 vs yesterday',
  breakdown: [
    { label: 'Ready', value: 15, status: 'ok' },
    { label: 'No Deposit', value: 3, status: 'warning' },
    { label: 'No ID', value: 2, status: 'critical' },
  ],
  items: [
    {
      id: '1',
      label: 'John Smith',
      sublabel: 'Room 304 • 2:00 PM',
      status: 'warning',
      actions: [
        { type: 'send_message', label: 'Send Reminder', template: 'deposit_reminder' },
      ],
      metadata: { issue: 'No deposit' },
    },
    {
      id: '2',
      label: 'Sarah Johnson',
      sublabel: 'Room 512 • 3:00 PM',
      status: 'critical',
      actions: [
        { type: 'send_message', label: 'Request ID', template: 'id_request' },
      ],
      metadata: { issue: 'Missing ID verification' },
    },
    {
      id: '3',
      label: 'Michael Chen',
      sublabel: 'Room 201 • 3:30 PM',
      status: 'warning',
      actions: [
        { type: 'send_message', label: 'Send Reminder', template: 'deposit_reminder' },
      ],
      metadata: { issue: 'No deposit' },
    },
  ],
};

export function CheckInsWidget({ widget }: CheckInsWidgetProps) {
  const data = MOCK_DATA;

  const getStatusIcon = (status: ActionableItem['status']) => {
    switch (status) {
      case 'ok':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'warning':
        return <CreditCard className="w-4 h-4 text-amber-500" />;
      case 'critical':
        return <IdCard className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Summary */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
            <LogIn className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">{data.value}</div>
            <div className="text-xs text-gray-500">Check-ins today</div>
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
                  item.status === 'warning' && 'bg-amber-50 text-amber-700',
                  item.status === 'critical' && 'bg-red-50 text-red-700'
                )}
              >
                {item.value} {item.label}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actionable Items */}
      {data.items && data.items.length > 0 && (
        <div className="flex-1 overflow-y-auto">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Needs Attention
          </div>
          <div className="space-y-2">
            {data.items.map((item) => (
              <div
                key={item.id}
                className={cn(
                  'p-3 rounded-lg border flex items-center justify-between',
                  item.status === 'warning' && 'bg-amber-50 border-amber-200',
                  item.status === 'critical' && 'bg-red-50 border-red-200'
                )}
              >
                <div className="flex items-center gap-3">
                  {getStatusIcon(item.status)}
                  <div>
                    <div className="text-sm font-medium text-gray-900">{item.label}</div>
                    <div className="text-xs text-gray-500">{item.sublabel}</div>
                  </div>
                </div>
                <div className="text-xs text-gray-600 bg-white px-2 py-1 rounded border">
                  {item.metadata?.issue as string}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
