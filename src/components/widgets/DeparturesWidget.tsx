/**
 * DeparturesWidget
 * Displays today's checkouts and late checkout alerts, grouped by hotel
 */

import { LogOut, Clock, AlertTriangle } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useDashboardStore } from '../../lib/stores/dashboardStore';
import { getHotelColorById } from '../../lib/hotelColors';
import { SortControls } from '../shared/SortControls';
import type { Widget, ActionableItem } from '../../lib/widgets/types';

interface DeparturesWidgetProps {
  widget: Widget;
}

interface HotelDepartureData {
  propertyId: string;
  total: number;
  checkedOut: number;
  pending: number;
  late: number;
  items: ActionableItem[];
}

// Mock data per hotel
const MOCK_HOTEL_DATA: HotelDepartureData[] = [
  {
    propertyId: 'prop-1',
    total: 18,
    checkedOut: 12,
    pending: 4,
    late: 2,
    items: [
      {
        id: '1',
        label: 'Room 405 - Williams',
        sublabel: 'Checkout was 11:00 AM • 45 min late',
        status: 'warning',
        actions: [{ type: 'send_message', label: 'Send Reminder', template: 'checkout_reminder' }],
        metadata: { propertyId: 'prop-1' },
      },
    ],
  },
  {
    propertyId: 'prop-2',
    total: 12,
    checkedOut: 10,
    pending: 2,
    late: 0,
    items: [],
  },
  {
    propertyId: 'prop-3',
    total: 28,
    checkedOut: 20,
    pending: 5,
    late: 3,
    items: [
      {
        id: '2',
        label: 'Room 218 - Garcia',
        sublabel: 'Checkout was 11:00 AM • 30 min late',
        status: 'warning',
        actions: [{ type: 'send_message', label: 'Send Reminder', template: 'checkout_reminder' }],
        metadata: { propertyId: 'prop-3' },
      },
      {
        id: '3',
        label: 'Room 301 - Thompson',
        sublabel: 'Checkout was 10:00 AM • 90 min late',
        status: 'critical',
        actions: [{ type: 'call_guest', label: 'Call Guest' }],
        metadata: { propertyId: 'prop-3' },
      },
    ],
  },
];

export function DeparturesWidget({ widget: _widget }: DeparturesWidgetProps) {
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
      case 'checkOuts':
        comparison = a.total - b.total;
        break;
      case 'alerts':
        comparison = a.late - b.late;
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
      checkedOut: acc.checkedOut + d.checkedOut,
      pending: acc.pending + d.pending,
      late: acc.late + d.late,
    }),
    { total: 0, checkedOut: 0, pending: 0, late: 0 }
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header with totals */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
            <LogOut className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">{totals.total}</div>
            <div className="text-xs text-gray-500">Departures today</div>
          </div>
        </div>
        <div className="flex gap-1.5">
          <div className="px-2 py-1 rounded-md text-xs font-medium bg-green-50 text-green-700">
            {totals.checkedOut} Out
          </div>
          <div className="px-2 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700">
            {totals.pending} Pending
          </div>
          <div className="px-2 py-1 rounded-md text-xs font-medium bg-amber-50 text-amber-700">
            {totals.late} Late
          </div>
        </div>
      </div>

      {/* Sort Controls */}
      <div className="mb-3">
        <SortControls
          options={[
            { field: 'name', label: 'Name' },
            { field: 'checkOuts', label: 'Count' },
            { field: 'alerts', label: 'Late' },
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
                  {hotel.late > 0 && (
                    <span className="px-1.5 py-0.5 rounded text-xs bg-amber-100 text-amber-700 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      {hotel.late} late
                    </span>
                  )}
                </div>
              </div>

              {/* Late checkouts for this hotel */}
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
                        <Clock className={cn('w-4 h-4', item.status === 'critical' ? 'text-red-500' : 'text-amber-500')} />
                        <div>
                          <div className="font-medium text-gray-900">{item.label}</div>
                          <div className={cn('text-xs', item.status === 'critical' ? 'text-red-700' : 'text-amber-700')}>
                            {item.sublabel}
                          </div>
                        </div>
                      </div>
                      <button className="text-xs bg-white text-amber-700 px-2 py-1 rounded border border-amber-300 hover:bg-amber-100">
                        Remind
                      </button>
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
