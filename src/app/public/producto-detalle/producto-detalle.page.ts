import { Component } from '@angular/core';
import { Producto } from '../../core/models/producto.models';

@Component({
  selector: 'app-producto-detalle',
  standalone: false,
  templateUrl: './producto-detalle.page.html',
  styleUrls: ['./producto-detalle.page.scss'],
})
export class ProductoDetallePage {
  cantidad = 1;
  estaAutenticado = false;

  producto: Producto = {
    id: 1,
    sku: 'SPK-001',
    nombre: 'Parlante WiFi Pro 360°',
    descripcion:
      'Experimenta un sonido envolvente de 360° con conectividad WiFi y Bluetooth 5.0. Compatible con Alexa, Google Assistant y Apple HomeKit. Batería de 20 horas, resistencia al agua IPX5 y ecualizador integrado vía app.',
    precio: 129990,
    precioOferta: 109990,
    stock: 15,
    categoriaId: 1,
    categoriaNombre: 'Audio',
  };

  aumentar(): void {
    if (this.cantidad < this.producto.stock) this.cantidad++;
  }

  disminuir(): void {
    if (this.cantidad > 1) this.cantidad--;
  }

  get precioTotal(): number {
    const base = this.producto.precioOferta ?? this.producto.precio;
    return base * this.cantidad;
  }

  get descuento(): number {
    if (!this.producto.precioOferta) return 0;
    return Math.round((1 - this.producto.precioOferta / this.producto.precio) * 100);
  }
}
