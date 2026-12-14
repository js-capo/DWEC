import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ServicioEmpleados } from '../../servicios/servicio-empleados';
import { ModeloEmpleado } from '../../modelos/modelo-empleado';

@Component({
  imports: [CommonModule, RouterModule],
  selector: 'app-detalle-empleado',
  styleUrl: './detalle-empleado.css',
  templateUrl: './detalle-empleado.html',
})
export class DetalleEmpleado {

  private readonly route = inject(ActivatedRoute);
  private readonly empleadosService = inject(ServicioEmpleados);

  empleado?: ModeloEmpleado;

  constructor() {

    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : NaN;
    if (!Number.isNaN(id)) {
      this.empleado = this.empleadosService.getEmpleadoById(id);
    }

  }

}
