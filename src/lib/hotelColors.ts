/**
 * Hotel Color Configuration
 * Consistent color scheme for each hotel across all widgets
 */

export interface HotelColor {
  id: string;
  name: string;
  primary: string;      // Main color (text, icons)
  bg: string;           // Background color
  bgHover: string;      // Hover background
  border: string;       // Border color
  badge: string;        // Badge/pill background
  badgeText: string;    // Badge text color
  chart: string;        // Chart/graph color (hex for charts)
}

// Predefined color palette for hotels
export const HOTEL_COLOR_PALETTE: HotelColor[] = [
  {
    id: 'blue',
    name: 'Blue',
    primary: 'text-blue-600',
    bg: 'bg-blue-50',
    bgHover: 'hover:bg-blue-100',
    border: 'border-blue-200',
    badge: 'bg-blue-100',
    badgeText: 'text-blue-700',
    chart: '#3b82f6',
  },
  {
    id: 'emerald',
    name: 'Emerald',
    primary: 'text-emerald-600',
    bg: 'bg-emerald-50',
    bgHover: 'hover:bg-emerald-100',
    border: 'border-emerald-200',
    badge: 'bg-emerald-100',
    badgeText: 'text-emerald-700',
    chart: '#10b981',
  },
  {
    id: 'violet',
    name: 'Violet',
    primary: 'text-violet-600',
    bg: 'bg-violet-50',
    bgHover: 'hover:bg-violet-100',
    border: 'border-violet-200',
    badge: 'bg-violet-100',
    badgeText: 'text-violet-700',
    chart: '#8b5cf6',
  },
  {
    id: 'amber',
    name: 'Amber',
    primary: 'text-amber-600',
    bg: 'bg-amber-50',
    bgHover: 'hover:bg-amber-100',
    border: 'border-amber-200',
    badge: 'bg-amber-100',
    badgeText: 'text-amber-700',
    chart: '#f59e0b',
  },
  {
    id: 'rose',
    name: 'Rose',
    primary: 'text-rose-600',
    bg: 'bg-rose-50',
    bgHover: 'hover:bg-rose-100',
    border: 'border-rose-200',
    badge: 'bg-rose-100',
    badgeText: 'text-rose-700',
    chart: '#f43f5e',
  },
  {
    id: 'cyan',
    name: 'Cyan',
    primary: 'text-cyan-600',
    bg: 'bg-cyan-50',
    bgHover: 'hover:bg-cyan-100',
    border: 'border-cyan-200',
    badge: 'bg-cyan-100',
    badgeText: 'text-cyan-700',
    chart: '#06b6d4',
  },
  {
    id: 'orange',
    name: 'Orange',
    primary: 'text-orange-600',
    bg: 'bg-orange-50',
    bgHover: 'hover:bg-orange-100',
    border: 'border-orange-200',
    badge: 'bg-orange-100',
    badgeText: 'text-orange-700',
    chart: '#f97316',
  },
  {
    id: 'teal',
    name: 'Teal',
    primary: 'text-teal-600',
    bg: 'bg-teal-50',
    bgHover: 'hover:bg-teal-100',
    border: 'border-teal-200',
    badge: 'bg-teal-100',
    badgeText: 'text-teal-700',
    chart: '#14b8a6',
  },
];

// Get color by index (cycles through palette)
export function getHotelColorByIndex(index: number): HotelColor {
  return HOTEL_COLOR_PALETTE[index % HOTEL_COLOR_PALETTE.length];
}

// Default hotel-to-color assignments
export const DEFAULT_HOTEL_COLORS: Record<string, string> = {
  'prop-1': 'blue',      // Downtown Hotel
  'prop-2': 'emerald',   // Airport Inn
  'prop-3': 'violet',    // Beach Resort
};

// Get color object by color ID
export function getHotelColorById(colorId: string): HotelColor {
  return HOTEL_COLOR_PALETTE.find(c => c.id === colorId) || HOTEL_COLOR_PALETTE[0];
}
