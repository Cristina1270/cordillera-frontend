import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { TicketsPageRoutingModule } from './tickets-routing.module';
import { TicketsPage } from './tickets.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [CommonModule, IonicModule, SharedModule, TicketsPageRoutingModule],
  declarations: [TicketsPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TicketsPageModule {}
