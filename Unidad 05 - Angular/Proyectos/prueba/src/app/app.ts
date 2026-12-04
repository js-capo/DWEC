import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Empleado } from './componentes/empleado/empleado';

@Component({
  imports: [RouterOutlet, Empleado],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('prueba');
}
