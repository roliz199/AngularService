import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-producto-form',

  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule
  ],

  templateUrl: './producto-form.component.html'
})
export class ProductoFormComponent {

  @Input() productoEditar: any;

  @Output() guardar =
    new EventEmitter<any>();

  formulario;

  constructor(private fb: FormBuilder) {

    this.formulario = this.fb.group({

      clave: [
        '',
        [
          Validators.required,
          Validators.maxLength(10)
        ]
      ],

      nombre: [
        '',
        [
          Validators.required,
          Validators.maxLength(50)
        ]
      ],

      precio: [
        0,
        [
          Validators.required,
          Validators.min(0)
        ]
      ],

      vigencia:[
        '',
        [
        Validators.required,
        Validators.maxLength(1)
        ]
      ],
      stock: [
        0,
        [
          Validators.required,
          Validators.min(0)
        ]
      ],

      usuario:[
        '',
        [
          Validators.required,
          Validators.maxLength(10)
        ]
      ]

    });

  }

  enviar() {

    if (this.formulario.invalid) {
      return;
    }

    this.guardar.emit(
      this.formulario.value
    );
  }

}