import { Component } from '@angular/core';

@Component({
  selector: 'app-weather',
  template: `
    <h2>Weather Search</h2>
    <input [(ngModel)]="city" placeholder="Enter city" (keyup.enter)="showWeather()">
    <button (click)="showWeather()">Search</button>
    <p class="error" *ngIf="error">{{ error }}</p>
    <p class="result" *ngIf="result">{{ result }}</p>
  `,
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent {
  city = '';
  result = '';
  error = '';

  showWeather() {
    if (!this.city.trim()) {
      this.result = '';
      this.error = 'Please enter a city name.';
      return;
    }
    this.error = '';
    this.result = `Sample weather for ${this.city.trim()}: 28°C, Clear`;
  }
}
