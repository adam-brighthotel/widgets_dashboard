/**
 * RevenueWidget
 * Displays today's revenue vs target
 */

import { DollarSign, TrendingUp, TrendingDown, Target } from 'lucide-react';
import { cn, formatCurrency } from '../../lib/utils';
import type { Widget } from '../../lib/widgets/types';

interface RevenueWidgetProps {
  widget: Widget;
}

// Mock data
const MOCK_DATA = {
  value: 24500,
  target: 28000,
  trend: 'up' as const,
  trendValue: '+12%',
  breakdown: {
    rooms: 18200,
    fnb: 4100,
    other: 2200,
  },
};

export function RevenueWidget({ widget: _widget }: RevenueWidgetProps) {
  const data = MOCK_DATA;
  const percentOfTarget = Math.round((data.value / data.target) * 100);

  return (
    <div className="h-full flex flex-col justify-center">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-2">
          <DollarSign className="w-6 h-6 text-green-600" />
        </div>

        <div className="text-2xl font-bold text-gray-900 mb-1">
          {formatCurrency(data.value)}
        </div>

        <div className="text-xs text-gray-500 mb-3">
          <Target className="w-3 h-3 inline mr-1" />
          {percentOfTarget}% of {formatCurrency(data.target)} target
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
          <div
            className={cn(
              'h-full rounded-full transition-all',
              percentOfTarget >= 100 ? 'bg-green-500' : percentOfTarget >= 75 ? 'bg-blue-500' : 'bg-amber-500'
            )}
            style={{ width: `${Math.min(percentOfTarget, 100)}%` }}
          />
        </div>

        <div
          className={cn(
            'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
            data.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          )}
        >
          {data.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {data.trendValue} vs yesterday
        </div>
      </div>
    </div>
  );
}
