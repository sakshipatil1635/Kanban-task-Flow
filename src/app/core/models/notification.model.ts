export type NotificationType = 'success' | 'info' | 'warning' | 'error';
export type NotificationPosition = 'right' | 'center' | 'left';

export interface Notification {
  id: string;
  message: string;
  type: NotificationType;
  position: NotificationPosition;
  duration: number;
  createdAt: Date;
}
