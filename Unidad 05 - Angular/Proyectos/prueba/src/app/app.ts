import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Pie } from './componentes/pie/pie';

@Component({
  imports: [RouterOutlet, Pie],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  protected readonly title = signal('prueba');

}
