'use client';

import { useEffect, useState } from 'react';
import { api, Task, TaskWritePayload } from '../../lib/api';
import { TaskStatus, STATUS_ORDER } from '../../lib/constants';
import TaskColumn from '../../components/TaskColumn';
import TaskListView, { ColumnVisibility } from '../../components/TaskListView';
import TaskModal from '../../components/TaskModal';

export default function BoardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [addStatus, setAddStatus] = useState<TaskStatus>('todo');
  const [view, setView] = useState<'board' | 'list'>('board');
  const [search, setSearch] = useState('');
  const [fieldsOpen, setFieldsOpen] = useState(false);
  const [columns, setColumns] = useState<ColumnVisibility>({
    priority: true,
    members: true,
    dueDate: true,
  });

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await api.getTasks();
      setTasks(data);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = (status: TaskStatus) => {
    setAddStatus(status);
    setModalOpen(true);
  };

  const handleSave = async (data: TaskWritePayload) => {
    const created = await api.createTask(data);
    setTasks((prev) => [created, ...prev]);
  };

  const handleDelete = async (id: string) => {
    const prev = tasks;
    setTasks((p) => p.filter((t) => t.id !== id));
    try {
      await api.deleteTask(id);
    } catch {
      setTasks(prev);
    }
  };

  const handleDrop = async (id: string, status: TaskStatus) => {
    const task = tasks.find((t) => t.id === id);
    if (!task || task.status === status) return;
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    try {
      await api.updateTask(id, { status });
    } catch {
      loadTasks();
    }
  };

  const filtered = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold sm:text-xl">Tasks</h1>
          <p className="text-sm text-[rgb(var(--muted))]">
            Drag cards between columns, or tap a card to edit.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks…"
            className="rounded-lg border border-[rgb(var(--border))] bg-transparent px-3 py-1.5 text-sm outline-none focus:border-accent"
          />

          <div className="relative">
            <button
              onClick={() => setFieldsOpen((v) => !v)}
              className="rounded-lg border border-[rgb(var(--border))] px-3 py-1.5 text-sm hover:bg-[rgb(var(--surface))]"
            >
              Fields
            </button>
            {fieldsOpen && (
              <div className="absolute right-0 top-full z-20 mt-1 w-40 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-1 shadow-lg">
                {(
                  [
                    { key: 'priority', label: 'Priority' },
                    { key: 'members', label: 'Members' },
                    { key: 'dueDate', label: 'Due Date' },
                  ] as const
                ).map((f) => (
                  <label
                    key={f.key}
                    className="flex items-center gap-2 rounded-md px-3 py-1.5 text-sm hover:bg-[rgb(var(--bg))]"
                  >
                    <input
                      type="checkbox"
                      checked={columns[f.key]}
                      onChange={(e) =>
                        setColumns((prev) => ({ ...prev, [f.key]: e.target.checked }))
                      }
                    />
                    {f.label}
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="flex overflow-hidden rounded-lg border border-[rgb(var(--border))] text-sm">
            <button
              onClick={() => setView('list')}
              className={`px-3 py-1.5 ${view === 'list' ? 'bg-accent text-accent-fg' : 'hover:bg-[rgb(var(--surface))]'}`}
            >
              List
            </button>
            <button
              onClick={() => setView('board')}
              className={`px-3 py-1.5 ${view === 'board' ? 'bg-accent text-accent-fg' : 'hover:bg-[rgb(var(--surface))]'}`}
            >
              Board
            </button>
          </div>

          <button
            onClick={() => handleAdd('todo')}
            className="rounded-lg bg-accent px-4 py-1.5 text-sm font-medium text-accent-fg hover:opacity-90"
          >
            + Add Task
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-[rgb(var(--muted))]">Loading tasks…</p>
      ) : view === 'board' ? (
        <div className="flex flex-col gap-4 sm:flex-row">
          {STATUS_ORDER.map((status) => (
            <TaskColumn
              key={status}
              status={status}
              tasks={filtered.filter((t) => t.status === status)}
              onDelete={handleDelete}
              onDrop={handleDrop}
              onAdd={handleAdd}
            />
          ))}
        </div>
      ) : (
        <TaskListView tasks={filtered} columns={columns} onDelete={handleDelete} />
      )}

      <TaskModal
        open={modalOpen}
        initialStatus={addStatus}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </main>
  );
}
