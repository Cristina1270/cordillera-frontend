import { Component } from '@angular/core';
import { Producto } from '../../core/models/producto.models';

@Component({
  selector: 'app-catalogo',
  standalone: false,
  templateUrl: './catalogo.page.html',
  styleUrls: ['./catalogo.page.scss'],
})
export class CatalogoPage {
  busqueda = '';
  categoriaActiva = 'Todos';

  categorias = ['Todos', 'Audio', 'Seguridad', 'Iluminación', 'Clima', 'TV & Video', 'Redes'];

  todos: Producto[] = [
    { id: 1, sku: 'SPK-001', nombre: 'Parlante WiFi Pro 360°', descripcion: 'Sonido envolvente con Alexa y Google', precio: 129990, stock: 15, categoriaId: 1 },
    { id: 2, sku: 'CAM-002', nombre: 'Cámara Smart 4K', descripcion: 'Visión nocturna y detección de movimiento', precio: 89990, stock: 8, categoriaId: 2 },
    { id: 3, sku: 'LMP-003', nombre: 'Bombilla RGB Inteligente', descripcion: 'Control por voz, 16M colores', precio: 24990, stock: 50, categoriaId: 3 },
    { id: 4, sku: 'THR-004', nombre: 'Termostato Inteligente', descripcion: 'Ahorra hasta 30% en calefacción', precio: 149990, stock: 0, categoriaId: 4 },
    { id: 5, sku: 'ROB-005', nombre: 'Robot Aspirador Smart', descripcion: 'Mapa 3D, programación y app', precio: 299990, stock: 5, categoriaId: 5 },
    { id: 6, sku: 'DRB-006', nombre: 'Timbre con Cámara HD', descripcion: 'Video en tiempo real en tu móvil', precio: 79990, stock: 20, categoriaId: 2 },
    { id: 7, sku: 'PLG-007', nombre: 'Enchufe Inteligente', descripcion: 'Control remoto y medición de consumo', precio: 19990, stock: 35, categoriaId: 6 },
    { id: 8, sku: 'SCN-008', nombre: 'Sensor de Movimiento', descripcion: 'Integración con Zigbee y Matter', precio: 34990, stock: 12, categoriaId: 2 },
  ];

  get productosFiltrados(): Producto[] {
    return this.todos.filter(p => {
      const matchBusqueda = !this.busqueda ||
        p.nombre.toLowerCase().includes(this.busqueda.toLowerCase());
      return matchBusqueda;
    });
  }

  seleccionarCategoria(cat: string): void {
    this.categoriaActiva = cat;
  }
}
