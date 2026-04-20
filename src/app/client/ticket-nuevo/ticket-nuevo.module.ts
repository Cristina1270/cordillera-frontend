import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule } from '@angular/forms';
import { TicketNuevoPageRoutingModule } from './ticket-nuevo-routing.module';
import { TicketNuevoPage } from './ticket-nuevo.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [CommonModule, IonicModule, ReactiveFormsModule, SharedModule, TicketNuevoPageRoutingModule],
  declarations: [TicketNuevoPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TicketNuevoPageModule {}
