/**
 * SortControls
 * Reusable sorting controls for widgets
 */

import { ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useDashboardStore, type SortField } from '../../lib/stores/dashboardStore';

interface SortOption {
  field: SortField;
  label: string;
}

interface SortControlsProps {
  options?: SortOption[];
  compact?: boolean;
}

const DEFAULT_OPTIONS: SortOption[] = [
  { field: 'name', label: 'Name' },
  { field: 'occupancy', label: 'Occupancy' },
  { field: 'revenue', label: 'Revenue' },
  { field: 'checkIns', label: 'Check-ins' },
];

export function SortControls({ options = DEFAULT_OPTIONS, compact = false }: SortControlsProps) {
  const { sortField, sortDirection, setSortField, toggleSortDirection } = useDashboardStore();

  const handleSortClick = (field: SortField) => {
    if (sortField === field) {
      toggleSortDirection();
    } else {
      setSortField(field);
    }
  };

  const SortIcon = sortDirection === 'asc' ? ArrowUp : ArrowDown;

  if (compact) {
    return (
      <div className="flex items-center gap-1">
        <select
          value={sortField}
          onChange={(e) => setSortField(e.target.value as SortField)}
          className="text-xs bg-gray-100 border-0 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500"
        >
          {options.map((opt) => (
            <option key={opt.field} value={opt.field}>
              {opt.label}
            </option>
          ))}
        </select>
        <button
          onClick={toggleSortDirection}
          className="p-1 hover:bg-gray-100 rounded"
          title={`Sort ${sortDirection === 'asc' ? 'descending' : 'ascending'}`}
        >
          <SortIcon className="w-3 h-3 text-gray-500" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 text-xs">
      <span className="text-gray-400 mr-1">Sort:</span>
      {options.map((opt) => (
        <button
          key={opt.field}
          onClick={() => handleSortClick(opt.field)}
          className={cn(
            'px-2 py-0.5 rounded transition-colors flex items-center gap-1',
            sortField === opt.field
              ? 'bg-blue-100 text-blue-700'
              : 'text-gray-500 hover:bg-gray-100'
          )}
        >
          {opt.label}
          {sortField === opt.field && <SortIcon className="w-3 h-3" />}
        </button>
      ))}
    </div>
  );
}
