import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <h2>Welcome</h2>
    <p>This dashboard shows weather information for a city you search.</p>
    <p>Open the <a routerLink="/weather">Weather</a> page to begin.</p>
  `
})
export class HomeComponent {}
