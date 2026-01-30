/**
 * Dashboard Store
 * Zustand store for managing dashboard layout and widget state
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Widget, DashboardTemplate, Property, WidgetSize } from '../widgets/types';
import { FRONT_DESK_TEMPLATE, createLayoutFromTemplate } from '../widgets/templates';
import { DEFAULT_HOTEL_COLORS } from '../hotelColors';

export type SortField = 'name' | 'occupancy' | 'revenue' | 'checkIns' | 'checkOuts' | 'alerts';
export type SortDirection = 'asc' | 'desc';

interface DashboardState {
  // Current widgets on the dashboard
  widgets: Widget[];

  // Selected template
  currentTemplateId: string | null;

  // Edit mode
  isEditMode: boolean;

  // Selected widget for detail panel
  selectedWidgetId: string | null;

  // Multi-property
  properties: Property[];
  selectedPropertyIds: string[];

  // Hotel colors (propertyId -> colorId)
  hotelColors: Record<string, string>;

  // Sorting
  sortField: SortField;
  sortDirection: SortDirection;

  // Actions
  setWidgets: (widgets: Widget[]) => void;
  addWidget: (widget: Widget) => void;
  removeWidget: (widgetId: string) => void;
  updateWidget: (widgetId: string, updates: Partial<Widget>) => void;
  moveWidget: (widgetId: string, position: { x: number; y: number }) => void;
  resizeWidget: (widgetId: string, size: WidgetSize) => void;

  loadTemplate: (template: DashboardTemplate) => void;
  setEditMode: (isEdit: boolean) => void;
  selectWidget: (widgetId: string | null) => void;

  setProperties: (properties: Property[]) => void;
  selectProperties: (propertyIds: string[]) => void;
  toggleProperty: (propertyId: string) => void;

  // Hotel color actions
  setHotelColor: (propertyId: string, colorId: string) => void;

  // Sorting actions
  setSortField: (field: SortField) => void;
  setSortDirection: (direction: SortDirection) => void;
  toggleSortDirection: () => void;

  resetToTemplate: () => void;
}

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set, get) => ({
      // Initial state - load Front Desk template by default
      widgets: createLayoutFromTemplate(FRONT_DESK_TEMPLATE),
      currentTemplateId: FRONT_DESK_TEMPLATE.id,
      isEditMode: false,
      selectedWidgetId: null,
      properties: [
        { id: 'prop-1', name: 'Downtown Hotel', shortName: 'DTH' },
        { id: 'prop-2', name: 'Airport Inn', shortName: 'API' },
        { id: 'prop-3', name: 'Beach Resort', shortName: 'BCH' },
      ],
      selectedPropertyIds: ['prop-1', 'prop-2', 'prop-3'],
      hotelColors: DEFAULT_HOTEL_COLORS,
      sortField: 'name',
      sortDirection: 'asc',

      // Widget management
      setWidgets: (widgets) => set({ widgets }),

      addWidget: (widget) =>
        set((state) => ({
          widgets: [...state.widgets, widget],
        })),

      removeWidget: (widgetId) =>
        set((state) => ({
          widgets: state.widgets.filter((w) => w.id !== widgetId),
          selectedWidgetId:
            state.selectedWidgetId === widgetId ? null : state.selectedWidgetId,
        })),

      updateWidget: (widgetId, updates) =>
        set((state) => ({
          widgets: state.widgets.map((w) =>
            w.id === widgetId ? { ...w, ...updates } : w
          ),
        })),

      moveWidget: (widgetId, position) =>
        set((state) => ({
          widgets: state.widgets.map((w) =>
            w.id === widgetId ? { ...w, position } : w
          ),
        })),

      resizeWidget: (widgetId, size) =>
        set((state) => ({
          widgets: state.widgets.map((w) =>
            w.id === widgetId ? { ...w, size } : w
          ),
        })),

      // Template management
      loadTemplate: (template) =>
        set({
          widgets: createLayoutFromTemplate(template),
          currentTemplateId: template.id,
          selectedWidgetId: null,
        }),

      // Edit mode
      setEditMode: (isEditMode) => set({ isEditMode }),

      // Widget selection
      selectWidget: (selectedWidgetId) => set({ selectedWidgetId }),

      // Property management
      setProperties: (properties) => set({ properties }),

      selectProperties: (selectedPropertyIds) => set({ selectedPropertyIds }),

      toggleProperty: (propertyId) =>
        set((state) => {
          const isSelected = state.selectedPropertyIds.includes(propertyId);
          return {
            selectedPropertyIds: isSelected
              ? state.selectedPropertyIds.filter((id) => id !== propertyId)
              : [...state.selectedPropertyIds, propertyId],
          };
        }),

      // Hotel color management
      setHotelColor: (propertyId, colorId) =>
        set((state) => ({
          hotelColors: {
            ...state.hotelColors,
            [propertyId]: colorId,
          },
        })),

      // Sorting
      setSortField: (sortField) => set({ sortField }),
      setSortDirection: (sortDirection) => set({ sortDirection }),
      toggleSortDirection: () =>
        set((state) => ({
          sortDirection: state.sortDirection === 'asc' ? 'desc' : 'asc',
        })),

      // Reset
      resetToTemplate: () => {
        const state = get();
        const templateId = state.currentTemplateId;
        if (templateId === FRONT_DESK_TEMPLATE.id) {
          set({ widgets: createLayoutFromTemplate(FRONT_DESK_TEMPLATE) });
        }
        // Add other template resets as needed
      },
    }),
    {
      name: 'dashboard-storage',
      partialize: (state) => ({
        widgets: state.widgets,
        currentTemplateId: state.currentTemplateId,
        selectedPropertyIds: state.selectedPropertyIds,
        hotelColors: state.hotelColors,
        sortField: state.sortField,
        sortDirection: state.sortDirection,
      }),
    }
  )
);
