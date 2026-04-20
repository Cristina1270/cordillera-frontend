import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule } from '@angular/forms';
import { RegisterClientPageRoutingModule } from './register-client-routing.module';
import { RegisterClientPage } from './register-client.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [CommonModule, IonicModule, ReactiveFormsModule, SharedModule, RegisterClientPageRoutingModule],
  declarations: [RegisterClientPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class RegisterClientPageModule {}
