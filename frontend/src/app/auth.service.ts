import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://interior-design-backend-fpjo.onrender.com/api/users';
  constructor(private http: HttpClient) { }

  login(email: string, password: string) {
    return this.http.post<any>(
      `${this.apiUrl}/login`,
      { email, password }
    );
  }

  register(name: string, email: string, password: string) {
    return this.http.post<any>(
      `${this.apiUrl}/register`,
      { name, email, password }
    );
  }

}
