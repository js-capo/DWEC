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

  ocultar(): void {
    this.info.visible = false;
  }

  mostrarInfoAlert(): void {

    const mensaje =
     
      `Informacion del Empleado:\n\n` +
      `Identificador: ${this.info.identificador}\n` +
      `Nombre: ${this.info.nombre}\n` +
      `Apellidos: ${this.info.apellidos}\n` +
      `Becario: ${this.info.becario ? 'Si' : 'No'}`;

      alert(mensaje);

  }

}
