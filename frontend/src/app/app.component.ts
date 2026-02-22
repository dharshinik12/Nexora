import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { loadUserFromStorage } from './store/auth/auth.actions';
import { NotificationComponent } from './shared/components/notification/notification.component';
import { SessionTimeoutComponent } from './shared/components/session-timeout/session-timeout.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NotificationComponent, SessionTimeoutComponent],
  template: `
    <app-notification></app-notification>
    <app-session-timeout></app-session-timeout>
    <router-outlet></router-outlet>
  `,
})
export class AppComponent implements OnInit {
  constructor(private store: Store) { }

  ngOnInit(): void {
    this.store.dispatch(loadUserFromStorage());
  }
}
