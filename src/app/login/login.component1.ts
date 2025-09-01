//import { Component } from '@angular/core';

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [],
//templateUrl: './login.component1.html',
//styleUrls: ['./login.component1.css'], // ✅ plural & array
// })
// export class LoginComponent {}
// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.css'],
//   standalone: true, // ✅ make it standalone
//   imports: [CommonModule],
// })
// export class LoginComponent {
//   bgImage = 'assets/image1.png';
// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'], // ✅ plural & array
  standalone: true, // ✅ Angular 17 standalone component
  imports: [CommonModule],
})
export class LoginComponent {
  bgImage = 'assets/image1.png';
}
