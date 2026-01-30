/**
 * RoomStatusWidget
 * Displays room availability and housekeeping status
 */

import { Bed, CheckCircle, Clock, Sparkles, AlertCircle } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { Widget } from '../../lib/widgets/types';

interface RoomStatusWidgetProps {
  widget: Widget;
}

type RoomStatus = 'available' | 'occupied' | 'cleaning' | 'maintenance' | 'checkout';

interface Room {
  id: string;
  number: string;
  status: RoomStatus;
  floor: number;
}

// Mock data
const MOCK_ROOMS: Room[] = [
  { id: '1', number: '101', status: 'available', floor: 1 },
  { id: '2', number: '102', status: 'occupied', floor: 1 },
  { id: '3', number: '103', status: 'cleaning', floor: 1 },
  { id: '4', number: '104', status: 'occupied', floor: 1 },
  { id: '5', number: '105', status: 'checkout', floor: 1 },
  { id: '6', number: '201', status: 'occupied', floor: 2 },
  { id: '7', number: '202', status: 'available', floor: 2 },
  { id: '8', number: '203', status: 'occupied', floor: 2 },
  { id: '9', number: '204', status: 'maintenance', floor: 2 },
  { id: '10', number: '205', status: 'occupied', floor: 2 },
  { id: '11', number: '301', status: 'cleaning', floor: 3 },
  { id: '12', number: '302', status: 'occupied', floor: 3 },
  { id: '13', number: '303', status: 'available', floor: 3 },
  { id: '14', number: '304', status: 'occupied', floor: 3 },
  { id: '15', number: '305', status: 'checkout', floor: 3 },
];

const STATUS_CONFIG: Record<RoomStatus, { color: string; bg: string; label: string; icon: React.ElementType }> = {
  available: { color: 'text-green-600', bg: 'bg-green-100', label: 'Available', icon: CheckCircle },
  occupied: { color: 'text-blue-600', bg: 'bg-blue-100', label: 'Occupied', icon: Bed },
  cleaning: { color: 'text-amber-600', bg: 'bg-amber-100', label: 'Cleaning', icon: Sparkles },
  maintenance: { color: 'text-red-600', bg: 'bg-red-100', label: 'Maintenance', icon: AlertCircle },
  checkout: { color: 'text-purple-600', bg: 'bg-purple-100', label: 'Checkout', icon: Clock },
};

export function RoomStatusWidget({ widget: _widget }: RoomStatusWidgetProps) {
  const rooms = MOCK_ROOMS;

  // Count by status
  const statusCounts = rooms.reduce((acc, room) => {
    acc[room.status] = (acc[room.status] || 0) + 1;
    return acc;
  }, {} as Record<RoomStatus, number>);

  return (
    <div className="h-full flex flex-col">
      {/* Status Summary */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {Object.entries(statusCounts).map(([status, count]) => {
          const config = STATUS_CONFIG[status as RoomStatus];
          return (
            <div
              key={status}
              className={cn('flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium', config.bg, config.color)}
            >
              <config.icon className="w-3 h-3" />
              {count} {config.label}
            </div>
          );
        })}
      </div>

      {/* Room Grid */}
      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-5 gap-2">
          {rooms.map((room) => {
            const config = STATUS_CONFIG[room.status];
            return (
              <div
                key={room.id}
                className={cn(
                  'p-2 rounded-lg border text-center cursor-pointer hover:shadow-md transition-shadow',
                  config.bg,
                  'border-transparent'
                )}
                title={`${room.number} - ${config.label}`}
              >
                <div className={cn('text-sm font-bold', config.color)}>{room.number}</div>
                <config.icon className={cn('w-4 h-4 mx-auto mt-1', config.color)} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
