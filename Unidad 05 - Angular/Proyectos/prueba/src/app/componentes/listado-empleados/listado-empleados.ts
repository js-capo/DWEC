import { Component, inject } from '@angular/core';
import { ServicioEmpleados } from '../../servicios/servicio-empleados';
import { Empleado } from '../empleado/empleado';
import { CommonModule } from '@angular/common';

@Component({
  imports: [Empleado, CommonModule],
  selector: 'app-listado-empleados',
  styleUrl: './listado-empleados.css',
  templateUrl: './listado-empleados.html',
})
export class ListadoEmpleados {

  empleadosService = inject(ServicioEmpleados);

}
