import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import{ReactiveFormsModule, FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  register_form: FormGroup;
  constructor(private fb: FormBuilder) {
    this.register_form = this.fb.group({
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ],
      ],
      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
        ]

      ],
      edad: [null]
    });
  }

submitRegisterForm(){
  console.log(
    "Se envió el registro del formulario",
    this.register_form.value
  );
}
}