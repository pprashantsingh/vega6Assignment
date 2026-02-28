import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  api = "http://localhost:5000/api/auth";

  constructor(private http: HttpClient) { }

  getToken() {
    return localStorage.getItem("token");
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    return !!token;
  }

  logout() {
    localStorage.clear();
  }

  signup(data: any):Observable<any> {
    return this.http.post(this.api + "/signup", data);
  }

  login(data: any):Observable<any> {
    return this.http.post(this.api + "/login", data);
  }


  getCurrentUser():Observable<any> {
    return this.http.get<any>(this.api + "/loginUserImg");
  }
}
