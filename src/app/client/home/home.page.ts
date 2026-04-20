import { Component, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/user.models';

@Component({
  selector: 'app-client-home',
  standalone: false,
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class ClientHomePage implements OnInit {
  user: User | null = null;

  acciones = [
    { label: 'Mis pedidos', icon: 'receipt-outline', route: '/client/pedidos', color: 'primary' },
    { label: 'Soporte', icon: 'chatbubble-ellipses-outline', route: '/client/tickets', color: 'secondary' },
    { label: 'Mi perfil', icon: 'person-outline', route: '/client/perfil', color: 'tertiary' },
    { label: 'Catálogo', icon: 'grid-outline', route: '/catalogo', color: 'dark' },
  ];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.user = this.userService.getUserSnapshot();
  }

  get firstName(): string {
    return this.user?.nombre?.split(' ')[0] ?? 'Cliente';
  }
}
