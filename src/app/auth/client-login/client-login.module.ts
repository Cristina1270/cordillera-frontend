import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule } from '@angular/forms';
import { ClientLoginPageRoutingModule } from './client-login-routing.module';
import { ClientLoginPage } from './client-login.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [CommonModule, IonicModule, ReactiveFormsModule, SharedModule, ClientLoginPageRoutingModule],
  declarations: [ClientLoginPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ClientLoginPageModule {}
