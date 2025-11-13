import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Counter} from './counter/counter';
import {Greeter} from './greeter/greeter';
@Component({
  selector: 'app-home',
  imports: [Counter,Greeter, RouterOutlet],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {}
