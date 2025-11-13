import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header';
// import { HomeComponent } from './home/home';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  template: `
    <app-header></app-header>
    <main>
    <router-outlet></router-outlet>
    </main>    
  `,
  styleUrls: ['./app.css'] 
})
export class App {
  protected readonly title = signal('my-app');
}
