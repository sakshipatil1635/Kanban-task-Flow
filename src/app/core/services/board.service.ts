import { Injectable, signal, computed } from '@angular/core';
import { StorageService } from './storage.service';
import { Board, Column, Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class BoardService {
  boards = signal<Board[]>([]);
  columns = signal<Column[]>([]);
  tasks = signal<Task[]>([]);
  activeBoardId = signal<string | null>(null);

  activeBoard = computed(() => this.boards().find(b => b.id === this.activeBoardId()));
  activeColumns = computed(() => {
    const bid = this.activeBoardId();
    return this.columns().filter(c => c.boardId === bid).sort((a,b) => a.order - b.order);
  });

  constructor(private storage: StorageService) {
    this.loadData();
    if (this.boards().length === 0) this.initDefaults();
    else if (this.boards().length > 0) this.activeBoardId.set(this.boards()[0].id);
  }

  private loadData() {
    this.boards.set(this.storage.get<Board[]>('ktf_boards') || []);
    this.columns.set(this.storage.get<Column[]>('ktf_columns') || []);
    this.tasks.set(this.storage.get<Task[]>('ktf_tasks') || []);
    const boards = this.boards();
    if (boards.length > 0) this.activeBoardId.set(boards[0].id);
  }

  private save() {
    this.storage.set('ktf_boards', this.boards());
    this.storage.set('ktf_columns', this.columns());
    this.storage.set('ktf_tasks', this.tasks());
  }

  private initDefaults() {
    const boardId = crypto.randomUUID();
    const board: Board = { id: boardId, title: 'My First Board', description: 'Default Kanban board', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), columnIds: [] };
    const columnDefs = [
      { title: 'Backlog', color: '#64748b' },
      { title: 'To Do', color: '#3b82f6' },
      { title: 'In Progress', color: '#f97316' },
      { title: 'Testing', color: '#8b5cf6' },
      { title: 'Done', color: '#10b981' },
    ];
    const columns: Column[] = columnDefs.map((c, i) => ({
      id: crypto.randomUUID(), title: c.title, boardId, color: c.color, order: i, taskIds: []
    }));
    board.columnIds = columns.map(c => c.id);

    const sampleTasks: Partial<Task>[] = [
      { title: 'Design landing page', description: 'Create hero section with animations', priority: 'high', assignedMemberId: 'm1', teamId: 't3' },
      { title: 'Setup API endpoints', description: 'RESTful API for task management', priority: 'critical', assignedMemberId: 'm3', teamId: 't2' },
      { title: 'Implement auth module', description: 'JWT-based authentication flow', priority: 'high', assignedMemberId: 'm2', teamId: 't1' },
      { title: 'Write unit tests', description: 'Test coverage for core services', priority: 'medium', assignedMemberId: 'm6', teamId: 't4' },
      { title: 'Optimize database queries', description: 'Performance improvements', priority: 'medium', assignedMemberId: 'm4', teamId: 't2' },
      { title: 'Create component library', description: 'Reusable UI components', priority: 'low', assignedMemberId: 'm5', teamId: 't3' },
    ];

    const statusMap = ['backlog', 'todo', 'in-progress', 'testing', 'done'] as const;
    const tasks: Task[] = sampleTasks.map((t, i) => {
      const colIndex = i % 5;
      const col = columns[colIndex];
      const task: Task = {
        id: crypto.randomUUID(),
        taskId: `TASK-${String(i + 1).padStart(3, '0')}`,
        title: t.title!, description: t.description!,
        priority: t.priority as Task['priority'],
        status: statusMap[colIndex],
        columnId: col.id, boardId,
        assignedMemberId: t.assignedMemberId,
        teamId: t.teamId,
        assignedDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + (i + 1) * 86400000 * 3).toISOString().split('T')[0],
        attachments: [], createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(), tags: [], order: i
      };
      col.taskIds.push(task.id);
      return task;
    });

    this.boards.set([board]);
    this.columns.set(columns);
    this.tasks.set(tasks);
    this.activeBoardId.set(boardId);
    this.save();
  }

  getTasksForColumn(columnId: string): Task[] {
    return this.tasks().filter(t => t.columnId === columnId).sort((a,b) => a.order - b.order);
  }

  createBoard(title: string, description: string): Board {
    const board: Board = { id: crypto.randomUUID(), title, description, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), columnIds: [] };
    const cols: Column[] = [
      { id: crypto.randomUUID(), title: 'Backlog', boardId: board.id, color: '#64748b', order: 0, taskIds: [] },
      { id: crypto.randomUUID(), title: 'To Do', boardId: board.id, color: '#3b82f6', order: 1, taskIds: [] },
      { id: crypto.randomUUID(), title: 'In Progress', boardId: board.id, color: '#f97316', order: 2, taskIds: [] },
      { id: crypto.randomUUID(), title: 'Done', boardId: board.id, color: '#10b981', order: 3, taskIds: [] },
    ];
    board.columnIds = cols.map(c => c.id);
    this.boards.update(b => [...b, board]);
    this.columns.update(c => [...c, ...cols]);
    this.save();
    return board;
  }

  setActiveBoard(id: string) { this.activeBoardId.set(id); }

  addColumn(title: string, color = '#64748b'): Column {
    const boardId = this.activeBoardId()!;
    const existing = this.activeColumns();
    const col: Column = { id: crypto.randomUUID(), title, boardId, color, order: existing.length, taskIds: [] };
    this.columns.update(c => [...c, col]);
    this.boards.update(boards => boards.map(b => b.id === boardId ? { ...b, columnIds: [...b.columnIds, col.id] } : b));
    this.save();
    return col;
  }

  updateColumn(id: string, title: string) {
    this.columns.update(cols => cols.map(c => c.id === id ? { ...c, title } : c));
    this.save();
  }

  deleteColumn(id: string) {
    const tasksInCol = this.tasks().filter(t => t.columnId === id);
    tasksInCol.forEach(t => this.deleteTask(t.id));
    this.columns.update(cols => cols.filter(c => c.id !== id));
    this.boards.update(boards => boards.map(b => ({ ...b, columnIds: b.columnIds.filter(cid => cid !== id) })));
    this.save();
  }

  private taskCounter = computed(() => {
    const tasks = this.tasks();
    if (tasks.length === 0) return 0;
    const nums = tasks.map(t => parseInt(t.taskId.replace('TASK-', ''), 10)).filter(n => !isNaN(n));
    return nums.length > 0 ? Math.max(...nums) : 0;
  });

  createTask(data: Partial<Task>): Task {
    const count = this.taskCounter() + 1;
    const task: Task = {
      id: crypto.randomUUID(),
      taskId: `TASK-${String(count).padStart(3, '0')}`,
      title: data.title || 'Untitled Task',
      description: data.description || '',
      priority: data.priority || 'medium',
      status: data.status || 'todo',
      columnId: data.columnId!,
      boardId: data.boardId || this.activeBoardId()!,
      assignedMemberId: data.assignedMemberId,
      teamId: data.teamId,
      assignedDate: data.assignedDate || new Date().toISOString().split('T')[0],
      dueDate: data.dueDate || '',
      attachments: data.attachments || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: data.tags || [],
      order: this.getTasksForColumn(data.columnId!).length
    };
    this.tasks.update(t => [...t, task]);
    this.columns.update(cols => cols.map(c => c.id === task.columnId ? { ...c, taskIds: [...c.taskIds, task.id] } : c));
    this.save();
    return task;
  }

  updateTask(id: string, data: Partial<Task>): Task | null {
    let updated: Task | null = null;
    this.tasks.update(tasks => tasks.map(t => {
      if (t.id === id) { updated = { ...t, ...data, updatedAt: new Date().toISOString() }; return updated; }
      return t;
    }));
    this.save();
    return updated;
  }

  deleteTask(id: string) {
    const task = this.tasks().find(t => t.id === id);
    if (task) {
      this.columns.update(cols => cols.map(c => c.id === task.columnId ? { ...c, taskIds: c.taskIds.filter(tid => tid !== id) } : c));
    }
    this.tasks.update(t => t.filter(x => x.id !== id));
    this.save();
  }

  moveTask(taskId: string, fromColumnId: string, toColumnId: string, newOrder: number) {
    this.tasks.update(tasks => {
      const updated = tasks.map(t => {
        if (t.id === taskId) {
          const toCol = this.columns().find(c => c.id === toColumnId);
          const statusMap: Record<string, Task['status']> = {
            'Backlog': 'backlog', 'To Do': 'todo', 'In Progress': 'in-progress', 'Testing': 'testing', 'Done': 'done'
          };
          return { ...t, columnId: toColumnId, status: statusMap[toCol?.title || ''] || t.status, order: newOrder, updatedAt: new Date().toISOString() };
        }
        return t;
      });
      return updated;
    });
    this.save();
  }

  searchTasks(query: string, filters: { priority?: string, memberId?: string, status?: string, dueDate?: string }): Task[] {
    return this.tasks().filter(task => {
      const matchesQuery = !query || task.title.toLowerCase().includes(query.toLowerCase()) || task.taskId.toLowerCase().includes(query.toLowerCase());
      const matchesPriority = !filters.priority || task.priority === filters.priority;
      const matchesMember = !filters.memberId || task.assignedMemberId === filters.memberId;
      const matchesStatus = !filters.status || task.status === filters.status;
      const matchesDue = !filters.dueDate || task.dueDate === filters.dueDate;
      return matchesQuery && matchesPriority && matchesMember && matchesStatus && matchesDue;
    });
  }

  getStats() {
    const tasks = this.tasks();
    const today = new Date().toISOString().split('T')[0];
    return {
      total: tasks.length,
      completed: tasks.filter(t => t.status === 'done').length,
      inProgress: tasks.filter(t => t.status === 'in-progress').length,
      overdue: tasks.filter(t => t.dueDate && t.dueDate < today && t.status !== 'done').length,
      byPriority: {
        low: tasks.filter(t => t.priority === 'low').length,
        medium: tasks.filter(t => t.priority === 'medium').length,
        high: tasks.filter(t => t.priority === 'high').length,
        critical: tasks.filter(t => t.priority === 'critical').length,
      },
      byStatus: {
        backlog: tasks.filter(t => t.status === 'backlog').length,
        todo: tasks.filter(t => t.status === 'todo').length,
        'in-progress': tasks.filter(t => t.status === 'in-progress').length,
        testing: tasks.filter(t => t.status === 'testing').length,
        done: tasks.filter(t => t.status === 'done').length,
      }
    };
  }
}
