import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Empleado } from './componentes/empleado/empleado';
import { Pie } from './componentes/pie/pie';
import { ServicioEmpleados } from './servicios/servicio-empleados';
import { CommonModule } from '@angular/common';

@Component({
  imports: [RouterOutlet, Empleado, Pie, CommonModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  protected readonly title = signal('prueba');

  empleadosService = inject(ServicioEmpleados);

}
