'use client';

import { Task } from '../lib/api';
import { TaskStatus, STATUS_META } from '../lib/constants';
import TaskCard from './TaskCard';

interface Props {
  status: TaskStatus;
  tasks: Task[];
  onDelete: (id: string) => void;
  onDrop: (id: string, status: TaskStatus) => void;
  onAdd: (status: TaskStatus) => void;
}

export default function TaskColumn({ status, tasks, onDelete, onDrop, onAdd }: Props) {
  const meta = STATUS_META[status];

  return (
    <div
      className="flex min-w-[260px] flex-1 flex-col rounded-card bg-[rgb(var(--bg))] p-3"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        const id = e.dataTransfer.getData('text/plain');
        if (id) onDrop(id, status);
      }}
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
          <h2 className="text-sm font-semibold">{meta.label}</h2>
          <span className="rounded-full bg-[rgb(var(--surface))] px-2 py-0.5 text-[10px] text-[rgb(var(--muted))]">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => onAdd(status)}
          aria-label="Add task"
          className="text-[rgb(var(--muted))] hover:text-accent"
        >
          +
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        {tasks.map((task) => (
          <div
            key={task.id}
            draggable
            onDragStart={(e) => e.dataTransfer.setData('text/plain', task.id)}
          >
            <TaskCard task={task} onDelete={onDelete} />
          </div>
        ))}

        {tasks.length === 0 && (
          <p className="rounded-card border border-dashed border-[rgb(var(--border))] p-4 text-center text-xs text-[rgb(var(--muted))]">
            No tasks here yet
          </p>
        )}
      </div>
    </div>
  );
}
