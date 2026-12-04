import { Component } from '@angular/core';
import { ModeloEmpleado } from '../../modelos/modelo-empleado';

@Component({
  imports: [],
  selector: 'app-empleado',
  styleUrl: './empleado.css',
  templateUrl: './empleado.html',
})
export class Empleado {

  info: ModeloEmpleado;

  constructor() {
    this.info = {
      identificador: 1,
      nombre: "Juan",
      apellidos: "Garcia López",
      becario: false
    }
  }

}
