import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators} from '@angular/forms';
import { Registro } from './registro/registro';

@Component({
  selector: 'app-root',
  imports: [Registro],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App{
  title = 'claseAngularAI';
} 

//@Component({
//  selector: 'app-root',
//  imports: [RouterOutlet, ReactiveFormsModule],
 // templateUrl: './app.html',
//styleUrl: './app.css'
//})


