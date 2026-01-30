/**
 * WidgetWrapper
 * Wrapper component for widgets with drag/resize capabilities
 */

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Maximize2, Minimize2, X, Settings } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useDashboardStore } from '../../lib/stores/dashboardStore';
import type { Widget, WidgetSize } from '../../lib/widgets/types';
import { GRID_SIZES } from '../../lib/widgets/types';

interface WidgetWrapperProps {
  widget: Widget;
  children: React.ReactNode;
  onClick?: () => void;
}

const SIZE_CLASSES: Record<WidgetSize, string> = {
  sm: 'col-span-1 row-span-1',
  md: 'col-span-2 row-span-1',
  lg: 'col-span-2 row-span-2',
  xl: 'col-span-4 row-span-2',
};

export function WidgetWrapper({ widget, children, onClick }: WidgetWrapperProps) {
  const { isEditMode, removeWidget, resizeWidget, selectWidget, selectedWidgetId } =
    useDashboardStore();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: widget.id,
    disabled: !isEditMode,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const isSelected = selectedWidgetId === widget.id;

  const handleClick = () => {
    if (!isEditMode && onClick) {
      onClick();
    }
    if (isEditMode) {
      selectWidget(widget.id);
    }
  };

  const cycleSize = () => {
    const sizes: WidgetSize[] = ['sm', 'md', 'lg', 'xl'];
    const currentIndex = sizes.indexOf(widget.size);
    const nextIndex = (currentIndex + 1) % sizes.length;
    resizeWidget(widget.id, sizes[nextIndex]);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'relative bg-white rounded-xl border shadow-sm transition-all',
        SIZE_CLASSES[widget.size],
        isDragging && 'opacity-50 shadow-lg z-50',
        isEditMode && 'cursor-move',
        isEditMode && isSelected && 'ring-2 ring-blue-500 border-blue-300',
        !isEditMode && 'hover:shadow-md cursor-pointer',
        'overflow-hidden'
      )}
      onClick={handleClick}
    >
      {/* Widget Header */}
      <div
        className={cn(
          'flex items-center justify-between px-4 py-3 border-b border-gray-100',
          isEditMode && 'bg-gray-50'
        )}
      >
        <div className="flex items-center gap-2">
          {isEditMode && (
            <button
              className="p-1 hover:bg-gray-200 rounded cursor-grab active:cursor-grabbing"
              {...attributes}
              {...listeners}
            >
              <GripVertical className="w-4 h-4 text-gray-400" />
            </button>
          )}
          <h3 className="font-semibold text-gray-900 text-sm">{widget.title}</h3>
        </div>

        {isEditMode && (
          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                cycleSize();
              }}
              className="p-1.5 hover:bg-gray-200 rounded text-gray-500"
              title="Resize widget"
            >
              {widget.size === 'sm' || widget.size === 'md' ? (
                <Maximize2 className="w-3.5 h-3.5" />
              ) : (
                <Minimize2 className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeWidget(widget.id);
              }}
              className="p-1.5 hover:bg-red-100 hover:text-red-600 rounded text-gray-500"
              title="Remove widget"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Widget Content */}
      <div className="p-4 h-[calc(100%-3.5rem)] overflow-auto">{children}</div>
    </div>
  );
}
