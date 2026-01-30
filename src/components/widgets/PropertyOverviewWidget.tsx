/**
 * PropertyOverviewWidget
 * Multi-property summary view for GMs with hotel color coding
 */

import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { cn, formatCurrency, formatPercent } from '../../lib/utils';
import { useDashboardStore } from '../../lib/stores/dashboardStore';
import { getHotelColorById } from '../../lib/hotelColors';
import { SortControls } from '../shared/SortControls';
import type { Widget } from '../../lib/widgets/types';

interface PropertyOverviewWidgetProps {
  widget: Widget;
}

interface PropertySummary {
  id: string;
  name: string;
  shortName: string;
  occupancy: number;
  occupancyTrend: 'up' | 'down' | 'flat';
  revenue: number;
  revenueTrend: 'up' | 'down' | 'flat';
  checkIns: number;
  checkOuts: number;
  alerts: number;
  alertSeverity: 'none' | 'low' | 'medium' | 'high';
}

// Mock data
const MOCK_PROPERTIES: PropertySummary[] = [
  {
    id: 'prop-1',
    name: 'Downtown Hotel',
    shortName: 'DTH',
    occupancy: 85,
    occupancyTrend: 'up',
    revenue: 32500,
    revenueTrend: 'up',
    checkIns: 24,
    checkOuts: 18,
    alerts: 2,
    alertSeverity: 'medium',
  },
  {
    id: 'prop-2',
    name: 'Airport Inn',
    shortName: 'API',
    occupancy: 72,
    occupancyTrend: 'down',
    revenue: 18200,
    revenueTrend: 'flat',
    checkIns: 15,
    checkOuts: 12,
    alerts: 0,
    alertSeverity: 'none',
  },
  {
    id: 'prop-3',
    name: 'Beach Resort',
    shortName: 'BCH',
    occupancy: 91,
    occupancyTrend: 'up',
    revenue: 45800,
    revenueTrend: 'up',
    checkIns: 32,
    checkOuts: 28,
    alerts: 1,
    alertSeverity: 'low',
  },
];

export function PropertyOverviewWidget({ widget: _widget }: PropertyOverviewWidgetProps) {
  const { selectedPropertyIds, hotelColors, sortField, sortDirection } = useDashboardStore();

  // Filter by selected properties
  const filteredProperties = MOCK_PROPERTIES.filter(p => selectedPropertyIds.includes(p.id));

  // Sort the data
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'occupancy':
        comparison = a.occupancy - b.occupancy;
        break;
      case 'revenue':
        comparison = a.revenue - b.revenue;
        break;
      case 'checkIns':
        comparison = a.checkIns - b.checkIns;
        break;
      case 'alerts':
        comparison = a.alerts - b.alerts;
        break;
      default:
        comparison = a.name.localeCompare(b.name);
    }
    return sortDirection === 'asc' ? comparison : -comparison;
  });

  // Portfolio totals
  const totals = sortedProperties.reduce(
    (acc, p) => ({
      revenue: acc.revenue + p.revenue,
      checkIns: acc.checkIns + p.checkIns,
      checkOuts: acc.checkOuts + p.checkOuts,
      alerts: acc.alerts + p.alerts,
    }),
    { revenue: 0, checkIns: 0, checkOuts: 0, alerts: 0 }
  );

  const avgOccupancy = sortedProperties.length > 0
    ? Math.round(sortedProperties.reduce((sum, p) => sum + p.occupancy, 0) / sortedProperties.length)
    : 0;

  const TrendIcon = ({ trend }: { trend: 'up' | 'down' | 'flat' }) => {
    if (trend === 'up') return <TrendingUp className="w-3 h-3 text-green-500" />;
    if (trend === 'down') return <TrendingDown className="w-3 h-3 text-red-500" />;
    return null;
  };

  return (
    <div className="h-full flex flex-col">
      {/* Portfolio Summary */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        <div className="bg-blue-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-blue-600">{formatPercent(avgOccupancy)}</div>
          <div className="text-xs text-blue-600">Avg Occupancy</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-green-600">{formatCurrency(totals.revenue)}</div>
          <div className="text-xs text-green-600">Total Revenue</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-purple-600">{totals.checkIns}</div>
          <div className="text-xs text-purple-600">Check-ins</div>
        </div>
        <div className="bg-orange-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-orange-600">{totals.checkOuts}</div>
          <div className="text-xs text-orange-600">Check-outs</div>
        </div>
      </div>

      {/* Sort Controls */}
      <div className="mb-3">
        <SortControls
          options={[
            { field: 'name', label: 'Name' },
            { field: 'occupancy', label: 'Occupancy' },
            { field: 'revenue', label: 'Revenue' },
            { field: 'alerts', label: 'Alerts' },
          ]}
          compact
        />
      </div>

      {/* Properties Table */}
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-gray-500 border-b">
              <th className="pb-2 font-medium">Property</th>
              <th className="pb-2 font-medium text-center">Occupancy</th>
              <th className="pb-2 font-medium text-right">Revenue</th>
              <th className="pb-2 font-medium text-center">In/Out</th>
              <th className="pb-2 font-medium text-center">Alerts</th>
            </tr>
          </thead>
          <tbody>
            {sortedProperties.map((property) => {
              const colorId = hotelColors[property.id] || 'blue';
              const color = getHotelColorById(colorId);

              return (
                <tr
                  key={property.id}
                  className={cn('border-b border-gray-100 hover:bg-gray-50 cursor-pointer', color.bgHover)}
                >
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className={cn('w-8 h-8 rounded flex items-center justify-center', color.bg)}>
                        <span className={cn('w-3 h-3 rounded-full', color.primary.replace('text-', 'bg-'))} />
                      </div>
                      <div>
                        <div className={cn('font-semibold', color.primary)}>{property.shortName}</div>
                        <div className="text-xs text-gray-500">{property.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-center">
                    <div className="inline-flex items-center gap-1">
                      <span
                        className={cn(
                          'font-semibold',
                          property.occupancy >= 80 ? 'text-green-600' : property.occupancy >= 60 ? 'text-amber-600' : 'text-red-600'
                        )}
                      >
                        {property.occupancy}%
                      </span>
                      <TrendIcon trend={property.occupancyTrend} />
                    </div>
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <span className="font-medium text-gray-900">
                        {formatCurrency(property.revenue)}
                      </span>
                      <TrendIcon trend={property.revenueTrend} />
                    </div>
                  </td>
                  <td className="py-3 text-center">
                    <span className="text-green-600">{property.checkIns}</span>
                    <span className="text-gray-400 mx-1">/</span>
                    <span className="text-orange-600">{property.checkOuts}</span>
                  </td>
                  <td className="py-3 text-center">
                    {property.alerts > 0 ? (
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs',
                          property.alertSeverity === 'high' && 'bg-red-100 text-red-700',
                          property.alertSeverity === 'medium' && 'bg-amber-100 text-amber-700',
                          property.alertSeverity === 'low' && 'bg-blue-100 text-blue-700'
                        )}
                      >
                        <AlertCircle className="w-3 h-3" />
                        {property.alerts}
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
