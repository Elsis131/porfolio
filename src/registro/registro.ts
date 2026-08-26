import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-registre',
  imports: [ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
private formBuilder = inject(FormBuilder);

  registroForm = this.formBuilder.group({
    nombre: ['',[Validators.required]],
    email: ['',[Validators.required, Validators.email]],
    password: ['',[Validators.required, Validators.minLength(6)]],
    confirmPassword: ['',[Validators.required, Validators.minLength(6)]],
  });
  get nombre()
  {
    return this.registroForm.get('nombre');
  }
  get email()
  {
    return this.registroForm.get('email');
  }

  registrar()
  {
    if (this.registroForm.valid)
      {
        alert("Formulario válido.")
        console.log(this.registroForm.value);
      }
    else 
      {
        alert("Formulario inválido.")
      }
  }
}

//se puede pedir a la IA que me de las expresiones regulares para validar la contraseña, que tenga al menos una mayuscula, un numero y un caracter especial
//Los Validator  permiten determinar sí un campo es válido o no,
//y se pueden combinar varios Validator para un mismo campo.
//Por ejemplo, en el caso de la contraseña, se puede usar Validators.required
//para que el campo sea obligatorio, Validators.minLength(6) para que tenga al menos 6 caracteres, 
// y Validators.pattern para validar que tenga al menos una mayúscula, 
// un número y un carácter especial.