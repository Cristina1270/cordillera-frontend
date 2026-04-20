import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { GuestGuard } from './core/guards/guest.guard';
import { RoleGuard } from './core/guards/role.guard';

const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  {
    path: 'inicio',
    loadChildren: () => import('./public/home/home.module').then(m => m.HomePageModule),
  },
  {
    path: 'catalogo',
    loadChildren: () => import('./public/catalogo/catalogo.module').then(m => m.CatalogoPageModule),
  },
  {
    path: 'producto/:id',
    loadChildren: () => import('./public/producto-detalle/producto-detalle.module').then(m => m.ProductoDetallePageModule),
  },
  {
    path: 'ayuda',
    loadChildren: () => import('./public/ayuda/ayuda.module').then(m => m.AyudaPageModule),
  },
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        canActivate: [GuestGuard],
        loadChildren: () => import('./auth/client-login/client-login.module').then(m => m.ClientLoginPageModule),
      },
      {
        path: 'registro',
        canActivate: [GuestGuard],
        loadChildren: () => import('./auth/register-client/register-client.module').then(m => m.RegisterClientPageModule),
      },
      {
        path: 'recuperar',
        loadChildren: () => import('./auth/forgot-password/forgot-password.module').then(m => m.ForgotPasswordPageModule),
      },
    ],
  },
  {
    path: 'client',
    canActivate: [AuthGuard, RoleGuard],
    loadChildren: () => import('./client/shell/shell.module').then(m => m.ShellModule),
  },
  { path: '**', redirectTo: 'inicio' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
