import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  baseUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) { }

  login(data: any) {
    return this.http.post(`${this.baseUrl}/login`,
      data,
      { withCredentials: true }
    );
  }

  signup(data: any) {
    return this.http.post(`${this.baseUrl}/signup`,
      data,
      { withCredentials: true }
    );
  }

  socialLogin(provider: 'google' | 'facebook' | 'linkedin', username: string, token: string) {
    return this.http.post(`${this.baseUrl}/social-login`, {
      username,
      provider,
      token
    }, { withCredentials: true });
  }

  logout() {
    return this.http.post(`${this.baseUrl}/logout`,
      {},
      { withCredentials: true }
    );
  }

  getWelcomeMessage() {
    return this.http.get(`${this.baseUrl}/welcome`,
      { withCredentials: true }
    );
  }
}
