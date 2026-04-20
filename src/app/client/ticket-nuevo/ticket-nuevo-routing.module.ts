import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TicketNuevoPage } from './ticket-nuevo.page';

const routes: Routes = [{ path: '', component: TicketNuevoPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TicketNuevoPageRoutingModule {}
