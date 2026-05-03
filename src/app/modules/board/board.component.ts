import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { BoardService } from '../../core/services/board.service';
import { TeamService } from '../../core/services/team.service';
import { NotificationService } from '../../core/services/notification.service';
import { ActivityService } from '../../core/services/activity.service';
import { Task, Column } from '../../core/models/task.model';

@Component({
  selector: 'app-board', standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule],
  templateUrl: './board.component.html', styleUrl: './board.component.css'
})
export class BoardComponent {
  boardSvc = inject(BoardService);
  teams = inject(TeamService);
  notify = inject(NotificationService);
  activity = inject(ActivityService);

  showTaskModal = signal(false);
  showCreateTask = signal(false);
  showAddColumn = signal(false);
  selectedTask = signal<Task | null>(null);
  editingTask = signal(false);
  createColumnId = signal('');
  searchQuery = signal('');
  filterPriority = signal('');
  filterMember = signal('');
  editingColumnId = signal<string | null>(null);
  editingColumnTitle = signal('');
  newColumnTitle = signal('');
  showSearch = signal(false);

  // Create task form — plain signals (no spread in template)
  newTaskTitle = signal('');
  newTaskDescription = signal('');
  newTaskPriority = signal('medium');
  newTaskDueDate = signal('');
  newTaskMemberId = signal('');
  newTaskTeamId = signal('');

  // Edit task form
  editTaskTitle = signal('');
  editTaskDescription = signal('');
  editTaskPriority = signal('medium');
  editTaskDueDate = signal('');
  editTaskMemberId = signal('');

  filteredTasks = computed(() => {
    const q = this.searchQuery();
    const p = this.filterPriority();
    const m = this.filterMember();
    if (!q && !p && !m) return null;
    return this.boardSvc.searchTasks(q, { priority: p, memberId: m });
  });

  getConnectedLists(): string[] {
    return this.boardSvc.activeColumns().map(c => 'col-' + c.id);
  }

  getTasksForColumn(colId: string): Task[] {
    const filtered = this.filteredTasks();
    if (filtered) return filtered.filter(t => t.columnId === colId);
    return this.boardSvc.getTasksForColumn(colId);
  }

  onColumnDrop(event: CdkDragDrop<Column[]>) {
    const cols = [...this.boardSvc.activeColumns()];
    moveItemInArray(cols, event.previousIndex, event.currentIndex);
    cols.forEach((c, i) => this.boardSvc.updateColumn(c.id, c.title));
  }

  onTaskDrop(event: CdkDragDrop<Task[]>, toColumnId: string) {
    const task = event.item.data as Task;
    if (event.previousContainer === event.container) {
      const tasks = [...this.getTasksForColumn(toColumnId)];
      moveItemInArray(tasks, event.previousIndex, event.currentIndex);
      tasks.forEach((t, i) => this.boardSvc.updateTask(t.id, { order: i }));
    } else {
      this.boardSvc.moveTask(task.id, task.columnId, toColumnId, event.currentIndex);
      const col = this.boardSvc.activeColumns().find(c => c.id === toColumnId);
      this.notify.info('Moved "' + task.title + '" to ' + col?.title);
      this.activity.log('Moved task', 'task', task.id, task.title, '→ ' + col?.title);
    }
  }

  openTaskModal(task: Task) {
    this.selectedTask.set(task);
    this.editTaskTitle.set(task.title);
    this.editTaskDescription.set(task.description);
    this.editTaskPriority.set(task.priority);
    this.editTaskDueDate.set(task.dueDate);
    this.editTaskMemberId.set(task.assignedMemberId || '');
    this.editingTask.set(false);
    this.showTaskModal.set(true);
  }

  closeTaskModal() { this.showTaskModal.set(false); this.selectedTask.set(null); }
  startEditTask() { this.editingTask.set(true); }
  cancelEditTask() { this.editingTask.set(false); }

  saveEditTask() {
    const task = this.selectedTask();
    if (!task) return;
    const updated = this.boardSvc.updateTask(task.id, {
      title: this.editTaskTitle(),
      description: this.editTaskDescription(),
      priority: this.editTaskPriority() as Task['priority'],
      dueDate: this.editTaskDueDate(),
      assignedMemberId: this.editTaskMemberId() || undefined,
    });
    if (updated) {
      this.selectedTask.set(updated);
      this.notify.info('Task updated successfully');
      this.activity.log('Updated task', 'task', task.id, task.title);
    }
    this.editingTask.set(false);
  }

  deleteTask(task: Task) {
    this.boardSvc.deleteTask(task.id);
    this.closeTaskModal();
    this.notify.error('Task "' + task.title + '" deleted');
    this.activity.log('Deleted task', 'task', task.id, task.title);
  }

  openCreateTask(colId: string) {
    this.createColumnId.set(colId);
    this.newTaskTitle.set(''); this.newTaskDescription.set('');
    this.newTaskPriority.set('medium'); this.newTaskDueDate.set('');
    this.newTaskMemberId.set(''); this.newTaskTeamId.set('');
    this.showCreateTask.set(true);
  }

  createTask() {
    if (!this.newTaskTitle().trim()) return;
    if (!this.createColumnId()) { this.notify.warning('Please select a column'); return; }
    const task = this.boardSvc.createTask({
      title: this.newTaskTitle(), description: this.newTaskDescription(),
      priority: this.newTaskPriority() as Task['priority'],
      dueDate: this.newTaskDueDate(),
      assignedMemberId: this.newTaskMemberId() || undefined,
      teamId: this.newTaskTeamId() || undefined,
      columnId: this.createColumnId()
    });
    this.notify.success('Task "' + task.title + '" created!');
    this.activity.log('Created task', 'task', task.id, task.title);
    this.showCreateTask.set(false);
  }

  addColumn() {
    const t = this.newColumnTitle().trim();
    if (!t) return;
    const col = this.boardSvc.addColumn(t);
    this.notify.success('Column "' + col.title + '" added!');
    this.newColumnTitle.set(''); this.showAddColumn.set(false);
  }

  toggleSearch() { this.showSearch.update(v => !v); }
  toggleAddColumn() { this.showAddColumn.update(v => !v); }

  clearFilters() {
    this.searchQuery.set(''); this.filterPriority.set(''); this.filterMember.set('');
  }

  startEditColumn(col: Column) {
    this.editingColumnId.set(col.id); this.editingColumnTitle.set(col.title);
  }

  saveColumnEdit(col: Column) {
    this.boardSvc.updateColumn(col.id, this.editingColumnTitle());
    this.editingColumnId.set(null); this.notify.info('Column renamed');
  }

  cancelColumnEdit() { this.editingColumnId.set(null); }

  deleteColumn(col: Column) {
    if (confirm('Delete column "' + col.title + '" and all its tasks?')) {
      this.boardSvc.deleteColumn(col.id);
      this.notify.error('Column "' + col.title + '" deleted');
    }
  }

  getPriorityClass(p: string) {
    const map: Record<string, string> = { low:'priority-low', medium:'priority-medium', high:'priority-high', critical:'priority-critical' };
    return map[p] || 'priority-low';
  }

  getMember(id?: string) { return id ? this.teams.getMemberById(id) : undefined; }

  handleFileUpload(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file || file.type !== 'application/pdf') { this.notify.warning('Only PDF files allowed'); return; }
    const reader = new FileReader();
    reader.onload = (e) => {
      const task = this.selectedTask();
      if (!task) return;
      const attachment = {
        id: crypto.randomUUID(), name: file.name, size: file.size,
        type: file.type, dataUrl: e.target?.result as string,
        uploadedAt: new Date()
      };
      const attachments = [...(task.attachments || []), attachment];
      this.boardSvc.updateTask(task.id, { attachments });
      this.selectedTask.update(t => t ? { ...t, attachments } : null);
      this.notify.success('PDF attached!');
    };
    reader.readAsDataURL(file);
  }

  exportBoard() {
    const data = { board: this.boardSvc.activeBoard(), columns: this.boardSvc.activeColumns(), tasks: this.boardSvc.tasks() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'kanban-board-export.json'; a.click();
    URL.revokeObjectURL(url);
    this.notify.success('Board exported!');
  }

  formatBytes(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  }

  stopProp(e: Event) { e.stopPropagation(); }
}
