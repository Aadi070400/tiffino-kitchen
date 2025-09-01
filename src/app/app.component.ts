import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
//import { RegistrationComponent } from './registration/registration.component';
import { LoginComponent } from './login/login.component1';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, LoginComponent],
  //template: `<app-registration></app-registration>`,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {}
