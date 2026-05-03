export type Priority = 'low' | 'medium' | 'high' | 'critical';
export type TaskStatus = 'backlog' | 'todo' | 'in-progress' | 'testing' | 'done';

export interface Attachment {
  id: string;
  name: string;
  size: number;
  type: string;
  dataUrl: string;
  uploadedAt: Date;
}

export interface Task {
  id: string;
  taskId: string;
  title: string;
  description: string;
  priority: Priority;
  status: TaskStatus;
  columnId: string;
  boardId: string;
  assignedMemberId?: string;
  teamId?: string;
  assignedDate: string;
  dueDate: string;
  attachments: Attachment[];
  createdAt: string;
  updatedAt: string;
  tags: string[];
  order: number;
}

export interface Column {
  id: string;
  title: string;
  boardId: string;
  color: string;
  order: number;
  taskIds: string[];
}

export interface Board {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  columnIds: string[];
  ownerId?: string;
}
