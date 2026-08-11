'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api, Task, Subtask, TaskComment } from '../../../lib/api';
import {
  STATUS_ORDER,
  STATUS_META,
  PRIORITY_ORDER,
  PRIORITY_META,
  AVAILABLE_LABELS,
  TaskPriority,
} from '../../../lib/constants';
import PriorityBadge from '../../../components/PriorityBadge';
import LabelChip from '../../../components/LabelChip';

export default function TaskDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newSubtask, setNewSubtask] = useState('');
  const [newComment, setNewComment] = useState('');
  const [labelPickerOpen, setLabelPickerOpen] = useState(false);

  useEffect(() => {
    loadTask();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  const loadTask = async () => {
    try {
      setLoading(true);
      const data = await api.getTask(params.id);
      setTask(data);
    } catch {
      setError('Task not found');
    } finally {
      setLoading(false);
    }
  };

  // Small helper: patch the task on the server, then reconcile local state
  // with whatever the server returns.
  const patch = async (payload: Parameters<typeof api.updateTask>[1]) => {
    if (!task) return;
    const updated = await api.updateTask(task.id, payload);
    setTask(updated);
  };

  const toggleLabel = (label: string) => {
    if (!task) return;
    const has = task.labels.includes(label);
    patch({ labels: has ? task.labels.filter((l) => l !== label) : [...task.labels, label] });
  };

  const addSubtask = () => {
    if (!task || !newSubtask.trim()) return;
    const subtask: Subtask = {
      id: crypto.randomUUID(),
      title: newSubtask.trim(),
      priority: 'no_priority',
      dueDate: null,
      done: false,
    };
    patch({ subtasks: [...task.subtasks, subtask] });
    setNewSubtask('');
  };

  const toggleSubtask = (id: string) => {
    if (!task) return;
    patch({
      subtasks: task.subtasks.map((s) => (s.id === id ? { ...s, done: !s.done } : s)),
    });
  };

  const removeSubtask = (id: string) => {
    if (!task) return;
    patch({ subtasks: task.subtasks.filter((s) => s.id !== id) });
  };

  const addComment = () => {
    if (!task || !newComment.trim()) return;
    const comment: TaskComment = {
      id: crypto.randomUUID(),
      author: JSON.parse(localStorage.getItem('task-app-user') || '{}').name || 'Guest',
      text: newComment.trim(),
      createdAt: new Date().toISOString(),
    };
    patch({ comments: [...task.comments, comment] });
    setNewComment('');
  };

  const handleDelete = async () => {
    if (!task) return;
    await api.deleteTask(task.id);
    router.push('/board');
  };

  if (loading) {
    return <p className="p-6 text-sm text-[rgb(var(--muted))]">Loading…</p>;
  }

  if (error || !task) {
    return (
      <div className="p-6">
        <p className="text-sm text-red-500">{error || 'Something went wrong'}</p>
        <button onClick={() => router.push('/board')} className="mt-3 text-sm text-accent">
          ← Back to Tasks
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-6xl gap-6 px-4 py-6 sm:px-6">
      {/* Main column */}
      <div className="min-w-0 flex-1">
        <button
          onClick={() => router.push('/board')}
          className="mb-3 text-sm text-[rgb(var(--muted))] hover:text-accent"
        >
          ← Back to Tasks
        </button>

        <div className="mb-4 flex items-start justify-between gap-3">
          <input
            value={task.title}
            onChange={(e) => setTask({ ...task, title: e.target.value })}
            onBlur={(e) => patch({ title: e.target.value })}
            className="w-full bg-transparent text-xl font-semibold outline-none"
          />
          <button
            onClick={handleDelete}
            className="shrink-0 rounded-lg border border-[rgb(var(--border))] px-3 py-1.5 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-950"
          >
            Delete
          </button>
        </div>

        <textarea
          value={task.description || ''}
          onChange={(e) => setTask({ ...task, description: e.target.value })}
          onBlur={(e) => patch({ description: e.target.value })}
          rows={2}
          placeholder="Add a description…"
          className="mb-4 w-full resize-none bg-transparent text-sm text-[rgb(var(--muted))] outline-none"
        />

        {/* Labels */}
        <div className="mb-4">
          <p className="mb-1.5 text-xs font-medium text-[rgb(var(--muted))]">Labels</p>
          <div className="relative flex flex-wrap items-center gap-1.5">
            {task.labels.map((label) => (
              <button key={label} onClick={() => toggleLabel(label)} title="Click to remove">
                <LabelChip label={label} />
              </button>
            ))}
            <button
              onClick={() => setLabelPickerOpen((v) => !v)}
              className="rounded-full border border-dashed border-[rgb(var(--border))] px-2.5 py-0.5 text-[11px] text-[rgb(var(--muted))] hover:border-accent hover:text-accent"
            >
              + Add
            </button>

            {labelPickerOpen && (
              <div className="absolute left-0 top-full z-20 mt-1 w-44 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-1 shadow-lg">
                {AVAILABLE_LABELS.map((label) => (
                  <label
                    key={label}
                    className="flex items-center gap-2 rounded-md px-3 py-1.5 text-sm hover:bg-[rgb(var(--bg))]"
                  >
                    <input
                      type="checkbox"
                      checked={task.labels.includes(label)}
                      onChange={() => toggleLabel(label)}
                    />
                    {label}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Subtasks */}
        <div className="mb-6">
          <p className="mb-1.5 text-xs font-medium text-[rgb(var(--muted))]">Subtasks</p>
          <div className="overflow-hidden rounded-card border border-[rgb(var(--border))]">
            <table className="w-full text-sm">
              <tbody>
                {task.subtasks.map((s) => (
                  <tr key={s.id} className="border-b border-[rgb(var(--border))] last:border-0">
                    <td className="w-8 px-3 py-2">
                      <input
                        type="checkbox"
                        checked={s.done}
                        onChange={() => toggleSubtask(s.id)}
                      />
                    </td>
                    <td
                      className={`px-1 py-2 ${s.done ? 'text-[rgb(var(--muted))] line-through' : ''}`}
                    >
                      {s.title}
                    </td>
                    <td className="w-10 px-3 py-2 text-right">
                      <button
                        onClick={() => removeSubtask(s.id)}
                        className="text-[rgb(var(--muted))] hover:text-red-500"
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
                {task.subtasks.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-3 py-3 text-center text-xs text-[rgb(var(--muted))]">
                      No subtasks yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <div className="flex items-center gap-2 border-t border-[rgb(var(--border))] p-2">
              <input
                value={newSubtask}
                onChange={(e) => setNewSubtask(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addSubtask()}
                placeholder="Add subtask…"
                className="flex-1 bg-transparent px-1 py-1 text-sm outline-none"
              />
              <button onClick={addSubtask} className="text-sm text-accent">
                Add
              </button>
            </div>
          </div>
        </div>

        {/* Comments */}
        <div>
          <p className="mb-1.5 text-xs font-medium text-[rgb(var(--muted))]">Comments</p>
          <div className="space-y-3">
            {task.comments.map((c) => (
              <div key={c.id} className="flex gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-fg">
                  {c.author.charAt(0)}
                </span>
                <div>
                  <p className="text-xs">
                    <span className="font-medium">{c.author}</span>{' '}
                    <span className="text-[rgb(var(--muted))]">
                      {new Date(c.createdAt).toLocaleString()}
                    </span>
                  </p>
                  <p className="text-sm">{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-lg border border-[rgb(var(--border))] p-2">
            <input
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addComment()}
              placeholder="Add a comment…"
              className="flex-1 bg-transparent px-1 py-1 text-sm outline-none"
            />
            <button onClick={addComment} className="text-sm text-accent">
              Send
            </button>
          </div>
        </div>
      </div>

      {/* Details panel */}
      <aside className="hidden w-64 shrink-0 rounded-card border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-4 lg:block">
        <p className="mb-3 text-xs font-semibold text-[rgb(var(--muted))]">Details</p>

        <DetailRow label="Status">
          <select
            value={task.status}
            onChange={(e) => patch({ status: e.target.value as Task['status'] })}
            className="w-full rounded-md border border-[rgb(var(--border))] bg-transparent px-2 py-1 text-sm outline-none"
          >
            {STATUS_ORDER.map((s) => (
              <option key={s} value={s}>
                {STATUS_META[s].label}
              </option>
            ))}
          </select>
        </DetailRow>

        <DetailRow label="Priority">
          <select
            value={task.priority}
            onChange={(e) => patch({ priority: e.target.value as TaskPriority })}
            className="w-full rounded-md border border-[rgb(var(--border))] bg-transparent px-2 py-1 text-sm outline-none"
          >
            {PRIORITY_ORDER.map((p) => (
              <option key={p} value={p}>
                {PRIORITY_META[p].label}
              </option>
            ))}
          </select>
        </DetailRow>

        <DetailRow label="Assignee">
          <input
            value={task.assignee || ''}
            onChange={(e) => setTask({ ...task, assignee: e.target.value })}
            onBlur={(e) => patch({ assignee: e.target.value || null })}
            placeholder="Unassigned"
            className="w-full rounded-md border border-[rgb(var(--border))] bg-transparent px-2 py-1 text-sm outline-none"
          />
        </DetailRow>

        <DetailRow label="Due date">
          <input
            type="date"
            value={task.dueDate ? task.dueDate.slice(0, 10) : ''}
            onChange={(e) => patch({ dueDate: e.target.value || null })}
            className="w-full rounded-md border border-[rgb(var(--border))] bg-transparent px-2 py-1 text-sm outline-none"
          />
        </DetailRow>

        <div className="mt-4 border-t border-[rgb(var(--border))] pt-3 text-[11px] text-[rgb(var(--muted))]">
          Created {new Date(task.createdAt).toLocaleDateString()}
          <br />
          Updated {new Date(task.updatedAt).toLocaleDateString()}
        </div>
      </aside>
    </div>
  );
}

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <p className="mb-1 text-xs text-[rgb(var(--muted))]">{label}</p>
      {children}
    </div>
  );
}
