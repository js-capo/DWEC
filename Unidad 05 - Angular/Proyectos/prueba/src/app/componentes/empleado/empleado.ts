import { Component, Input } from '@angular/core';
import { ModeloEmpleado } from '../../modelos/modelo-empleado';

@Component({
  imports: [],
  selector: 'app-empleado',
  styleUrl: './empleado.css',
  templateUrl: './empleado.html',
})
export class Empleado {

  @Input() info!: ModeloEmpleado;

}
