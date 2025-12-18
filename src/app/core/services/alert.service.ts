import { Injectable, signal } from '@angular/core';

export type AlertType = 'success' | 'error';

@Injectable({ providedIn: 'root' })
export class AlertService {

  visible = signal(false);
  message = signal('');
  type = signal<AlertType>('success');

  show(message: string, type: AlertType = 'success') {
    this.message.set(message);
    this.type.set(type);
    this.visible.set(true);

    setTimeout(() => this.visible.set(false), 3000);
  }

  success(message: string) {
    this.show(message, 'success');
  }

  error(message: string) {
    this.show(message, 'error');
  }
}
