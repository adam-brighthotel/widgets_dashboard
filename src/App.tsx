/**
 * Widget Dashboard App
 * Main application component
 */

import { useState } from 'react';
import { DashboardHeader } from './components/dashboard/DashboardHeader';
import { DashboardGrid } from './components/dashboard/DashboardGrid';
import { TemplateSelector } from './components/dashboard/TemplateSelector';
import { WidgetPicker } from './components/dashboard/WidgetPicker';
import { useDashboardStore } from './lib/stores/dashboardStore';
import './index.css';

function App() {
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showWidgetPicker, setShowWidgetPicker] = useState(false);
  const { isEditMode } = useDashboardStore();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <DashboardHeader
        onOpenTemplateSelector={() => setShowTemplateSelector(true)}
        onOpenWidgetPicker={() => setShowWidgetPicker(true)}
      />

      {/* Edit Mode Banner */}
      {isEditMode && (
        <div className="bg-blue-50 border-b border-blue-100 px-4 py-2">
          <p className="text-sm text-blue-700 text-center">
            <strong>Edit Mode:</strong> Drag widgets to rearrange, resize, or remove them. Click "Done" when finished.
          </p>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto">
        <DashboardGrid />
      </main>

      {/* Modals */}
      <TemplateSelector
        isOpen={showTemplateSelector}
        onClose={() => setShowTemplateSelector(false)}
      />
      <WidgetPicker
        isOpen={showWidgetPicker}
        onClose={() => setShowWidgetPicker(false)}
      />
    </div>
  );
}

export default App;
