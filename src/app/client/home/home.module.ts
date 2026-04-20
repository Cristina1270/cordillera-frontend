import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ClientHomePageRoutingModule } from './home-routing.module';
import { ClientHomePage } from './home.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [CommonModule, IonicModule, SharedModule, ClientHomePageRoutingModule],
  declarations: [ClientHomePage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ClientHomePageModule {}
