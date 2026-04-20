import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import { AppLogoComponent } from './components/app-logo/app-logo.component';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { PageHeaderComponent } from './components/page-header/page-header.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { AuthRequiredBannerComponent } from './components/auth-required-banner/auth-required-banner.component';
import { ClientAuthModalComponent } from '../auth/components/client-auth-modal/client-auth-modal.component';

const COMPONENTS = [
  AppLogoComponent,
  LoadingSpinnerComponent,
  EmptyStateComponent,
  PageHeaderComponent,
  ProductCardComponent,
  AuthRequiredBannerComponent,
  ClientAuthModalComponent,
];

@NgModule({
  declarations: [...COMPONENTS],
  imports: [CommonModule, IonicModule, RouterModule],
  exports: [...COMPONENTS],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SharedModule {}
