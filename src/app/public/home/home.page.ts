import { Component } from '@angular/core';
import { Producto } from '../../core/models/producto.models';

@Component({
  selector: 'app-public-home',
  standalone: false,
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage {
  categorias = [
    { nombre: 'Audio', icon: 'musical-notes-outline' },
    { nombre: 'Seguridad', icon: 'shield-checkmark-outline' },
    { nombre: 'Iluminación', icon: 'bulb-outline' },
    { nombre: 'Clima', icon: 'thermometer-outline' },
    { nombre: 'TV & Video', icon: 'tv-outline' },
    { nombre: 'Redes', icon: 'wifi-outline' },
  ];

  productosDestacados: Producto[] = [
    { id: 1, sku: 'SPK-001', nombre: 'Parlante WiFi Pro 360°', descripcion: 'Sonido envolvente premium', precio: 129990, stock: 15, categoriaId: 1 },
    { id: 2, sku: 'CAM-002', nombre: 'Cámara Smart 4K', descripcion: 'Vigilancia HD nocturna', precio: 89990, stock: 8, categoriaId: 2 },
    { id: 3, sku: 'LMP-003', nombre: 'Bombilla RGB Inteligente', descripcion: 'Control por voz y app', precio: 24990, stock: 50, categoriaId: 3 },
    { id: 4, sku: 'ROB-004', nombre: 'Robot Aspirador Smart', descripcion: 'Limpieza autónoma con mapa', precio: 299990, stock: 5, categoriaId: 5 },
  ];

  features = [
    { icon: 'rocket-outline', titulo: 'Envío en 24h', desc: 'Despacho express a todo Chile sin costo mínimo.' },
    { icon: 'shield-outline', titulo: 'Garantía oficial', desc: '12 meses de garantía en todos los productos.' },
    { icon: 'headset-outline', titulo: 'Soporte 24/7', desc: 'Asistencia técnica siempre disponible para ti.' },
  ];
}
