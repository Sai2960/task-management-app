'use client';

import { useRouter } from 'next/navigation';
import { Task } from '../lib/api';
import { STATUS_ORDER, STATUS_META } from '../lib/constants';
import PriorityBadge from './PriorityBadge';

export interface ColumnVisibility {
  priority: boolean;
  members: boolean;
  dueDate: boolean;
}

interface Props {
  tasks: Task[];
  columns: ColumnVisibility;
  onDelete: (id: string) => void;
}

export default function TaskListView({ tasks, columns, onDelete }: Props) {
  const router = useRouter();

  return (
    <div className="space-y-6">
      {STATUS_ORDER.map((status) => {
        const group = tasks.filter((t) => t.status === status);
        const meta = STATUS_META[status];

        return (
          <div key={status}>
            <div className="mb-2 flex items-center gap-2 px-1">
              <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
              <h2 className="text-sm font-semibold">{meta.label}</h2>
              <span className="text-xs text-[rgb(var(--muted))]">{group.length}</span>
            </div>

            <div className="overflow-hidden rounded-card border border-[rgb(var(--border))]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[rgb(var(--border))] bg-[rgb(var(--bg))] text-left text-xs text-[rgb(var(--muted))]">
                    <th className="px-4 py-2 font-medium">Task</th>
                    {columns.priority && <th className="px-4 py-2 font-medium">Priority</th>}
                    {columns.members && <th className="px-4 py-2 font-medium">Members</th>}
                    {columns.dueDate && <th className="px-4 py-2 font-medium">Due Date</th>}
                    <th className="w-10 px-4 py-2" />
                  </tr>
                </thead>
                <tbody>
                  {group.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-4 py-4 text-center text-xs text-[rgb(var(--muted))]"
                      >
                        No tasks here yet
                      </td>
                    </tr>
                  )}
                  {group.map((task) => (
                    <tr
                      key={task.id}
                      onClick={() => router.push(`/board/${task.id}`)}
                      className="cursor-pointer border-b border-[rgb(var(--border))] last:border-0 hover:bg-[rgb(var(--bg))]"
                    >
                      <td className="px-4 py-2.5 font-medium">{task.title}</td>
                      {columns.priority && (
                        <td className="px-4 py-2.5">
                          <PriorityBadge priority={task.priority} />
                        </td>
                      )}
                      {columns.members && (
                        <td className="px-4 py-2.5">
                          {task.assignee ? (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-fg">
                              {task.assignee.charAt(0)}
                            </span>
                          ) : (
                            <span className="text-xs text-[rgb(var(--muted))]">—</span>
                          )}
                        </td>
                      )}
                      {columns.dueDate && (
                        <td className="px-4 py-2.5 text-xs text-[rgb(var(--muted))]">
                          {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}
                        </td>
                      )}
                      <td className="px-4 py-2.5 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete(task.id);
                          }}
                          aria-label="Delete task"
                          className="text-[rgb(var(--muted))] hover:text-red-500"
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}
