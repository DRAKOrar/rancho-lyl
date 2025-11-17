import { Component } from '@angular/core';
import { ViewWillEnter } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CarritoService } from 'src/app/services/carrito.service';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonIcon,
  IonList,
  IonItem,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonThumbnail,
  IonLabel,
  IonCard,
  IonCardContent,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-carrito',
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.scss'],
  imports: [IonToolbar, IonHeader, CommonModule,CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonIcon,
    IonList,
    IonItem,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    IonThumbnail,
    IonLabel,
    IonCard,
    IonCardContent,
    IonButton],
  standalone: true,
})
export class CarritoComponent implements ViewWillEnter {
  carrito: { producto: any; cantidad: number }[] = [];
  total: number = 0;

  constructor(private carritoService: CarritoService) {}

  ionViewWillEnter(): void {
    const data = localStorage.getItem('carrito');
    const plano = data ? JSON.parse(data) : [];

    this.carrito = this.agruparProductos(plano);
    this.calcularTotal();

    // Notificamos al servicio para actualizar el estado compartido
    this.carritoService.actualizarCarrito(this.carrito);
  }

  // Generar clave única que incluya la presentación
  private generarClaveUnica(producto: any): string {
    const base = producto.id ?? producto.nombre;
    return producto.presentacion ? `${base}_${producto.presentacion}` : base;
  }

  agruparProductos(productos: any[]): { producto: any, cantidad: number }[] {
    const mapa = new Map<string, { producto: any, cantidad: number }>();

    for (const p of productos) {
      const key = this.generarClaveUnica(p);
      if (mapa.has(key)) {
        mapa.get(key)!.cantidad += 1;
      } else {
        mapa.set(key, { producto: p, cantidad: 1 });
      }
    }

    return Array.from(mapa.values());
  }

  // Obtener el precio correcto del producto (precioFinal si existe, sino precio base)
  getPrecioProducto(producto: any): number {
    return producto.precioFinal || producto.precio;
  }

  calcularTotal() {
    this.total = this.carrito.reduce((sum, item) =>
      sum + (this.getPrecioProducto(item.producto) * item.cantidad), 0);
  }

  eliminarUnidad(index: number) {
    if (this.carrito[index].cantidad > 1) {
      this.carrito[index].cantidad -= 1;
    } else {
      this.carrito.splice(index, 1);
    }
    this.actualizarCarrito();
  }

  actualizarCarrito() {
    const plano: any[] = [];
    this.carrito.forEach(item => {
      for (let i = 0; i < item.cantidad; i++) {
        plano.push(item.producto);
      }
    });

    // Actualizamos localStorage y notificamos al servicio
    localStorage.setItem('carrito', JSON.stringify(plano));
    this.carritoService.actualizarCarrito(this.carrito);
    this.calcularTotal();
  }

  vaciarCarrito() {
    this.carrito = [];
    this.total = 0;
    localStorage.removeItem('carrito');
    this.carritoService.actualizarCarrito([]);
  }

  get mensajeWhatsApp(): string {
    let mensaje = '¡Hola! Quiero hacer el siguiente pedido:\n\n';
    this.carrito.forEach((item, i) => {
      const precio = this.getPrecioProducto(item.producto);
      const subtotal = precio * item.cantidad;
      const nombreCompleto = item.producto.presentacion ?
        `${item.producto.nombre} (${item.producto.presentacion})` :
        item.producto.nombre;

      mensaje += `${i + 1}. ${nombreCompleto} x${item.cantidad} - $${subtotal}\n`;
    });
    mensaje += `\nTotal: $${this.total.toFixed(2)}`;
    return encodeURIComponent(mensaje);
  }

  get linkWhatsApp(): string {
    const numero = '573203316548';
    return `https://wa.me/${numero}?text=${this.mensajeWhatsApp}`;
  }
}
