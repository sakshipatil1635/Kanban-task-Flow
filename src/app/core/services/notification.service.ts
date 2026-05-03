import { Injectable, signal } from '@angular/core';
import { Notification, NotificationType, NotificationPosition } from '../models/notification.model';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  notifications = signal<Notification[]>([]);

  show(message: string, type: NotificationType = 'info', position: NotificationPosition = 'right', duration = 3000) {
    const notification: Notification = {
      id: crypto.randomUUID(),
      message, type, position, duration,
      createdAt: new Date()
    };
    this.notifications.update(n => [...n, notification]);
    setTimeout(() => this.dismiss(notification.id), duration);
  }

  success(message: string) { this.show(message, 'success', 'right'); }
  info(message: string) { this.show(message, 'info', 'center'); }
  error(message: string) { this.show(message, 'error', 'left'); }
  warning(message: string) { this.show(message, 'warning', 'right'); }

  dismiss(id: string) {
    this.notifications.update(n => n.filter(x => x.id !== id));
  }
}
