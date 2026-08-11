import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum TaskStatus {
  TODO = 'todo',
  DOING = 'doing',
  COMPLETED = 'completed',
  ON_HOLD = 'on_hold',
}

export enum TaskPriority {
  NO_PRIORITY = 'no_priority',
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

export interface Subtask {
  id: string;
  title: string;
  priority: TaskPriority;
  dueDate: string | null;
  done: boolean;
}

export interface TaskComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'text', default: TaskStatus.TODO })
  status: TaskStatus;

  @Column({ type: 'text', default: TaskPriority.NO_PRIORITY })
  priority: TaskPriority;

  @Column({ type: 'datetime', nullable: true })
  dueDate: Date | null;

  @Column({ type: 'text', nullable: true })
  assignee: string | null;

  // Simplified persistence: labels/subtasks/comments are stored as JSON
  // blobs on the task row rather than normalized tables. This keeps the
  // schema simple for this assessment; a production version would use
  // separate related tables (task_labels, subtasks, comments) instead.
  @Column({ type: 'simple-json', default: '[]' })
  labels: string[];

  @Column({ type: 'simple-json', default: '[]' })
  subtasks: Subtask[];

  @Column({ type: 'simple-json', default: '[]' })
  comments: TaskComment[];

  @Column()
  userId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
