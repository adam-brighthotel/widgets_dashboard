/**
 * TasksWidget
 * Displays open tasks and assignments
 */

import { CheckSquare, Clock, AlertCircle, User } from 'lucide-react';
import { cn, getRelativeTime } from '../../lib/utils';
import type { Widget } from '../../lib/widgets/types';

interface TasksWidgetProps {
  widget: Widget;
}

interface Task {
  id: string;
  title: string;
  assignee?: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in_progress' | 'overdue';
}

// Mock data
const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Follow up with guest complaint - Room 405',
    assignee: 'Sarah M.',
    dueDate: new Date(Date.now() - 30 * 60000).toISOString(),
    priority: 'high',
    status: 'overdue',
  },
  {
    id: '2',
    title: 'Prepare VIP arrival package',
    assignee: 'John D.',
    dueDate: new Date(Date.now() + 2 * 60 * 60000).toISOString(),
    priority: 'high',
    status: 'in_progress',
  },
  {
    id: '3',
    title: 'Restock minibar - Floor 3',
    dueDate: new Date(Date.now() + 4 * 60 * 60000).toISOString(),
    priority: 'medium',
    status: 'pending',
  },
  {
    id: '4',
    title: 'Update room rates for next month',
    dueDate: new Date(Date.now() + 24 * 60 * 60000).toISOString(),
    priority: 'low',
    status: 'pending',
  },
];

export function TasksWidget({ widget: _widget }: TasksWidgetProps) {
  const tasks = MOCK_TASKS;

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'medium':
        return 'bg-amber-100 text-amber-700';
      case 'low':
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'overdue':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'in_progress':
        return <Clock className="w-4 h-4 text-blue-500" />;
      case 'pending':
        return <CheckSquare className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <CheckSquare className="w-4 h-4 text-gray-500" />
          <span className="text-xs font-medium text-gray-500">{tasks.length} open tasks</span>
        </div>
        <button className="text-xs text-blue-600 hover:underline">View all</button>
      </div>

      {/* Tasks List */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={cn(
              'p-3 rounded-lg border bg-white',
              task.status === 'overdue' && 'border-red-200 bg-red-50'
            )}
          >
            <div className="flex items-start gap-2">
              {getStatusIcon(task.status)}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900 truncate">{task.title}</div>
                <div className="flex items-center gap-2 mt-1">
                  {task.assignee && (
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {task.assignee}
                    </span>
                  )}
                  <span
                    className={cn(
                      'text-xs px-1.5 py-0.5 rounded',
                      getPriorityColor(task.priority)
                    )}
                  >
                    {task.priority}
                  </span>
                </div>
                <div
                  className={cn(
                    'text-xs mt-1',
                    task.status === 'overdue' ? 'text-red-600 font-medium' : 'text-gray-400'
                  )}
                >
                  {task.status === 'overdue' ? 'Overdue' : `Due ${getRelativeTime(task.dueDate)}`}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
