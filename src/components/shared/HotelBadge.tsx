/**
 * HotelBadge
 * Displays a hotel name with consistent color coding
 */

import { cn } from '../../lib/utils';
import { useDashboardStore } from '../../lib/stores/dashboardStore';
import { getHotelColorById } from '../../lib/hotelColors';

interface HotelBadgeProps {
  propertyId: string;
  showName?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function HotelBadge({ propertyId, showName = true, size = 'sm', className }: HotelBadgeProps) {
  const { properties, hotelColors } = useDashboardStore();

  const property = properties.find(p => p.id === propertyId);
  const colorId = hotelColors[propertyId] || 'blue';
  const color = getHotelColorById(colorId);

  if (!property) return null;

  const sizeClasses = {
    sm: 'text-xs px-1.5 py-0.5',
    md: 'text-sm px-2 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-medium',
        color.badge,
        color.badgeText,
        sizeClasses[size],
        className
      )}
    >
      <span
        className={cn('w-2 h-2 rounded-full', color.primary.replace('text-', 'bg-'))}
      />
      {showName ? property.shortName : null}
    </span>
  );
}

/**
 * HotelColorDot
 * Just the colored dot indicator
 */
export function HotelColorDot({ propertyId, size = 'sm' }: { propertyId: string; size?: 'sm' | 'md' | 'lg' }) {
  const { hotelColors } = useDashboardStore();
  const colorId = hotelColors[propertyId] || 'blue';
  const color = getHotelColorById(colorId);

  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };

  return (
    <span
      className={cn(
        'inline-block rounded-full',
        color.primary.replace('text-', 'bg-'),
        sizeClasses[size]
      )}
    />
  );
}

/**
 * HotelColorBar
 * A colored bar/border indicator for sections
 */
export function HotelColorBar({ propertyId, orientation = 'left' }: { propertyId: string; orientation?: 'left' | 'top' }) {
  const { hotelColors } = useDashboardStore();
  const colorId = hotelColors[propertyId] || 'blue';
  const color = getHotelColorById(colorId);

  if (orientation === 'top') {
    return (
      <div className={cn('h-1 w-full rounded-t', color.primary.replace('text-', 'bg-'))} />
    );
  }

  return (
    <div className={cn('w-1 h-full rounded-l', color.primary.replace('text-', 'bg-'))} />
  );
}
