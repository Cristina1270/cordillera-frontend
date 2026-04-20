import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ShellComponent } from './shell.component';

const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      {
        path: 'home',
        loadChildren: () => import('../home/home.module').then(m => m.ClientHomePageModule),
      },
      {
        path: 'pedidos',
        loadChildren: () => import('../pedidos/pedidos.module').then(m => m.PedidosPageModule),
      },
      {
        path: 'pedidos/:id',
        loadChildren: () => import('../pedido-detalle/pedido-detalle.module').then(m => m.PedidoDetallePageModule),
      },
      {
        path: 'tickets',
        loadChildren: () => import('../tickets/tickets.module').then(m => m.TicketsPageModule),
      },
      {
        path: 'tickets/nuevo',
        loadChildren: () => import('../ticket-nuevo/ticket-nuevo.module').then(m => m.TicketNuevoPageModule),
      },
      {
        path: 'perfil',
        loadChildren: () => import('../perfil/perfil.module').then(m => m.PerfilPageModule),
      },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ShellRoutingModule {}
