import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent {
  mode: 'login' | 'register' = 'login';
  name     = '';
  email    = '';
  password = '';
  error    = '';

  constructor(private auth: AuthService, private router: Router) {
    if (this.auth.currentUser.value) this.router.navigate(['/dashboard']);
  }

  get isRegister() { return this.mode === 'register'; }

  switchMode(m: 'login' | 'register') {
    this.mode = m;
    this.error = '';
  }

  submit() {
    this.error = '';
    const e = this.email.trim();
    const p = this.password;

    if (this.isRegister) {
      const n = this.name.trim();
      if (!n || !e || !p) { this.error = 'Completa todos los campos.'; return; }
      if (p.length < 6)   { this.error = 'La contraseña debe tener al menos 6 caracteres.'; return; }
      const res = this.auth.register(n, e, p);
      if (!res.ok) { this.error = res.error!; return; }
    } else {
      if (!e || !p) { this.error = 'Ingresa tu correo y contraseña.'; return; }
      const res = this.auth.login(e, p);
      if (!res.ok) { this.error = res.error!; return; }
    }

    this.router.navigate(['/dashboard']);
  }
}
