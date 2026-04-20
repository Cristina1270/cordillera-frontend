import { Component, Input } from '@angular/core';
import { Producto } from '../../../core/models/producto.models';

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
})
export class ProductCardComponent {
  @Input() producto!: Producto;
}
