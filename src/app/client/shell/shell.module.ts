import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ShellComponent } from './shell.component';
import { ShellRoutingModule } from './shell-routing.module';

@NgModule({
  imports: [CommonModule, IonicModule, ShellRoutingModule],
  declarations: [ShellComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ShellModule {}
