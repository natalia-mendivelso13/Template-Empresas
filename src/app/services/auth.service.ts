import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
  name: string;
  email: string;
}

interface StoredUser extends User {
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = new BehaviorSubject<User | null>(null);

  constructor() {
    const saved = localStorage.getItem('sf_session');
    if (saved) this.currentUser.next(JSON.parse(saved));
  }

  register(name: string, email: string, password: string): { ok: boolean; error?: string } {
    const users: StoredUser[] = JSON.parse(localStorage.getItem('sf_users') || '[]');
    if (users.find(u => u.email === email)) {
      return { ok: false, error: 'Este correo ya está registrado.' };
    }
    const user: StoredUser = { name: name.trim(), email: email.trim(), password };
    users.push(user);
    localStorage.setItem('sf_users', JSON.stringify(users));
    this._setSession({ name: user.name, email: user.email });
    return { ok: true };
  }

  login(email: string, password: string): { ok: boolean; error?: string } {
    const users: StoredUser[] = JSON.parse(localStorage.getItem('sf_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { ok: false, error: 'Correo o contraseña incorrectos.' };
    this._setSession({ name: user.name, email: user.email });
    return { ok: true };
  }

  logout(): void {
    localStorage.removeItem('sf_session');
    this.currentUser.next(null);
  }

  private _setSession(user: User): void {
    localStorage.setItem('sf_session', JSON.stringify(user));
    this.currentUser.next(user);
  }
}
