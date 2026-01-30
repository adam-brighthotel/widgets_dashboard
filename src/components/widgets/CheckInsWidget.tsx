/**
 * CheckInsWidget
 * Displays today's arrivals with status indicators, grouped by hotel
 */

import { LogIn, CheckCircle, Clock, CreditCard, IdCard } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useDashboardStore } from '../../lib/stores/dashboardStore';
import { getHotelColorById } from '../../lib/hotelColors';
import { SortControls } from '../shared/SortControls';
import type { Widget, ActionableItem } from '../../lib/widgets/types';

interface CheckInsWidgetProps {
  widget: Widget;
}

interface HotelCheckInData {
  propertyId: string;
  total: number;
  ready: number;
  noDeposit: number;
  noId: number;
  items: ActionableItem[];
}

// Mock data per hotel
const MOCK_HOTEL_DATA: HotelCheckInData[] = [
  {
    propertyId: 'prop-1',
    total: 24,
    ready: 18,
    noDeposit: 4,
    noId: 2,
    items: [
      {
        id: '1',
        label: 'John Smith',
        sublabel: 'Room 304 • 2:00 PM',
        status: 'warning',
        actions: [{ type: 'send_message', label: 'Send Reminder', template: 'deposit_reminder' }],
        metadata: { issue: 'No deposit', propertyId: 'prop-1' },
      },
      {
        id: '2',
        label: 'Sarah Johnson',
        sublabel: 'Room 512 • 3:00 PM',
        status: 'critical',
        actions: [{ type: 'send_message', label: 'Request ID', template: 'id_request' }],
        metadata: { issue: 'Missing ID', propertyId: 'prop-1' },
      },
    ],
  },
  {
    propertyId: 'prop-2',
    total: 15,
    ready: 12,
    noDeposit: 2,
    noId: 1,
    items: [
      {
        id: '3',
        label: 'Michael Chen',
        sublabel: 'Room 201 • 3:30 PM',
        status: 'warning',
        actions: [{ type: 'send_message', label: 'Send Reminder', template: 'deposit_reminder' }],
        metadata: { issue: 'No deposit', propertyId: 'prop-2' },
      },
    ],
  },
  {
    propertyId: 'prop-3',
    total: 32,
    ready: 28,
    noDeposit: 3,
    noId: 1,
    items: [
      {
        id: '4',
        label: 'Emma Wilson',
        sublabel: 'Room 108 • 1:00 PM',
        status: 'warning',
        actions: [{ type: 'send_message', label: 'Send Reminder', template: 'deposit_reminder' }],
        metadata: { issue: 'No deposit', propertyId: 'prop-3' },
      },
      {
        id: '5',
        label: 'David Lee',
        sublabel: 'Room 215 • 4:00 PM',
        status: 'critical',
        actions: [{ type: 'send_message', label: 'Request ID', template: 'id_request' }],
        metadata: { issue: 'Missing ID', propertyId: 'prop-3' },
      },
    ],
  },
];

export function CheckInsWidget({ widget: _widget }: CheckInsWidgetProps) {
  const { selectedPropertyIds, hotelColors, properties, sortField, sortDirection } = useDashboardStore();

  // Filter by selected properties
  const filteredData = MOCK_HOTEL_DATA.filter(d => selectedPropertyIds.includes(d.propertyId));

  // Sort the data
  const sortedData = [...filteredData].sort((a, b) => {
    const propA = properties.find(p => p.id === a.propertyId);
    const propB = properties.find(p => p.id === b.propertyId);

    let comparison = 0;
    switch (sortField) {
      case 'name':
        comparison = (propA?.name || '').localeCompare(propB?.name || '');
        break;
      case 'checkIns':
        comparison = a.total - b.total;
        break;
      case 'alerts':
        comparison = a.items.length - b.items.length;
        break;
      default:
        comparison = a.total - b.total;
    }
    return sortDirection === 'asc' ? comparison : -comparison;
  });

  // Totals
  const totals = sortedData.reduce(
    (acc, d) => ({
      total: acc.total + d.total,
      ready: acc.ready + d.ready,
      noDeposit: acc.noDeposit + d.noDeposit,
      noId: acc.noId + d.noId,
    }),
    { total: 0, ready: 0, noDeposit: 0, noId: 0 }
  );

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
      {/* Header with totals */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
            <LogIn className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">{totals.total}</div>
            <div className="text-xs text-gray-500">Check-ins today</div>
          </div>
        </div>
        <div className="flex gap-1.5">
          <div className="px-2 py-1 rounded-md text-xs font-medium bg-green-50 text-green-700">
            {totals.ready} Ready
          </div>
          <div className="px-2 py-1 rounded-md text-xs font-medium bg-amber-50 text-amber-700">
            {totals.noDeposit} No Deposit
          </div>
          <div className="px-2 py-1 rounded-md text-xs font-medium bg-red-50 text-red-700">
            {totals.noId} No ID
          </div>
        </div>
      </div>

      {/* Sort Controls */}
      <div className="mb-3">
        <SortControls
          options={[
            { field: 'name', label: 'Name' },
            { field: 'checkIns', label: 'Count' },
            { field: 'alerts', label: 'Alerts' },
          ]}
          compact
        />
      </div>

      {/* Per-hotel data */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {sortedData.map((hotel) => {
          const colorId = hotelColors[hotel.propertyId] || 'blue';
          const color = getHotelColorById(colorId);
          const property = properties.find(p => p.id === hotel.propertyId);

          return (
            <div
              key={hotel.propertyId}
              className={cn('rounded-lg border overflow-hidden', color.border)}
            >
              {/* Hotel header */}
              <div className={cn('px-3 py-2 flex items-center justify-between', color.bg)}>
                <div className="flex items-center gap-2">
                  <span className={cn('w-2 h-2 rounded-full', color.primary.replace('text-', 'bg-'))} />
                  <span className={cn('font-semibold text-sm', color.primary)}>
                    {property?.shortName}
                  </span>
                  <span className="text-xs text-gray-500">{property?.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={cn('text-lg font-bold', color.primary)}>{hotel.total}</span>
                  {hotel.items.length > 0 && (
                    <span className="px-1.5 py-0.5 rounded text-xs bg-red-100 text-red-700">
                      {hotel.items.length} alerts
                    </span>
                  )}
                </div>
              </div>

              {/* Actionable items for this hotel */}
              {hotel.items.length > 0 && (
                <div className="p-2 space-y-1.5 bg-white">
                  {hotel.items.map((item) => (
                    <div
                      key={item.id}
                      className={cn(
                        'p-2 rounded border flex items-center justify-between text-sm',
                        item.status === 'warning' && 'bg-amber-50 border-amber-200',
                        item.status === 'critical' && 'bg-red-50 border-red-200'
                      )}
                    >
                      <div className="flex items-center gap-2">
                        {getStatusIcon(item.status)}
                        <div>
                          <div className="font-medium text-gray-900">{item.label}</div>
                          <div className="text-xs text-gray-500">{item.sublabel}</div>
                        </div>
                      </div>
                      <span className="text-xs text-gray-600 bg-white px-2 py-0.5 rounded border">
                        {item.metadata?.issue as string}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
