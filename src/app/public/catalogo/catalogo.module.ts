import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CatalogoPageRoutingModule } from './catalogo-routing.module';
import { CatalogoPage } from './catalogo.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [CommonModule, IonicModule, FormsModule, SharedModule, CatalogoPageRoutingModule],
  declarations: [CatalogoPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CatalogoPageModule {}
