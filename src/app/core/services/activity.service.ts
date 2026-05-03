import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { ActivityLog } from '../models/activity.model';

@Injectable({ providedIn: 'root' })
export class ActivityService {
  private readonly KEY = 'ktf_activity';

  constructor(private storage: StorageService) {}

  getLogs(): ActivityLog[] {
    return this.storage.get<ActivityLog[]>(this.KEY) || [];
  }

  log(action: string, entityType: ActivityLog['entityType'], entityId: string, entityTitle: string, details?: string) {
    const logs = this.getLogs();
    const entry: ActivityLog = {
      id: crypto.randomUUID(),
      action, entityType, entityId, entityTitle,
      timestamp: new Date().toISOString(),
      details
    };
    logs.unshift(entry);
    this.storage.set(this.KEY, logs.slice(0, 100));
  }

  clearLogs() {
    this.storage.remove(this.KEY);
  }
}
