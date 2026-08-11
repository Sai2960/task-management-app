'use client';

import { useRouter } from 'next/navigation';
import { Task } from '../lib/api';
import PriorityBadge from './PriorityBadge';
import LabelChip from './LabelChip';

interface Props {
  task: Task;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onDelete }: Props) {
  const router = useRouter();

  return (
    <div
      className="group cursor-pointer rounded-card border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-3 shadow-sm transition hover:shadow-md"
      onClick={() => router.push(`/board/${task.id}`)}
      role="button"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <h3 className="text-sm font-medium leading-snug">{task.title}</h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          aria-label="Delete task"
          className="shrink-0 text-[rgb(var(--muted))] opacity-0 transition group-hover:opacity-100 hover:text-red-500"
        >
          ✕
        </button>
      </div>

      {task.description && (
        <p className="mb-2 line-clamp-2 text-xs text-[rgb(var(--muted))]">{task.description}</p>
      )}

      {task.labels.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-1">
          {task.labels.slice(0, 3).map((label) => (
            <LabelChip key={label} label={label} />
          ))}
        </div>
      )}

      <div className="flex items-center justify-between">
        <PriorityBadge priority={task.priority} />
        <div className="flex items-center gap-2">
          {task.assignee && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-fg">
              {task.assignee.charAt(0)}
            </span>
          )}
          {task.dueDate && (
            <span className="text-[10px] text-[rgb(var(--muted))]">
              {new Date(task.dueDate).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
