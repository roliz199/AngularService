import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { ProductoService } from '../../services/producto.service';

import { HttpClient } from '@angular/common/http';

import { ProductoFormComponent }
from '../producto-form/producto-form.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,  

  imports: [
    CommonModule,
    FormsModule,
    ProductoFormComponent
  ],

  templateUrl: './dashboard.component.html'
})

export class DashboardComponent implements OnInit {

private cdr = inject(ChangeDetectorRef);

  private productoService = inject(ProductoService);

  productos: any[] = [];

  filtro = '';

  ngOnInit(): void {
    this.cargarProductos();
    setTimeout(() => {
    this.cargarProductos();
  }, 4000);
  
  }

  cargarProductos() {
      console.log('Dashboard cargado');

    this.productoService.obtenerProductos()
    /***
    .subscribe({next: (data)=>{
        console.log(data)     
        this.productos = [...data];
    },
    error:(error)=>{
      console.log(error);
    }
  });
   */
      .subscribe(data => {    
        console.log(data)     

        this.productos = data;
        console.log('Productos asignados:', this.productos);

        this.cdr.detectChanges();
      });    
    
  }

  
  productoSeleccionado: any;

  guardar(producto: any) {
    console.log(producto);
  }

  editar(producto: any) {
    this.productoSeleccionado = producto;
  }

get productosFiltrados() {
  return this.productos.filter(p =>
    (p.nombreProducto || '')
      .toLowerCase()
      .includes((this.filtro || '').toLowerCase())
  );
}
}