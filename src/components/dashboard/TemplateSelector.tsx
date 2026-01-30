/**
 * TemplateSelector
 * Modal for selecting a dashboard template
 */

import { Briefcase, UserCheck, Sparkles, Layout } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useDashboardStore } from '../../lib/stores/dashboardStore';
import { DASHBOARD_TEMPLATES } from '../../lib/widgets/templates';
import type { DashboardTemplate } from '../../lib/widgets/types';

interface TemplateSelectorProps {
  isOpen: boolean;
  onClose: () => void;
}

const ROLE_ICONS: Record<DashboardTemplate['role'], React.ElementType> = {
  gm: Briefcase,
  front_desk: UserCheck,
  housekeeping: Sparkles,
  custom: Layout,
};

const ROLE_COLORS: Record<DashboardTemplate['role'], string> = {
  gm: 'from-blue-500 to-indigo-600',
  front_desk: 'from-green-500 to-emerald-600',
  housekeeping: 'from-amber-500 to-orange-600',
  custom: 'from-gray-500 to-gray-600',
};

export function TemplateSelector({ isOpen, onClose }: TemplateSelectorProps) {
  const { loadTemplate, currentTemplateId } = useDashboardStore();

  const handleSelect = (template: DashboardTemplate) => {
    loadTemplate(template);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b bg-gradient-to-r from-gray-50 to-white">
          <h2 className="text-xl font-bold text-gray-900">Choose Your Dashboard</h2>
          <p className="text-sm text-gray-500 mt-1">
            Select a template based on your role. You can customize it later.
          </p>
        </div>

        {/* Templates Grid */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {DASHBOARD_TEMPLATES.map((template) => {
            const Icon = ROLE_ICONS[template.role];
            const isSelected = currentTemplateId === template.id;

            return (
              <button
                key={template.id}
                onClick={() => handleSelect(template)}
                className={cn(
                  'p-5 rounded-xl border-2 text-left transition-all hover:shadow-lg',
                  isSelected
                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                    : 'border-gray-200 hover:border-blue-300 bg-white'
                )}
              >
                {/* Icon */}
                <div
                  className={cn(
                    'w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br',
                    ROLE_COLORS[template.role]
                  )}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-semibold text-gray-900 mb-1">{template.name}</h3>
                <p className="text-sm text-gray-500">{template.description}</p>

                {/* Widget count */}
                <div className="mt-3 text-xs text-gray-400">
                  {template.widgets.length} widgets
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
