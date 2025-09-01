import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component1';
import { RegistrationComponent } from './registration/registration.component';

export const routes: Routes = [
  { path: '', redirectTo: 'register', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegistrationComponent },
];

// import { Routes } from '@angular/router';
// import { NgModule } from '@angular/core';
// import { RouterModule, Routes } from '@angular/router';
// import { LoginComponent } from './login/login.component1';

// @NgModule({
//   imports: [RouterModule.forRoot(routes)],
//   exports: [RouterModule],
// })
// export class AppRoutingModule {}

// // import { Routes } from '@angular/router';
// // import { NgModule } from '@angular/core';
// //export const routes: Routes = [];
// //import { Routes } from '@angular/router';
// // import { LoginComponent } from './login/login.component1';
// //import { RegistrationComponent } from './registration/registration.component';
// export const routes: Routes = [
//   { path: '', redirectTo: 'login', pathMatch: 'full' },
//   //{ path: 'registration', component: RegistrationComponent },
//   //   { path: 'login', component: LoginComponent },
// ];
