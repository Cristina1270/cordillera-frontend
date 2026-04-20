import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { PedidoDetallePageRoutingModule } from './pedido-detalle-routing.module';
import { PedidoDetallePage } from './pedido-detalle.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [CommonModule, IonicModule, SharedModule, PedidoDetallePageRoutingModule],
  declarations: [PedidoDetallePage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class PedidoDetallePageModule {}
