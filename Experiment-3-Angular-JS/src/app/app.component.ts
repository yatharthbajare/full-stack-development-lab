import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <h1>Weather Dashboard</h1>
    <nav>
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a> |
      <a routerLink="/weather" routerLinkActive="active">Weather</a> |
      <a routerLink="/about" routerLinkActive="active">About</a>
    </nav>
    <router-outlet></router-outlet>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
