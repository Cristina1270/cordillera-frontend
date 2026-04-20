import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule } from '@angular/forms';
import { ForgotPasswordPageRoutingModule } from './forgot-password-routing.module';
import { ForgotPasswordPage } from './forgot-password.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [CommonModule, IonicModule, ReactiveFormsModule, SharedModule, ForgotPasswordPageRoutingModule],
  declarations: [ForgotPasswordPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ForgotPasswordPageModule {}
