export interface ActivityLog {
  id: string;
  action: string;
  entityType: 'task' | 'board' | 'column' | 'team' | 'member';
  entityId: string;
  entityTitle: string;
  userId?: string;
  timestamp: string;
  details?: string;
}
