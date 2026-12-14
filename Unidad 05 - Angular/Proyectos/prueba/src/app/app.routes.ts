import { Routes } from '@angular/router';
import { DetalleEmpleado } from './componentes/detalle-empleado/detalle-empleado';
import { ListadoEmpleados } from './componentes/listado-empleados/listado-empleados';

export const routes: Routes = [

    {
        path: '', component: ListadoEmpleados
    },

    {
        path: 'detalle-empleado/:id', component: DetalleEmpleado
    }

];
