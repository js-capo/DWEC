import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Empleado } from './componentes/empleado/empleado';
import { Pie } from './componentes/pie/pie';

@Component({
  imports: [RouterOutlet, Empleado, Pie],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('prueba');
}
