import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ProductoDetallePageRoutingModule } from './producto-detalle-routing.module';
import { ProductoDetallePage } from './producto-detalle.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [CommonModule, IonicModule, SharedModule, ProductoDetallePageRoutingModule],
  declarations: [ProductoDetallePage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ProductoDetallePageModule {}
