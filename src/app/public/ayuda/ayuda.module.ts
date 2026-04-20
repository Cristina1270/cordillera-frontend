import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { AyudaPageRoutingModule } from './ayuda-routing.module';
import { AyudaPage } from './ayuda.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [CommonModule, IonicModule, SharedModule, AyudaPageRoutingModule],
  declarations: [AyudaPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AyudaPageModule {}
