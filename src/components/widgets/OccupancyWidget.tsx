/**
 * OccupancyWidget
 * Displays current occupancy rate with trend
 */

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { Widget } from '../../lib/widgets/types';

interface OccupancyWidgetProps {
  widget: Widget;
}

// Mock data
const MOCK_DATA: {
  value: number;
  target: number;
  trend: 'up' | 'down' | 'flat';
  trendValue: string;
  previousDay: number;
} = {
  value: 78,
  target: 85,
  trend: 'up',
  trendValue: '+5%',
  previousDay: 73,
};

export function OccupancyWidget({ widget: _widget }: OccupancyWidgetProps) {
  const data = MOCK_DATA;

  const TrendIcon = data.trend === 'up' ? TrendingUp : data.trend === 'down' ? TrendingDown : Minus;

  return (
    <div className="h-full flex flex-col justify-center">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 mb-3">
          <span className="text-2xl font-bold text-white">{data.value}%</span>
        </div>

        <div className="text-sm text-gray-500 mb-2">
          Target: <span className="font-medium text-gray-700">{data.target}%</span>
        </div>

        <div
          className={cn(
            'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
            data.trend === 'up' && 'bg-green-100 text-green-700',
            data.trend === 'down' && 'bg-red-100 text-red-700',
            data.trend === 'flat' && 'bg-gray-100 text-gray-700'
          )}
        >
          <TrendIcon className="w-3 h-3" />
          {data.trendValue} vs yesterday
        </div>
      </div>
    </div>
  );
}
