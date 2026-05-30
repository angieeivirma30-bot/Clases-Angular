import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})

export class Registro {
  register_form: FormGroup;
  enviado = false;
   //DECLARANDO VARIABLE PARA CONTROLAR EL ENVÍO DEL FORMULARIO

  constructor(private fb: FormBuilder) {
    this.register_form = this.fb.group({
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          
        ],

       ],
      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],
       mensaje: [
        '',
        [
          Validators.maxLength(50)
        ]
      ]
    });
  }


submitRegisterForms() {
  console.log("Se envió el formulario de registro con los siguientes datos:", 
    this.register_form.value
  )
    }

 getRegisterFormError(field_name: string) : string{
    const register_form_control = this.register_form.get(field_name)

    console.log(register_form_control?.errors)

    //Si el usuario no toco el campo no mostrar error
    if(!register_form_control?.touched){
      return ''
    }

    //Si no tiene errores no muestro nada
    if(!register_form_control.errors){
      return ''
    }

    //En caso de que tu campo no este correctamente controlado, devolver ''
    if(!register_form_control) {
      return ''
    }

    if(register_form_control.hasError(ERRORS.REQUIRED.NAME)){
      //Si el error es required

      return 'Este campo es obligatorio'
    }
    
    if(register_form_control.hasError(ERRORS.EMAIL.NAME)){
      //Si el error es email

      return 'Ingrese un email válido'
    }

    if(register_form_control.hasError(ERRORS.MIN_LENGTH.NAME)){
      //Cuanto la longitud requerida
      const requiredLength = register_form_control.errors?.[ERRORS.MIN_LENGTH.NAME].requiredLength
      return 'Debe tener al menos ' + requiredLength + ' caracteres'
    }

    return ''
    
  }

onSubmit(): void {
    if (this.register_form.valid) {
      // Solo si TODO el formulario es válido.

      console.log('Datos enviados:', this.register_form.value);
      
      this.enviado = true;
      // Marcamos que se envió, para que aparezca el mensaje de éxito en el HTML.

    }
  }

}


const ERRORS = {
  MIN_LENGTH: {
    NAME: 'minlength',
  },
  REQUIRED: {
    NAME: 'required'
  },
  EMAIL:{
    NAME: 'email'
  }
}
