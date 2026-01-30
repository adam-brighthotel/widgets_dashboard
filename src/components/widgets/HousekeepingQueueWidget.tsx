/**
 * HousekeepingQueueWidget
 * Displays rooms waiting to be cleaned
 */

import { Sparkles, Clock, User, CheckCircle, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { Widget } from '../../lib/widgets/types';

interface HousekeepingQueueWidgetProps {
  widget: Widget;
}

interface QueueItem {
  id: string;
  roomNumber: string;
  type: 'checkout' | 'stayover' | 'turndown';
  priority: 'urgent' | 'high' | 'normal';
  assignee?: string;
  estimatedTime: number; // minutes
  nextArrival?: string;
}

// Mock data
const MOCK_QUEUE: QueueItem[] = [
  {
    id: '1',
    roomNumber: '304',
    type: 'checkout',
    priority: 'urgent',
    estimatedTime: 45,
    nextArrival: '2:00 PM',
  },
  {
    id: '2',
    roomNumber: '512',
    type: 'checkout',
    priority: 'urgent',
    assignee: 'Maria G.',
    estimatedTime: 45,
    nextArrival: '2:30 PM',
  },
  {
    id: '3',
    roomNumber: '218',
    type: 'checkout',
    priority: 'high',
    estimatedTime: 45,
    nextArrival: '3:00 PM',
  },
  {
    id: '4',
    roomNumber: '405',
    type: 'stayover',
    priority: 'normal',
    assignee: 'Juan R.',
    estimatedTime: 25,
  },
  {
    id: '5',
    roomNumber: '301',
    type: 'stayover',
    priority: 'normal',
    estimatedTime: 25,
  },
  {
    id: '6',
    roomNumber: '420',
    type: 'turndown',
    priority: 'normal',
    estimatedTime: 15,
  },
];

const TYPE_CONFIG = {
  checkout: { label: 'Checkout', color: 'text-purple-600', bg: 'bg-purple-100' },
  stayover: { label: 'Stayover', color: 'text-blue-600', bg: 'bg-blue-100' },
  turndown: { label: 'Turndown', color: 'text-gray-600', bg: 'bg-gray-100' },
};

const PRIORITY_CONFIG = {
  urgent: { label: 'Urgent', color: 'text-red-600', bg: 'bg-red-100', border: 'border-red-200' },
  high: { label: 'High', color: 'text-amber-600', bg: 'bg-amber-100', border: 'border-amber-200' },
  normal: { label: 'Normal', color: 'text-gray-600', bg: 'bg-gray-100', border: 'border-gray-200' },
};

export function HousekeepingQueueWidget({ widget }: HousekeepingQueueWidgetProps) {
  const queue = MOCK_QUEUE;

  // Group by type
  const grouped = {
    checkout: queue.filter((q) => q.type === 'checkout'),
    stayover: queue.filter((q) => q.type === 'stayover'),
    turndown: queue.filter((q) => q.type === 'turndown'),
  };

  return (
    <div className="h-full flex flex-col">
      {/* Summary */}
      <div className="flex gap-3 mb-4">
        {Object.entries(grouped).map(([type, items]) => {
          const config = TYPE_CONFIG[type as keyof typeof TYPE_CONFIG];
          return (
            <div
              key={type}
              className={cn('flex items-center gap-2 px-3 py-2 rounded-lg', config.bg)}
            >
              <span className={cn('text-xl font-bold', config.color)}>{items.length}</span>
              <span className={cn('text-xs', config.color)}>{config.label}</span>
            </div>
          );
        })}
      </div>

      {/* Queue List */}
      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3">
          {queue.map((item) => {
            const typeConfig = TYPE_CONFIG[item.type];
            const priorityConfig = PRIORITY_CONFIG[item.priority];
            return (
              <div
                key={item.id}
                className={cn(
                  'p-3 rounded-lg border-2',
                  item.priority === 'urgent' ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-bold text-gray-900">#{item.roomNumber}</span>
                  <span className={cn('text-xs px-2 py-0.5 rounded-full', typeConfig.bg, typeConfig.color)}>
                    {typeConfig.label}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  {item.priority !== 'normal' && (
                    <div className={cn('inline-flex px-1.5 py-0.5 rounded', priorityConfig.bg, priorityConfig.color)}>
                      {priorityConfig.label}
                    </div>
                  )}

                  {item.nextArrival && (
                    <div className="flex items-center gap-1 text-amber-600">
                      <ArrowRight className="w-3 h-3" />
                      Arrival at {item.nextArrival}
                    </div>
                  )}

                  <div className="flex items-center gap-1 text-gray-500">
                    <Clock className="w-3 h-3" />
                    ~{item.estimatedTime} min
                  </div>

                  {item.assignee ? (
                    <div className="flex items-center gap-1 text-green-600">
                      <User className="w-3 h-3" />
                      {item.assignee}
                    </div>
                  ) : (
                    <button className="flex items-center gap-1 text-blue-600 hover:underline">
                      <User className="w-3 h-3" />
                      Assign
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
