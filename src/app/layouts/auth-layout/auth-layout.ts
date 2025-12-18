import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet], // 🔥 INI YANG KURANG
  templateUrl: './auth-layout.html',
})
export class AuthLayoutComponent {}
