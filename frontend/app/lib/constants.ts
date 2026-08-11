export type TaskStatus = 'todo' | 'doing' | 'completed' | 'on_hold';
export type TaskPriority = 'no_priority' | 'low' | 'medium' | 'high' | 'urgent';

export const STATUS_META: Record<TaskStatus, { label: string; dot: string }> = {
  todo: { label: 'To Do', dot: 'bg-gray-400' },
  doing: { label: 'Doing', dot: 'bg-amber-500' },
  completed: { label: 'Completed', dot: 'bg-emerald-500' },
  on_hold: { label: 'On Hold', dot: 'bg-rose-500' },
};

export const STATUS_ORDER: TaskStatus[] = ['todo', 'doing', 'completed', 'on_hold'];

export const PRIORITY_META: Record<TaskPriority, { label: string; icon: string; className: string }> = {
  no_priority: { label: 'No Priority', icon: '—', className: 'text-[rgb(var(--muted))]' },
  low: { label: 'Low', icon: '▂', className: 'text-sky-600 dark:text-sky-400' },
  medium: { label: 'Medium', icon: '▄', className: 'text-amber-600 dark:text-amber-400' },
  high: { label: 'High', icon: '▆', className: 'text-orange-600 dark:text-orange-400' },
  urgent: { label: 'Urgent', icon: '▇', className: 'text-red-600 dark:text-red-400' },
};

export const PRIORITY_ORDER: TaskPriority[] = ['no_priority', 'low', 'medium', 'high', 'urgent'];

export const AVAILABLE_LABELS = [
  'Research',
  'Design',
  'Development',
  'Testing',
  'Deployment',
] as const;

export type AccentColor = 'amber' | 'blue' | 'pink' | 'rose' | 'emerald' | 'black';

export const ACCENT_COLORS: { id: AccentColor; label: string; swatch: string }[] = [
  { id: 'amber', label: 'Amber', swatch: '#f59e0b' },
  { id: 'blue', label: 'Blue', swatch: '#6366f1' },
  { id: 'pink', label: 'Pink', swatch: '#ec4899' },
  { id: 'rose', label: 'Rose', swatch: '#e11d48' },
  { id: 'emerald', label: 'Emerald', swatch: '#10b981' },
  { id: 'black', label: 'Black', swatch: '#111827' },
];
