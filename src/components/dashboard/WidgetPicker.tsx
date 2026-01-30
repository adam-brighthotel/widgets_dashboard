/**
 * WidgetPicker
 * Modal for adding new widgets to the dashboard
 */

import {
  LogIn,
  LogOut,
  Bed,
  Bell,
  Percent,
  DollarSign,
  CheckSquare,
  MessageCircle,
  Sparkles,
  Building,
  X,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useDashboardStore } from '../../lib/stores/dashboardStore';
import { WIDGET_METADATA } from '../../lib/widgets/registry';
import { generateId } from '../../lib/utils';
import type { WidgetType } from '../../lib/widgets/types';

interface WidgetPickerProps {
  isOpen: boolean;
  onClose: () => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  'log-in': LogIn,
  'log-out': LogOut,
  bed: Bed,
  bell: Bell,
  percent: Percent,
  'dollar-sign': DollarSign,
  'check-square': CheckSquare,
  'message-circle': MessageCircle,
  sparkles: Sparkles,
  building: Building,
};

const CATEGORY_ORDER = ['Operations', 'Metrics', 'Communication'];

export function WidgetPicker({ isOpen, onClose }: WidgetPickerProps) {
  const { addWidget, widgets } = useDashboardStore();

  const handleAddWidget = (type: WidgetType) => {
    const metadata = WIDGET_METADATA[type];
    if (!metadata) return;

    addWidget({
      id: generateId(),
      type,
      title: metadata.name,
      size: metadata.defaultSize,
      position: { x: 0, y: widgets.length },
    });

    onClose();
  };

  // Group widgets by category
  const widgetsByCategory: Record<string, (typeof WIDGET_METADATA)[WidgetType][]> = {
    Operations: [],
    Metrics: [],
    Communication: [],
  };

  Object.values(WIDGET_METADATA).forEach((widget) => {
    if (['check-ins', 'departures', 'room-status', 'housekeeping-queue'].includes(widget.type)) {
      widgetsByCategory['Operations'].push(widget);
    } else if (['occupancy', 'revenue', 'property-overview'].includes(widget.type)) {
      widgetsByCategory['Metrics'].push(widget);
    } else {
      widgetsByCategory['Communication'].push(widget);
    }
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Add Widget</h2>
            <p className="text-sm text-gray-500">Choose a widget to add to your dashboard</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Widget List */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {CATEGORY_ORDER.map((category) => (
            <div key={category} className="mb-6 last:mb-0">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                {category}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {widgetsByCategory[category].map((widget) => {
                  const Icon = ICON_MAP[widget.icon] || Bell;
                  return (
                    <button
                      key={widget.type}
                      onClick={() => handleAddWidget(widget.type)}
                      className="flex items-start gap-3 p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all text-left group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 group-hover:text-blue-900">
                          {widget.name}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          {widget.description}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          Size: {widget.defaultSize}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
