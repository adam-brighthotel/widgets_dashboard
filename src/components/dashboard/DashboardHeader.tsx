/**
 * DashboardHeader
 * Top navigation bar with property selector and controls
 */

import { useState } from 'react';
import {
  LayoutDashboard,
  Settings,
  Plus,
  Pencil,
  Check,
  Building,
  ChevronDown,
  Bell,
  User,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useDashboardStore } from '../../lib/stores/dashboardStore';
import { DASHBOARD_TEMPLATES, getTemplateById } from '../../lib/widgets/templates';

interface DashboardHeaderProps {
  onOpenTemplateSelector: () => void;
  onOpenWidgetPicker: () => void;
}

export function DashboardHeader({
  onOpenTemplateSelector,
  onOpenWidgetPicker,
}: DashboardHeaderProps) {
  const {
    isEditMode,
    setEditMode,
    currentTemplateId,
    properties,
    selectedPropertyIds,
    toggleProperty,
  } = useDashboardStore();

  const [showPropertyDropdown, setShowPropertyDropdown] = useState(false);

  const currentTemplate = currentTemplateId ? getTemplateById(currentTemplateId) : null;

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Left: Logo & Template */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900">Dashboard</span>
          </div>

          <div className="h-6 w-px bg-gray-200" />

          {/* Template Selector */}
          <button
            onClick={onOpenTemplateSelector}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <span className="text-sm font-medium text-gray-700">
              {currentTemplate?.name || 'Select Template'}
            </span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Center: Property Selector */}
        <div className="relative">
          <button
            onClick={() => setShowPropertyDropdown(!showPropertyDropdown)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
          >
            <Building className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">
              {selectedPropertyIds.length === properties.length
                ? 'All Properties'
                : `${selectedPropertyIds.length} Properties`}
            </span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>

          {showPropertyDropdown && (
            <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
              <div className="px-3 pb-2 border-b">
                <span className="text-xs font-semibold text-gray-500 uppercase">
                  Select Properties
                </span>
              </div>
              <div className="py-1">
                {properties.map((property) => {
                  const isSelected = selectedPropertyIds.includes(property.id);
                  return (
                    <button
                      key={property.id}
                      onClick={() => toggleProperty(property.id)}
                      className="w-full flex items-center justify-between px-3 py-2 hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={cn(
                            'w-4 h-4 rounded border flex items-center justify-center',
                            isSelected
                              ? 'bg-blue-500 border-blue-500'
                              : 'border-gray-300'
                          )}
                        >
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <span className="text-sm text-gray-700">{property.name}</span>
                      </div>
                      <span className="text-xs text-gray-400">{property.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {isEditMode ? (
            <>
              <button
                onClick={onOpenWidgetPicker}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span className="text-sm font-medium">Add Widget</span>
              </button>
              <button
                onClick={() => setEditMode(false)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-colors"
              >
                <Check className="w-4 h-4" />
                <span className="text-sm font-medium">Done</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setEditMode(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <Pencil className="w-4 h-4" />
                <span className="text-sm font-medium">Customize</span>
              </button>
              <button className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <button className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
                <User className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
